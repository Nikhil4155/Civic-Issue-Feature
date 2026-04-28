# Testing the Backend

## Prerequisites
1. Make sure MongoDB is installed and running on your machine
2. Install Node.js (v14 or higher)

## Setup Steps

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Start MongoDB** (if not already running):
   ```bash
   # On Windows (if installed as service, it should auto-start)
   # Or manually:
   mongod
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

## Testing the Setup

Once the server is running, you should see:
- `Server running on port 5000`
- `MongoDB Connected: localhost`

### Test Routes:

1. **Check if API is running:**
   - Open browser: `http://localhost:5000`
   - Should see: `{"message": "Civic Issues API is running!", "mockUser": {...}}`

2. **Create a test issue:**
   - Open browser: `http://localhost:5000/test/create-issue`
   - Should see the created issue with its urgency score

3. **View all issues:**
   - Open browser: `http://localhost:5000/test/issues`
   - Should see all issues with their urgency scores calculated

### Expected Urgency Score Calculation:
For the test issue:
- upvotes: 10 × 1 = 10
- verifications: 2 × 3 = 6
- disputes: 1 × 3 = -3
- age: ~0 days × 0.5 = ~0
- **Total: ~13**

## Troubleshooting

- **MongoDB connection error**: Make sure MongoDB is running
- **Port already in use**: Change PORT in .env file
- **Module not found**: Run `npm install` again
