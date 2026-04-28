# API Testing Guide

The server should already be running on `http://localhost:3001`

## Test the API Endpoints

### 1. POST /api/issues - Create a new issue

**Using Browser (limited):** Not recommended for POST requests

**Using PowerShell:**
```powershell
$body = @{
    title = "Broken Street Light"
    description = "Street light on Oak Avenue has been out for 3 days"
    category = "Lighting"
    ward = "5"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3001/api/issues" -Method Post -Body $body -ContentType "application/json"
```

**Using curl (if installed):**
```bash
curl -X POST http://localhost:3001/api/issues \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Broken Street Light\",\"description\":\"Street light on Oak Avenue has been out for 3 days\",\"category\":\"Lighting\",\"ward\":\"5\"}"
```

### 2. GET /api/issues - Get all issues (sorted by urgency)

**Using Browser:**
Open: `http://localhost:3001/api/issues`

**Using PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/issues" -Method Get
```

### 3. PATCH /api/issues/:id/vote - Vote on an issue

First, get an issue ID from the GET request above, then:

**Using PowerShell:**
```powershell
$issueId = "PASTE_ISSUE_ID_HERE"
$body = @{
    voteType = "upvote"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3001/api/issues/$issueId/vote" -Method Patch -Body $body -ContentType "application/json"
```

**Vote types:** `upvote`, `verify`, or `dispute`

## Expected Results

1. **POST** - Should return the created issue with default values (upvotes: 0, verifications: 0, disputes: 0)
2. **GET** - Should return all issues sorted by urgencyScore (highest first)
3. **PATCH** - Should increment the appropriate counter and return updated issue

## Urgency Score Verification

The urgency score should be calculated as:
- (upvotes × 1) + (verifications × 3) - (disputes × 3) + min(age in days × 0.5, 20)

Example:
- New issue: upvotes=0, verifications=0, disputes=0, age=0 days → Score = 0
- After 1 upvote: Score = 1
- After 1 verify: Score = 4 (1 upvote + 3 verify)
- After 1 dispute: Score = 1 (1 upvote + 3 verify - 3 dispute)
