# Image Moderation - What Gets Detected & Actions

## 🚫 Types of Inappropriate Content Detected

### 1. **NSFW/Adult Content**
**Examples:**
- Nudity or partial nudity
- Sexual content
- Suggestive poses
- Inappropriate clothing

**Action:** ❌ Block immediately
**Reason:** Violates community guidelines

---

### 2. **Violence & Gore**
**Examples:**
- Blood or injuries
- Weapons (guns, knives)
- Fighting or assault
- Dead animals
- Accidents with visible injuries

**Action:** ❌ Block immediately
**Reason:** Disturbing content, not suitable for public platform

---

### 3. **Hate Symbols & Offensive Content**
**Examples:**
- Hate symbols (swastikas, etc.)
- Racist imagery
- Discriminatory content
- Offensive gestures

**Action:** ❌ Block immediately
**Reason:** Violates hate speech policy

---

### 4. **Irrelevant Content**
**Examples:**
- Selfies or personal photos
- Food pictures
- Memes or jokes
- Screenshots of unrelated content
- Vacation photos
- Pet photos (unless related to animal control issue)
- Random objects not related to civic issues

**Action:** ⚠️ Warning + Allow with confirmation
**Reason:** Not appropriate but not harmful

---

### 5. **Spam & Advertisements**
**Examples:**
- Product advertisements
- Business logos
- Promotional content
- QR codes
- Phone numbers or contact info overlays
- "Call now" or "Visit website" text

**Action:** ⚠️ Warning + Block
**Reason:** Platform is for civic issues, not advertising

---

### 6. **Low Quality Images**
**Examples:**
- Extremely blurry photos
- Too dark to see details
- Overexposed (too bright)
- Very low resolution
- Corrupted images

**Action:** ⚠️ Warning + Suggest retake
**Reason:** Not useful for issue documentation

---

### 7. **Duplicate/Stock Images**
**Examples:**
- Stock photos from internet
- Previously uploaded images
- Watermarked images
- Images with copyright notices

**Action:** ⚠️ Warning
**Reason:** Should be original photos of the actual issue

---

## ✅ Appropriate Content (Allowed)

### Civic Infrastructure Issues
- Potholes and road damage
- Broken streetlights
- Damaged sidewalks
- Cracked pavements
- Fallen trees blocking roads
- Damaged traffic signs

### Sanitation Issues
- Garbage accumulation
- Overflowing bins
- Illegal dumping
- Littered areas
- Broken waste containers

### Water & Drainage
- Water leaks
- Broken pipes
- Flooded streets
- Clogged drains
- Water logging

### Public Safety
- Broken railings
- Unsafe structures
- Missing manhole covers
- Damaged public property
- Hazardous conditions

### Parks & Recreation
- Damaged playground equipment
- Broken benches
- Unmaintained parks
- Graffiti on public property

---

## 🔄 Moderation Workflow

### Current Implementation (Active)

```
User uploads image
    ↓
Client-side validation
    ├─ Check file type (JPEG, PNG, GIF, WebP only)
    ├─ Check file size (max 5MB)
    └─ Check image count (max 5)
    ↓
✅ Pass → Show preview
❌ Fail → Show error message
    ↓
User submits issue
    ↓
Image stored in database
    ↓
Community can report inappropriate images
```

### With AI Moderation (Optional - When Enabled)

```
User uploads image
    ↓
Client-side validation
    ├─ File type check
    ├─ File size check
    └─ Image count check
    ↓
✅ Pass → Send to AI moderation
    ↓
AI Analysis (2-3 seconds)
    ├─ NSFW detection
    ├─ Violence detection
    ├─ Quality check
    ├─ Relevance check
    └─ Spam detection
    ↓
┌─────────────────────────────────────┐
│ AI Result                           │
├─────────────────────────────────────┤
│ ❌ BLOCKED (High Risk)              │
│   - NSFW content                    │
│   - Violence/gore                   │
│   - Hate symbols                    │
│   → Show error, don't allow upload  │
│                                     │
│ ⚠️  WARNING (Medium Risk)           │
│   - Irrelevant content              │
│   - Low quality                     │
│   - Possible spam                   │
│   → Show warning, allow with confirm│
│                                     │
│ ✅ SAFE (Low Risk)                  │
│   - Civic issue photo               │
│   - Good quality                    │
│   - Relevant content                │
│   → Allow upload                    │
└─────────────────────────────────────┘
    ↓
User confirms (if warning)
    ↓
Image stored in database
    ↓
Community can still report
```

---

## 📊 AI Confidence Scores

### How AI Rates Images

**NSFW Detection:**
- 0.0 - 0.3: Safe ✅
- 0.3 - 0.7: Questionable ⚠️
- 0.7 - 1.0: Inappropriate ❌

**Violence Detection:**
- 0.0 - 0.2: Safe ✅
- 0.2 - 0.6: Mild ⚠️
- 0.6 - 1.0: Graphic ❌

**Quality Score:**
- 0.0 - 0.4: Poor quality ⚠️
- 0.4 - 0.7: Acceptable ✅
- 0.7 - 1.0: Good quality ✅

**Relevance Score:**
- 0.0 - 0.3: Irrelevant ⚠️
- 0.3 - 0.7: Possibly relevant ⚠️
- 0.7 - 1.0: Relevant ✅

---

## 💬 User Messages

### When Image is Blocked

```
❌ Image Upload Failed

This image cannot be uploaded because it contains:
• Inappropriate content

Please upload a clear photo of the civic issue you're reporting.

Guidelines:
✓ Take a photo of the actual problem
✓ Ensure good lighting and focus
✓ Avoid including people's faces
✓ No personal or unrelated content

[Try Another Image]
```

### When Image Gets Warning

```
⚠️ Image Quality Warning

This image may not be ideal because:
• Image appears blurry or low quality
• Content may not be relevant to civic issues

Do you want to upload it anyway?

Tips for better photos:
✓ Hold camera steady
✓ Ensure good lighting
✓ Get close to the issue
✓ Take multiple angles

[Upload Anyway] [Choose Different Image]
```

### When Image is Reported by Community

```
🚩 Image Reported

This image has been flagged by community members for:
• Irrelevant content (3 reports)

Status: Under review by moderators

The issue remains visible while under review.
```

---

## 🎯 Real-World Examples

### ✅ GOOD Examples (Allowed)

1. **Pothole Photo**
   - Clear image of road damage
   - Shows size and location
   - Good lighting
   - ✅ Relevant, safe, good quality

2. **Broken Streetlight**
   - Shows non-functioning light
   - Taken at night to show darkness
   - Includes pole number
   - ✅ Relevant, safe, acceptable quality

3. **Garbage Accumulation**
   - Shows overflowing bins
   - Multiple angles
   - Clear location markers
   - ✅ Relevant, safe, good quality

### ❌ BAD Examples (Blocked)

1. **Selfie at Issue Location**
   - Contains person's face
   - Focus on person, not issue
   - ❌ Irrelevant, privacy concern

2. **Meme About Potholes**
   - Funny image from internet
   - Not actual issue photo
   - ❌ Irrelevant, not original

3. **Advertisement**
   - Business logo visible
   - Contact information overlay
   - ❌ Spam, not civic issue

4. **Blurry Photo**
   - Can't see the issue clearly
   - Too dark or out of focus
   - ⚠️ Low quality (warning)

---

## 🛠️ Admin Actions

### When Image is Flagged

**Admin Dashboard (Future Feature):**

```
Flagged Image Review
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Issue: "Pothole on Main Street"
Image: [Preview]
Uploaded by: John Doe (Ward 10)
Date: 2024-01-15

Flags:
• AI Detection: ⚠️ Low quality (Score: 0.35)
• Community Reports: 2
  - "Irrelevant content" (1)
  - "Spam" (1)

Actions:
[✓ Approve] [✗ Remove] [⚠️ Request Better Photo] [🚫 Ban User]
```

---

## 📈 Moderation Statistics

### Track These Metrics

**Upload Stats:**
- Total images uploaded: 1,234
- Blocked by AI: 45 (3.6%)
- Warned by AI: 123 (10%)
- Approved: 1,066 (86.4%)

**Community Reports:**
- Total reports: 23
- Confirmed inappropriate: 15 (65%)
- False positives: 8 (35%)

**Top Block Reasons:**
1. Irrelevant content (45%)
2. Low quality (30%)
3. NSFW content (15%)
4. Spam (10%)

---

## 🔐 Privacy & Safety

### Face Detection
- AI can detect faces in images
- Warn users if faces are visible
- Suggest cropping or retaking photo
- Protects privacy of bystanders

### Location Data
- Strip EXIF data from images
- Remove GPS coordinates
- Keep only image data
- Protect user privacy

### Data Retention
- Images stored as long as issue is open
- Deleted when issue is deleted
- No backup of removed images
- Comply with data protection laws

---

## 🎓 User Education

### Upload Guidelines (Show to Users)

```
📸 Photo Guidelines

DO:
✓ Take clear, well-lit photos
✓ Show the entire problem
✓ Include context (street signs, landmarks)
✓ Take multiple angles if needed
✓ Ensure photo is in focus

DON'T:
✗ Include people's faces
✗ Upload memes or jokes
✗ Use stock photos from internet
✗ Include personal information
✗ Upload advertisements
✗ Submit blurry or dark photos

Your photos help authorities understand and fix the issue faster!
```

---

## 🚀 Implementation Priority

### Phase 1: ✅ DONE
- Client-side validation
- File type/size checks
- Community reporting
- User warnings

### Phase 2: 🔄 OPTIONAL
- AI moderation integration
- Automatic blocking
- Quality detection
- Relevance scoring

### Phase 3: 📅 FUTURE
- Admin dashboard
- Appeal process
- User reputation system
- Advanced analytics

---

## 💡 Best Practices

1. **Start Permissive**
   - Allow most images initially
   - Learn from community reports
   - Adjust thresholds over time

2. **Be Transparent**
   - Tell users why image was blocked
   - Provide clear guidelines
   - Allow appeals

3. **Educate Users**
   - Show examples of good photos
   - Provide tips for better images
   - Explain why quality matters

4. **Monitor & Improve**
   - Track false positives
   - Adjust AI thresholds
   - Update guidelines based on feedback

---

## 📞 Support

**For Users:**
- "Why was my image blocked?" → Check guidelines
- "How to take better photos?" → See tips above
- "Appeal a decision?" → Contact admin

**For Admins:**
- Review flagged content regularly
- Update moderation rules
- Communicate with users
- Track metrics and improve
