require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const Issue = require('./models/Issue');
const { mockUser } = require('./models/User');
const issuesRouter = require('./routes/issues');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increase limit for base64 images
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Connect to MongoDB
connectDB();

// API Routes
app.use('/api/issues', issuesRouter);

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Civic Issues API is running!',
    mockUser: mockUser 
  });
});

// Database viewer route
app.get('/db/view', async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });
    res.json({
      totalIssues: issues.length,
      issues: issues.map(issue => ({
        id: issue._id,
        title: issue.title,
        category: issue.category,
        ward: issue.ward,
        status: issue.status,
        upvotes: issue.upvotes,
        verifications: issue.verifications,
        disputes: issue.disputes,
        urgencyScore: issue.urgencyScore,
        createdAt: issue.createdAt
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Test route to create a sample issue
app.get('/test/create-issue', async (req, res) => {
  try {
    const testIssue = new Issue({
      title: 'Pothole on Main Street',
      description: 'Large pothole causing traffic issues',
      category: 'Roads',
      ward: '5',
      upvotes: 10,
      verifications: 2,
      disputes: 1,
    });
    
    await testIssue.save();
    
    res.json({ 
      message: 'Test issue created successfully!',
      issue: testIssue,
      urgencyScore: testIssue.urgencyScore
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Test route to get all issues with urgency scores
app.get('/test/issues', async (req, res) => {
  try {
    const issues = await Issue.find();
    res.json({ 
      count: issues.length,
      issues: issues.map(issue => ({
        title: issue.title,
        ward: issue.ward,
        upvotes: issue.upvotes,
        verifications: issue.verifications,
        disputes: issue.disputes,
        urgencyScore: issue.urgencyScore,
        createdAt: issue.createdAt
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
