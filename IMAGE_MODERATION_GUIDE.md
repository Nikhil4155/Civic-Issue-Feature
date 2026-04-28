# Image Moderation Guide

## 🛡️ Current Implementation

### 1. **Client-Side Validation** ✅ (Active)
- File type check (JPEG, PNG, GIF, WebP only)
- File size limit (5MB per image)
- Maximum 5 images per issue
- Clear error messages for users

### 2. **Community Reporting** ✅ (Active)
- "Report" button on each image (visible on hover)
- Users can flag inappropriate images
- Report reasons: inappropriate, irrelevant, spam, offensive
- Reports logged for admin review

### 3. **AI Moderation** 🔧 (Ready to integrate)
- Backend utility created (`imageModeration.js`)
- Ready for API integration
- Supports multiple providers

---

## 🚀 How to Enable AI Moderation

### Option 1: Sightengine (Recommended - Free Tier)
**Free tier:** 2,000 images/month

1. **Sign up:** https://sightengine.com/
2. **Get API credentials**
3. **Add to `.env`:**
   ```env
   ENABLE_IMAGE_MODERATION=true
   SIGHTENGINE_USER=your-user-id
   SIGHTENGINE_SECRET=your-secret-key
   ```

4. **Update `imageModeration.js`** (uncomment the Sightengine code)

### Option 2: Google Cloud Vision API
**Pricing:** $1.50 per 1,000 images

1. **Enable Cloud Vision API** in Google Cloud Console
2. **Create service account** and download JSON key
3. **Install SDK:**
   ```bash
   npm install @google-cloud/vision
   ```
4. **Add to `.env`:**
   ```env
   ENABLE_IMAGE_MODERATION=true
   GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json
   ```

### Option 3: AWS Rekognition
**Pricing:** $1.00 per 1,000 images

1. **Enable Rekognition** in AWS Console
2. **Get AWS credentials**
3. **Install SDK:**
   ```bash
   npm install aws-sdk
   ```
4. **Add to `.env`:**
   ```env
   ENABLE_IMAGE_MODERATION=true
   AWS_ACCESS_KEY_ID=your-key
   AWS_SECRET_ACCESS_KEY=your-secret
   AWS_REGION=us-east-1
   ```

---

## 🎯 What Gets Detected

### Inappropriate Content
- Adult/NSFW content
- Violence and gore
- Weapons
- Drugs and alcohol
- Hate symbols

### Quality Issues
- Blurry images
- Too dark/bright
- Low resolution

### Spam Detection
- Advertisements
- Logos and watermarks
- Text overlays

---

## 🔄 Moderation Workflow

### Current Flow:
1. User uploads image
2. **Client-side validation** (file type, size)
3. Image preview shown
4. User submits issue
5. **Community can report** inappropriate images

### With AI Moderation:
1. User uploads image
2. **Client-side validation** (file type, size)
3. **AI moderation check** (async)
4. If flagged: Show warning, ask for confirmation
5. If safe: Proceed normally
6. **Community reporting** as backup

---

## 📊 Moderation Levels

### Level 1: Permissive (Current)
- Client-side validation only
- Community reporting
- Manual admin review

### Level 2: Moderate (Recommended)
- Client-side validation
- AI moderation with warnings
- Allow user to proceed with confirmation
- Community reporting

### Level 3: Strict
- Client-side validation
- AI moderation blocks uploads
- No override option
- Community reporting

---

## 🛠️ Implementation Steps

### To Enable AI Moderation:

1. **Choose a provider** (Sightengine recommended for free tier)

2. **Install dependencies:**
   ```bash
   cd backend
   npm install axios
   ```

3. **Update `backend/routes/issues.js`:**
   ```javascript
   const { moderateImages } = require('../utils/imageModeration');
   
   // In POST /api/issues route, before saving:
   if (images && images.length > 0) {
     const moderation = await moderateImages(images);
     if (!moderation.allSafe) {
       return res.status(400).json({
         error: 'Image contains inappropriate content',
         details: moderation.reason
       });
     }
   }
   ```

4. **Configure environment variables**

5. **Test with sample images**

---

## 🎨 User Experience

### Current UX:
- ✅ Clear file type restrictions
- ✅ Size limit warnings
- ✅ Image preview before upload
- ✅ Report button on hover
- ✅ Warning message about appropriate content

### With AI Moderation:
- ✅ All of the above, plus:
- ⚡ Real-time content check
- 🚫 Instant feedback if flagged
- 💡 Suggestions for appropriate images
- 📊 Confidence scores

---

## 📈 Monitoring & Analytics

### Track These Metrics:
- Total images uploaded
- Images flagged by AI
- Community reports submitted
- False positive rate
- Response time

### Admin Dashboard (Future):
- View reported images
- Review AI flags
- Approve/reject images
- Ban repeat offenders

---

## 🔐 Privacy & Compliance

### Data Handling:
- Images stored as base64 in database
- No external storage by default
- AI APIs process images temporarily
- No permanent storage by moderation services

### GDPR Compliance:
- Users can delete their issues (and images)
- Clear privacy policy needed
- Data retention policy
- Right to be forgotten

---

## 💡 Best Practices

1. **Start with warnings, not blocks**
   - Better UX
   - Reduces false positives
   - Educates users

2. **Combine AI + Community**
   - AI catches obvious issues
   - Community catches context-specific problems
   - Human review for edge cases

3. **Be transparent**
   - Show why image was flagged
   - Provide appeal process
   - Clear guidelines

4. **Monitor and adjust**
   - Track false positives
   - Adjust thresholds
   - Update guidelines

---

## 🚀 Quick Start (Testing)

1. **Try uploading different images:**
   - Relevant civic issue photos ✅
   - Random memes ❌
   - Screenshots ⚠️
   - Personal photos ❌

2. **Test the report button:**
   - Hover over any image
   - Click "🚩 Report"
   - Select a reason
   - Submit

3. **Check console logs:**
   - See validation messages
   - View report submissions

---

## 📞 Support

For AI moderation integration help:
- Sightengine: https://sightengine.com/docs
- Google Vision: https://cloud.google.com/vision/docs
- AWS Rekognition: https://docs.aws.amazon.com/rekognition

---

## ✅ Current Status

- ✅ Client-side validation active
- ✅ Community reporting active
- ✅ Backend moderation utility ready
- ⏳ AI integration pending (optional)
- ⏳ Admin dashboard (future enhancement)
