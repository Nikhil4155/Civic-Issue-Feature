const nodemailer = require('nodemailer');

// Email configuration
const UPVOTE_THRESHOLD = 10; // Send email when upvotes reach this number (changed to 10 for testing)

// Ward authorities email mapping
const WARD_AUTHORITIES = {
  '1': 'ward1@citycouncil.gov',
  '2': 'ward2@citycouncil.gov',
  '3': 'ward3@citycouncil.gov',
  '4': 'ward4@citycouncil.gov',
  '5': 'ward5@citycouncil.gov',
  '10': 'ward10@citycouncil.gov',
  '14': 'ward14@citycouncil.gov',
  // Add more wards as needed
};

// Create email transporter
// NOTE: Configure with your actual email service credentials
let testAccount = null;

const createTransporter = async () => {
  // For development/testing, use ethereal.email (fake SMTP)
  // For production, use real SMTP service like Gmail, SendGrid, etc.
  
  // Check if we should use real SMTP or test account
  if (process.env.SMTP_HOST && process.env.SMTP_HOST !== 'smtp.ethereal.email') {
    // Use configured SMTP
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  
  // Create test account for Ethereal
  if (!testAccount) {
    testAccount = await nodemailer.createTestAccount();
    console.log('📧 Test email account created:');
    console.log('   User:', testAccount.user);
    console.log('   Pass:', testAccount.pass);
  }
  
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
};

// Check if email should be sent
const shouldSendEmail = (issue) => {
  return issue.upvotes >= UPVOTE_THRESHOLD && !issue.emailNotificationSent;
};

// Send email notification to ward authorities
const sendHighPriorityAlert = async (issue) => {
  try {
    if (!shouldSendEmail(issue)) {
      return { sent: false, reason: 'Threshold not met or email already sent' };
    }

    const wardEmail = WARD_AUTHORITIES[issue.ward];
    
    if (!wardEmail) {
      console.log(`No email configured for ward ${issue.ward}`);
      return { sent: false, reason: 'No email configured for this ward' };
    }

    const transporter = await createTransporter();

    const mailOptions = {
      from: process.env.SMTP_FROM || '"Civic Issue Alert" <noreply@civicissues.com>',
      to: wardEmail,
      subject: `🚨 HIGH PRIORITY: Issue in Ward ${issue.ward} - ${issue.upvotes} Upvotes`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">🚨 High Priority Civic Issue</h1>
          </div>
          
          <div style="padding: 30px; background: #f9fafb;">
            <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h2 style="color: #1f2937; margin-top: 0;">${issue.title}</h2>
              
              <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0;">
                <strong style="color: #92400e;">⚠️ This issue has received ${issue.upvotes} upvotes</strong>
              </div>
              
              <div style="margin: 20px 0;">
                <p style="color: #4b5563; line-height: 1.6;"><strong>Description:</strong><br>${issue.description}</p>
              </div>
              
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
                <div style="background: #eff6ff; padding: 15px; border-radius: 8px;">
                  <strong style="color: #1e40af;">Category:</strong><br>
                  <span style="color: #3b82f6;">${issue.category}</span>
                </div>
                <div style="background: #f0fdf4; padding: 15px; border-radius: 8px;">
                  <strong style="color: #166534;">Ward:</strong><br>
                  <span style="color: #22c55e;">${issue.ward}</span>
                </div>
              </div>
              
              ${issue.location?.address ? `
                <div style="background: #fef2f2; padding: 15px; border-radius: 8px; margin: 20px 0;">
                  <strong style="color: #991b1b;">📍 Location:</strong><br>
                  <span style="color: #dc2626;">${issue.location.address}</span>
                </div>
              ` : ''}
              
              <div style="margin: 20px 0;">
                <h3 style="color: #1f2937;">Community Engagement:</h3>
                <ul style="list-style: none; padding: 0;">
                  <li style="padding: 8px 0; color: #3b82f6;">👍 <strong>${issue.upvotes}</strong> Upvotes</li>
                  <li style="padding: 8px 0; color: #22c55e;">✓ <strong>${issue.verifications}</strong> Verifications</li>
                  <li style="padding: 8px 0; color: #ef4444;">✗ <strong>${issue.disputes}</strong> Disputes</li>
                </ul>
              </div>
              
              <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <strong style="color: #1f2937;">Urgency Score:</strong>
                <span style="background: linear-gradient(135deg, #f97316 0%, #dc2626 100%); color: white; padding: 5px 15px; border-radius: 20px; font-weight: bold; margin-left: 10px;">
                  ${issue.urgencyScore?.toFixed(1) || 'N/A'}
                </span>
              </div>
              
              <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 14px; margin: 0;">
                  <strong>Reported by:</strong> ${issue.createdBy?.userName || 'Unknown'}<br>
                  <strong>Date:</strong> ${new Date(issue.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
          
          <div style="background: #1f2937; padding: 20px; text-align: center;">
            <p style="color: #9ca3af; margin: 0; font-size: 12px;">
              This is an automated notification from the Civic Issue Tracking System<br>
              Please take appropriate action to address this high-priority issue.
            </p>
          </div>
        </div>
      `,
      text: `
HIGH PRIORITY CIVIC ISSUE ALERT

Title: ${issue.title}
Ward: ${issue.ward}
Category: ${issue.category}
Upvotes: ${issue.upvotes}

Description:
${issue.description}

${issue.location?.address ? `Location: ${issue.location.address}\n` : ''}

Community Engagement:
- ${issue.upvotes} Upvotes
- ${issue.verifications} Verifications
- ${issue.disputes} Disputes

Urgency Score: ${issue.urgencyScore?.toFixed(1) || 'N/A'}

Reported by: ${issue.createdBy?.userName || 'Unknown'}
Date: ${new Date(issue.createdAt).toLocaleDateString()}

Please take appropriate action to address this issue.
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    
    console.log('✅ Email sent successfully:', info.messageId);
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
    
    return { 
      sent: true, 
      messageId: info.messageId,
      previewUrl: nodemailer.getTestMessageUrl(info)
    };
    
  } catch (error) {
    console.error('❌ Error sending email:', error);
    return { sent: false, error: error.message };
  }
};

module.exports = {
  sendHighPriorityAlert,
  shouldSendEmail,
  UPVOTE_THRESHOLD,
};
