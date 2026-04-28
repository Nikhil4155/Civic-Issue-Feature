# Civic Issue Feed - Frontend

## Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Make sure the backend is running on port 3001**

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Features

- **Report New Issues**: Form with category dropdown and ward input
- **Issue Feed**: Cards displaying all issues sorted by urgency score
- **Urgency Score Badge**: Prominent display of calculated urgency
- **Conditional Voting**:
  - If user's home ward matches issue ward: Shows Upvote, Verify, and Dispute buttons
  - Otherwise: Shows only Upvote button
- **Real-time Updates**: Feed refreshes after voting or creating issues
- **Responsive Design**: Mobile-friendly layout using TailwindCSS

## Mock User

The app uses a mock logged-in user:
- Name: John Doe
- Home Ward: 5

Issues in Ward 5 will show all three voting buttons for this user.

## Testing

1. Create a few issues in different wards
2. Create an issue in Ward 5 to see the conditional voting logic
3. Vote on issues and watch the urgency score update
4. Issues are automatically sorted by urgency score (highest first)
