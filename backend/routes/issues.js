const express = require('express');
const router = express.Router();
const Issue = require('../models/Issue');

// Try to load email service, but don't fail if it's not available
let sendHighPriorityAlert, shouldSendEmail;
try {
  const emailService = require('../utils/emailService');
  sendHighPriorityAlert = emailService.sendHighPriorityAlert;
  shouldSendEmail = emailService.shouldSendEmail;
} catch (error) {
  console.log('⚠️  Email service not available. Install nodemailer to enable email notifications.');
  sendHighPriorityAlert = async () => ({ sent: false, reason: 'Email service not configured' });
  shouldSendEmail = () => false;
}

// POST /api/issues - Create a new issue
router.post('/', async (req, res) => {
  try {
    const { title, description, category, ward, images, location, createdBy } = req.body;

    console.log('Received issue data:');
    console.log('- Images count:', images?.length || 0);
    console.log('- Location:', location?.address || 'none');
    console.log('- Created by:', createdBy?.userName || 'unknown');

    // Validation
    if (!title || !description || !category || !ward) {
      return res.status(400).json({ 
        error: 'All fields are required: title, description, category, ward' 
      });
    }

    const newIssue = new Issue({
      title,
      description,
      category,
      ward,
      images: images || [],
      location: location || { address: '', coordinates: { latitude: null, longitude: null } },
      createdBy: createdBy || { userId: 'unknown', userName: 'Unknown' },
    });

    await newIssue.save();
    
    console.log('Issue saved with images:', newIssue.images?.length || 0);

    res.status(201).json({
      message: 'Issue created successfully',
      issue: newIssue,
    });
  } catch (error) {
    console.error('Error creating issue:', error);
    res.status(500).json({ error: error.message });
  }
});

// PATCH /api/issues/:id/vote - Update vote counts
router.patch('/:id/vote', async (req, res) => {
  try {
    const { id } = req.params;
    const { voteType } = req.body;

    // Validation
    if (!voteType || !['upvote', 'verify', 'dispute', 'resolved'].includes(voteType)) {
      return res.status(400).json({ 
        error: 'Invalid voteType. Must be: upvote, verify, dispute, or resolved' 
      });
    }

    // Handle resolved status separately
    if (voteType === 'resolved') {
      const updatedIssue = await Issue.findByIdAndUpdate(
        id,
        { status: 'Resolved' },
        { new: true }
      );

      if (!updatedIssue) {
        return res.status(404).json({ error: 'Issue not found' });
      }

      return res.json({
        message: 'Issue marked as resolved',
        issue: updatedIssue,
      });
    }

    // Map voteType to field name
    const fieldMap = {
      upvote: 'upvotes',
      verify: 'verifications',
      dispute: 'disputes',
    };

    const fieldToUpdate = fieldMap[voteType];

    // Update using $inc
    const updatedIssue = await Issue.findByIdAndUpdate(
      id,
      { $inc: { [fieldToUpdate]: 1 } },
      { new: true }
    );

    if (!updatedIssue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    // Check if email notification should be sent
    if (voteType === 'upvote' && shouldSendEmail(updatedIssue)) {
      console.log(`🚨 Issue "${updatedIssue.title}" reached ${updatedIssue.upvotes} upvotes. Sending email...`);
      
      const emailResult = await sendHighPriorityAlert(updatedIssue);
      
      if (emailResult.sent) {
        // Mark email as sent to prevent duplicates
        await Issue.findByIdAndUpdate(id, { emailNotificationSent: true });
        console.log('✅ Email notification sent and marked in database');
        
        if (emailResult.previewUrl) {
          console.log('📧 Preview email at:', emailResult.previewUrl);
        }
      }
    }

    res.json({
      message: `${voteType} recorded successfully`,
      issue: updatedIssue,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/issues/:id - Delete an issue
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    // Find the issue first
    const issue = await Issue.findById(id);

    if (!issue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    // Check if the user is the creator of the issue
    if (issue.createdBy.userId !== userId) {
      return res.status(403).json({ 
        error: 'Unauthorized: You can only delete issues you created' 
      });
    }

    // Delete the issue
    await Issue.findByIdAndDelete(id);

    res.json({
      message: 'Issue deleted successfully',
      issue: issue,
    });
  } catch (error) {
    console.error('Error deleting issue:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/issues/:id/report - Report an issue
router.post('/:id/report', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, reason } = req.body;

    if (!userId || !reason) {
      return res.status(400).json({ error: 'User ID and reason are required' });
    }

    const issue = await Issue.findById(id);

    if (!issue) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    // Check if user already reported this issue
    const alreadyReported = issue.reports.some(report => report.userId === userId);
    
    if (alreadyReported) {
      return res.status(400).json({ error: 'You have already reported this issue' });
    }

    // Add report
    issue.reports.push({
      userId,
      reason,
      timestamp: new Date(),
    });
    
    issue.reportCount = issue.reports.length;

    await issue.save();

    console.log(`🚩 Issue "${issue.title}" reported. Total reports: ${issue.reportCount}`);

    // Auto-delete if reports reach threshold (10)
    if (issue.reportCount >= 10) {
      await Issue.findByIdAndDelete(id);
      console.log(`🗑️  Issue "${issue.title}" auto-deleted due to ${issue.reportCount} reports`);
      
      return res.json({
        message: 'Issue reported and removed due to multiple reports',
        reportCount: issue.reportCount,
        autoDeleted: true,
      });
    }

    res.json({
      message: 'Issue reported successfully',
      reportCount: issue.reportCount,
      autoDeleted: false,
    });
  } catch (error) {
    console.error('Error reporting issue:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/issues - Get all issues sorted by urgency score
router.get('/', async (req, res) => {
  try {
    // Fetch all issues
    const issues = await Issue.find();

    // Calculate urgency score for each issue and sort
    const issuesWithScores = issues.map(issue => {
      const issueObj = issue.toObject();
      return issueObj;
    });

    // Sort by urgencyScore in descending order (highest first)
    issuesWithScores.sort((a, b) => b.urgencyScore - a.urgencyScore);

    res.json({
      count: issuesWithScores.length,
      issues: issuesWithScores,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
