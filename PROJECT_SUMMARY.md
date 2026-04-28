# Civic Issue Feed - Project Summary

## 🎯 What We Built

A full-stack civic issue tracking application where citizens can report and prioritize community issues using an urgency-based scoring system.

---

## ✨ Key Features

### 1. **Issue Reporting**
- Title, description, category selection
- Ward-based organization
- Image upload (up to 5 images, 5MB each)
- Location tracking (manual entry or auto-detect with GPS)
- User attribution (tracks who reported each issue)

### 2. **Urgency Score System**
The app calculates a dynamic urgency score using this formula:
```
Score = (upvotes × 1) + (verifications × 3) - (disputes × 3) + min(age in days × 0.5, 20)
```
- Issues are automatically sorted by urgency (highest first)
- Score updates in real-time as users interact

### 3. **Conditional Voting Logic**
- **All users** can upvote any issue
- **Home ward residents** can:
  - Upvote
  - Mark as Resolved
  - Dispute the issue
- Visual indicator shows "This is in your home ward"

### 4. **Issue Lifecycle Management**
- Open → Resolved status tracking
- Only issue creators can delete their resolved issues
- Prevents unauthorized deletions

### 5. **Automated Email Alerts** 📧
- Sends email to ward authorities when an issue reaches 10 upvotes (configurable)
- Beautiful HTML email template with:
  - Issue details and location
  - Community engagement stats
  - Urgency score
  - Images and reporter information
- Sends only once per issue (no spam)
- Test mode using Ethereal Email (no real emails sent)

### 6. **Beautiful UI/UX**
- Reddit-style upvote icons
- Responsive card layout with TailwindCSS
- Large, prominent image display
- Urgency score badge with gradient
- Smooth animations and hover effects
- Mobile-friendly design

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Hooks** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Nodemailer** - Email sending service

---

## 📁 Project Structure

```
civic-issue-feed/
├── backend/
│   ├── models/
│   │   ├── Issue.js          # Issue schema with urgency score
│   │   └── User.js           # Mock user model
│   ├── routes/
│   │   └── issues.js         # API endpoints (POST, GET, PATCH, DELETE)
│   ├── utils/
│   │   └── emailService.js   # Email notification system
│   ├── db.js                 # MongoDB connection
│   ├── server.js             # Express server setup
│   └── package.json
│
└── frontend/
    ├── app/
    │   ├── page.js           # Main page with issue feed
    │   ├── layout.js         # Root layout
    │   └── globals.css       # Global styles
    ├── components/
    │   ├── IssueCard.js      # Issue display card
    │   └── ReportForm.js     # Issue submission form
    └── package.json
```

---

## 🔧 Configuration

### Current Settings
- **Backend Port:** 3001
- **Frontend Port:** 3000
- **Database:** MongoDB (localhost:27017/civic-issues)
- **Mock User:** John Doe, Ward 10
- **Email Threshold:** 10 upvotes (change to 100 for production)

### Environment Variables (.env)
```env
MONGODB_URI=mongodb://localhost:27017/civic-issues
PORT=3001

# Optional: For production email
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASS=your-app-password
```

---

## 🚀 How to Run

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Access
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Database Viewer: http://localhost:3001/db/view

---

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/issues` | Create new issue |
| GET | `/api/issues` | Get all issues (sorted by urgency) |
| PATCH | `/api/issues/:id/vote` | Vote on issue (upvote/resolved/dispute) |
| DELETE | `/api/issues/:id` | Delete issue (creator only) |
| GET | `/db/view` | View all issues in database |

---

## 🎨 UI Features

### Issue Card Components
- Category and ward badges
- Status indicator (Open/Resolved)
- Urgency score badge (gradient)
- Reporter attribution
- Location display with icon
- Image gallery (responsive grid)
- Vote counts with icons
- Conditional action buttons
- Delete confirmation modal

### Form Features
- Category dropdown (8 categories)
- Ward input
- Location auto-detect with GPS
- Image upload with preview
- Remove images before submit
- Form validation
- Error handling

---

## 🔐 Security Features

- User ownership tracking
- Authorization checks for deletion
- Ward-based permissions
- Input validation
- Error handling
- CORS enabled

---

## 📧 Email System

### Test Mode (Default)
- Uses Ethereal Email (fake SMTP)
- No configuration needed
- Preview URLs in console
- Perfect for development

### Production Mode
- Configure real SMTP in .env
- Supports Gmail, SendGrid, etc.
- Ward-specific email routing
- Beautiful HTML templates

### Email Trigger
- Automatically sends at 10 upvotes (configurable)
- Only sends once per issue
- Includes all issue details
- Responsive email design

---

## 🎯 Key Achievements

✅ Full CRUD operations for issues
✅ Dynamic urgency scoring algorithm
✅ Conditional UI based on user location
✅ Image upload and display
✅ GPS location tracking
✅ Automated email notifications
✅ User ownership and permissions
✅ Beautiful, responsive design
✅ Real-time updates
✅ Mobile-friendly interface

---

## 🔄 Future Enhancements (Optional)

- User authentication (JWT/OAuth)
- Real-time updates with WebSockets
- Issue comments and discussions
- Admin dashboard
- Analytics and reporting
- Push notifications
- Map view of issues
- Issue categories with icons
- Search and filter functionality
- Export data to CSV/PDF

---

## 📝 Notes

- Mock user is hardcoded (Ward 10, user123)
- Email threshold set to 10 for testing (change to 100+ for production)
- Images stored as base64 in database (consider cloud storage for production)
- MongoDB runs locally (consider MongoDB Atlas for production)

---

## 🎓 What You Learned

- Full-stack development with MERN stack
- RESTful API design
- MongoDB schema design with virtuals
- Conditional rendering in React
- File upload handling
- Geolocation API
- Email automation with Nodemailer
- TailwindCSS styling
- State management in React
- Error handling and validation

---

## 🏆 Project Status: Complete & Working! ✨

All features implemented and tested successfully!
