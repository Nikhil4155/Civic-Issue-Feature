# Email Notification Setup

## How It Works

When an issue receives **100 or more upvotes**, an automatic email is sent to the ward authorities.

### Features:
- ✅ Sends email only once per issue (prevents spam)
- ✅ Beautiful HTML email template with issue details
- ✅ Includes urgency score, location, and community engagement stats
- ✅ Doesn't affect existing functionality

## Configuration

### For Testing (Default - No Setup Required)

The app uses **Ethereal Email** by default - a fake SMTP service for testing.
- No configuration needed
- Emails won't actually be sent
- Preview URLs are logged in the console
- Click the preview URL to see what the email looks like

### For Production (Real Emails)

Edit `backend/.env` and add your SMTP credentials:

#### Option 1: Gmail
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM="Civic Issues <noreply@civicissues.com>"
```

**Note:** For Gmail, you need to create an "App Password":
1. Go to Google Account Settings
2. Security → 2-Step Verification
3. App passwords → Generate new password
4. Use that password in SMTP_PASS

#### Option 2: SendGrid
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
SMTP_FROM="Civic Issues <noreply@civicissues.com>"
```

#### Option 3: Other SMTP Services
Any SMTP service works (Mailgun, AWS SES, etc.)

## Ward Email Configuration

Edit `backend/utils/emailService.js` to add ward authority emails:

```javascript
const WARD_AUTHORITIES = {
  '1': 'ward1@citycouncil.gov',
  '2': 'ward2@citycouncil.gov',
  '5': 'ward5@citycouncil.gov',
  '10': 'ward10@citycouncil.gov',
  // Add more wards...
};
```

## Changing the Threshold

To change when emails are sent, edit `backend/utils/emailService.js`:

```javascript
const UPVOTE_THRESHOLD = 100; // Change this number
```

## Testing

1. **Install nodemailer:**
   ```bash
   cd backend
   npm install
   ```

2. **Restart the backend server**

3. **Create a test issue and upvote it**
   - For testing, you can temporarily lower the threshold to 5 or 10
   - Watch the backend console for email logs
   - Click the preview URL to see the email

4. **Check the console output:**
   ```
   🚨 Issue "Pothole on Main Street" reached 100 upvotes. Sending email...
   ✅ Email sent successfully: <message-id>
   📧 Preview email at: https://ethereal.email/message/xxxxx
   ```

## Email Template

The email includes:
- Issue title and description
- Ward and category
- Location (if provided)
- Upvotes, verifications, disputes
- Urgency score
- Reporter name and date
- Beautiful responsive HTML design

## Troubleshooting

**Email not sending?**
- Check backend console for error messages
- Verify SMTP credentials in .env
- Make sure nodemailer is installed: `npm install nodemailer`
- Check that the ward has an email configured

**Want to test without 100 upvotes?**
- Temporarily change `UPVOTE_THRESHOLD` to a lower number (e.g., 5)
- Remember to change it back for production!

**Email sent but not received?**
- Check spam folder
- Verify the ward email address is correct
- Check SMTP service logs
