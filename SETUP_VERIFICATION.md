# ✅ Setup Verification Checklist

## Pre-Setup Requirements

- [ ] Node.js v14+ installed (`node --version`)
- [ ] npm v6+ installed (`npm --version`)
- [ ] Internet connection (for API calls)
- [ ] Claude API key from https://console.anthropic.com/apikeys
- [ ] Text editor (VS Code recommended)
- [ ] Terminal/Command Prompt access
- [ ] At least 500MB disk space
- [ ] Ports 5000 and 3000 available

---

## Installation Checklist

### Backend Setup
- [ ] Navigate to `backend` folder
- [ ] Run `npm install`
- [ ] Wait for all packages to install (1-2 minutes)
- [ ] Check: `node_modules/` folder created
- [ ] Verify no error messages in output
- [ ] Check: `package.json` exists
- [ ] Check: `server.js` exists

### Frontend Setup
- [ ] Navigate to `frontend` folder
- [ ] Run `npm install`
- [ ] Wait for all packages to install
- [ ] Check: `node_modules/` folder created
- [ ] Verify no error messages in output
- [ ] Check: `package.json` exists
- [ ] Check: `src/` folder with files exists

### Configuration
- [ ] Open `backend/.env`
- [ ] Find: `OPENAI_API_KEY=your_api_key_here`
- [ ] Replace with actual Claude API key
- [ ] Save the file
- [ ] Verify: No spaces around `=` sign
- [ ] Verify: No quotes around API key

---

## Backend Startup Checklist

### Terminal 1 - Backend
- [ ] Open terminal/command prompt
- [ ] Navigate to project root
- [ ] Run: `cd backend`
- [ ] Run: `npm run dev`
- [ ] Wait 3-5 seconds
- [ ] Check for: `Server running on http://localhost:5000`
- [ ] Verify: No error messages
- [ ] Verify: Terminal shows no red text
- [ ] Leave this terminal open ✓

**Expected Output:**
```
Server running on http://localhost:5000
```

If API key not configured, you'll see:
```
⚠️  Warning: OPENAI_API_KEY not configured. Using sample data for demo.
```

---

## Frontend Startup Checklist

### Terminal 2 - Frontend
- [ ] Open new terminal/command prompt
- [ ] Navigate to project root
- [ ] Run: `cd frontend`
- [ ] Run: `npm run dev`
- [ ] Wait 5-10 seconds
- [ ] Check for: `http://localhost:3000/`
- [ ] Browser should auto-open
- [ ] Leave this terminal open ✓

**Expected Output:**
```
VITE v5.0.8  ready in 234 ms

➜  Local:   http://localhost:3000/
```

---

## Browser Verification

### App Loading
- [ ] Browser opens to `http://localhost:3000`
- [ ] Page shows "AI Menu Extractor" title
- [ ] Subtitle visible: "Upload a restaurant menu image..."
- [ ] Upload button visible
- [ ] No error messages
- [ ] No red console errors (press F12 to check)
- [ ] Page styling looks professional

### Interface Elements
- [ ] Upload area has dashed border
- [ ] "Select Image" button visible
- [ ] "Extract Menu" button visible
- [ ] "Extract Menu" button is grayed out (disabled)
- [ ] No table visible yet
- [ ] Error message area empty

---

## API Connectivity Test

### Health Check
- [ ] Open new browser tab
- [ ] Visit: `http://localhost:5000/api/health`
- [ ] Should see: `{"status":"OK"...}`
- [ ] Verify: Green 200 response code

---

## Feature Testing Checklist

### Image Upload Test
- [ ] Go to frontend at `http://localhost:3000`
- [ ] Click upload area
- [ ] Select a test image from your computer
- [ ] Image preview appears below
- [ ] "Extract Menu" button is now enabled
- [ ] Hover over button - it highlights
- [ ] ✓ Upload feature works

### Extraction Test (Demo Mode)
- [ ] Keep same test image selected
- [ ] Click "Extract Menu"
- [ ] Button shows "Extracting..."
- [ ] Wait 10-30 seconds
- [ ] Table appears with menu items
- [ ] 6 sample items visible (if no API key)
- [ ] Blue info message shown
- [ ] ✓ Extraction feature works

### Extraction Test (With API Key)
- [ ] (Only if API key configured)
- [ ] Upload real restaurant menu image
- [ ] Click "Extract Menu"
- [ ] Wait for Claude AI processing
- [ ] Table shows extracted items
- [ ] Data looks reasonable
- [ ] ✓ Real AI extraction works

### Table Editing Test
- [ ] Click any table cell
- [ ] Cell becomes editable (input focus)
- [ ] Type new text
- [ ] Tab to next cell
- [ ] Original cell updated with new text
- [ ] ✓ Cell editing works

### Add Row Test
- [ ] Click "+ Add Row" button
- [ ] New empty row appears at bottom
- [ ] Fill in the new row cells
- [ ] Row stays in table
- [ ] ✓ Add row feature works

### Delete Row Test
- [ ] Click "Delete" button on any row
- [ ] Row immediately removed
- [ ] Row count decreases by 1
- [ ] Other rows unaffected
- [ ] ✓ Delete row feature works

### Export CSV Test
- [ ] Click "Export CSV" button
- [ ] File download dialog appears
- [ ] File named `menu.csv`
- [ ] Select destination (Downloads folder)
- [ ] Open with Excel/Sheets
- [ ] Data appears in spreadsheet format
- [ ] Headers in first row
- [ ] ✓ CSV export works

### Export JSON Test
- [ ] Click "Export JSON" button
- [ ] File download dialog appears
- [ ] File named `menu.json`
- [ ] Open with text editor
- [ ] Shows valid JSON format
- [ ] Array of objects visible
- [ ] ✓ JSON export works

---

## Error State Testing

### No Image Selected
- [ ] (Assuming no image selected)
- [ ] Click "Extract Menu"
- [ ] Error shows: "Please select an image first"
- [ ] Error box is red
- [ ] Button re-enables
- [ ] ✓ Error handling works

### No API Key (Demo)
- [ ] Ensure `OPENAI_API_KEY=your_api_key_here` in .env
- [ ] Upload image
- [ ] Click "Extract Menu"
- [ ] Sample data loads
- [ ] Blue info message shown
- [ ] ✓ Fallback feature works

---

## Performance Checklist

### Frontend Responsiveness
- [ ] Click buttons - instant response
- [ ] Type in cells - no lag
- [ ] No spinning wheel except during extraction
- [ ] Page feels smooth and snappy
- [ ] ✓ Good performance

### Backend Speed
- [ ] Image upload < 5 seconds (depends on size)
- [ ] Claude processing 10-30 seconds (normal)
- [ ] Response received correctly
- [ ] ✓ Backend responsive

### Responsive Design
- [ ] Resize browser window
- [ ] Layout adapts to width
- [ ] Buttons stack on mobile
- [ ] Table scrolls horizontally
- [ ] Text remains readable
- [ ] ✓ Responsive design works

---

## Browser Console Check

### No Errors
- [ ] Press F12 to open DevTools
- [ ] Click "Console" tab
- [ ] Check: No red error messages
- [ ] Check: No CORS errors
- [ ] Check: No 404 errors
- [ ] Check: No undefined errors
- [ ] ✓ Clean console

### Network Tab
- [ ] Click "Network" tab
- [ ] Perform upload and extract
- [ ] Check: POST to `/api/extract-menu`
- [ ] Check: Response status 200
- [ ] Check: Response body has data
- [ ] ✓ API communication working

---

## File System Verification

### Root Folder Contents
```
AI Menu Extractor/
├── backend/          ✓ Folder exists
├── frontend/         ✓ Folder exists
├── README.md         ✓ File exists
├── QUICKSTART.md     ✓ File exists
├── INSTALL.md        ✓ File exists
├── ARCHITECTURE.md   ✓ File exists
├── FEATURES.md       ✓ File exists
├── setup.bat         ✓ File exists
├── setup.sh          ✓ File exists
└── .gitignore        ✓ File exists
```

### Backend Folder
```
backend/
├── server.js         ✓ File exists
├── package.json      ✓ File exists
├── .env              ✓ File exists (with API key)
├── .gitignore        ✓ File exists
└── node_modules/     ✓ Folder exists
```

### Frontend Folder
```
frontend/
├── src/
│   ├── App.jsx       ✓ File exists
│   ├── App.css       ✓ File exists
│   └── main.jsx      ✓ File exists
├── index.html        ✓ File exists
├── package.json      ✓ File exists
├── vite.config.js    ✓ File exists
├── .gitignore        ✓ File exists
└── node_modules/     ✓ Folder exists
```

---

## Complete Setup Verification

### All Systems Go? ✓
- [ ] Backend running at localhost:5000
- [ ] Frontend running at localhost:3000
- [ ] No error messages
- [ ] All features tested
- [ ] Console clean
- [ ] API responding
- [ ] Files all present

### Congratulations! 🎉

Your AI Menu Extractor is fully set up and ready to use!

---

## Troubleshooting Guide

### If Backend Won't Start
- [ ] Check: Node.js installed (`node --version`)
- [ ] Check: npm installed (`npm --version`)
- [ ] Re-run: `npm install` in backend folder
- [ ] Check: Port 5000 not in use
- [ ] Check: API key in `.env` file
- [ ] Try: Delete `node_modules/` and reinstall

### If Frontend Won't Start
- [ ] Check: Node.js installed
- [ ] Re-run: `npm install` in frontend folder
- [ ] Check: Port 3000 not in use
- [ ] Try: Clear browser cache (Ctrl+Shift+Delete)
- [ ] Try: Hard refresh (Ctrl+Shift+R)

### If Extraction Fails
- [ ] Check: Backend is running
- [ ] Check: API key is valid (if configured)
- [ ] Check: Browser console for errors (F12)
- [ ] Try: Refresh page and retry
- [ ] Try: Use demo mode (leave API key as is)

### If Table Doesn't Appear
- [ ] Check: Extraction completed (no spinner)
- [ ] Check: No error message shown
- [ ] Try: Open browser console (F12)
- [ ] Try: Refresh page
- [ ] Try: Different image

### If Export Doesn't Work
- [ ] Check: Table has data
- [ ] Check: Browser allows downloads
- [ ] Check: Downloads folder not locked
- [ ] Try: Different browser
- [ ] Try: Check browser download settings

---

## System Requirements Verification

```
System: Windows/Mac/Linux
├── Node.js: v14+ 
├── npm: v6+
├── RAM: 2GB minimum
├── Disk: 500MB free
├── Ports: 3000, 5000 available
└── Internet: Required for API calls
```

---

## What's Next?

✅ All systems verified?

- **Read:** FEATURES.md for all available features
- **Read:** ARCHITECTURE.md for system design
- **Customize:** Edit `frontend/src/App.css` for styling
- **Extend:** Add more fields or features as needed
- **Deploy:** Ready for production deployment

---

## Support Resources

- **Quick Help:** QUICKSTART.md
- **Setup Help:** INSTALL.md
- **Feature Help:** FEATURES.md
- **Architecture Help:** ARCHITECTURE.md
- **Main Docs:** README.md

---

Happy menu extracting! 🍽️ 

If you need help, check the documentation files or review this checklist for any missed steps.
