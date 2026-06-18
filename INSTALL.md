# Installation & Setup Guide

## System Requirements

- **Node.js:** v14.0.0 or higher
- **npm:** v6.0.0 or higher (comes with Node.js)
- **Browser:** Modern browser (Chrome, Firefox, Safari, Edge)
- **OpenAI API Key:** Get from https://console.anthropic.com/apikeys

## Step-by-Step Installation

### 1. Verify Node.js Installation

Open your terminal/command prompt and check:

```bash
node --version
npm --version
```

You should see version numbers like `v18.0.0` and `9.0.0`

If not installed, download from: https://nodejs.org/

### 2. Navigate to Project Directory

```bash
cd "C:\Users\MANISHA\OneDrive\Desktop\AI Menu Extractor"
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

This will:
- Download all required packages from npm
- Create a `node_modules/` folder
- Take 1-2 minutes depending on internet speed

Expected output ends with:
```
added XXX packages in Xs
```

### 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

Same process as backend. After completion:

```bash
cd ..
```

You're back in the main project directory.

### 5. Configure OpenAI API Key

#### 5a. Get Your Claude API Key

1. Go to: https://console.anthropic.com/apikeys
2. Sign in to your Anthropic account (create if needed)
3. Click "Create Key"
4. Copy the key immediately (you won't see it again)

#### 5b. Add to Backend

1. Open file: `backend/.env`
2. Find this line:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```
3. Replace with your actual key:
   ```
   OPENAI_API_KEY=sk-ant-v1-1234567890...
   ```
4. Save the file (Ctrl+S)

**Important:** Don't share this key! Keep it secret.

### 6. Start the Backend Server

Open **Terminal 1** and run:

```bash
cd backend
npm run dev
```

You should see:
```
Server running on http://localhost:5000
```

If you see a warning about OPENAI_API_KEY not configured, that's OK for testing with sample data.

**Leave this terminal running!**

### 7. Start the Frontend Server

Open **Terminal 2** (keep Terminal 1 running) and run:

```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.0.8  ready in 234 ms

➜  Local:   http://localhost:3000/
```

The app automatically opens in your browser!

**Leave this terminal running!**

### 8. Verify Everything Works

1. Check http://localhost:3000/ loads in your browser
2. You should see "AI Menu Extractor" title
3. Upload button is visible
4. No red error messages

**Success! You're all set up!**

---

## Alternative: Automated Setup

### Windows Users

Run the setup script:
```bash
setup.bat
```

Follows all steps automatically.

### Mac/Linux Users

```bash
chmod +x setup.sh
./setup.sh
```

---

## Testing the App

### With API Key

1. Select a clear restaurant menu photo
2. Click "Extract Menu"
3. Wait for extraction (10-30 seconds)
4. View extracted menu in table
5. Export as CSV or JSON

### Without API Key (Demo)

1. Select any image
2. Click "Extract Menu"
3. Sample Italian restaurant data loads
4. Test editing and exporting

---

## Troubleshooting

### Issue: "Cannot find module"

**Problem:**
```
Error: Cannot find module 'express'
```

**Solution:**
```bash
cd backend
npm install
```

### Issue: "Port already in use"

**Problem:**
```
listen EADDRINUSE: address already in use :::5000
```

**Solution 1:** Kill the process using that port

**Solution 2:** Change ports
- Backend: Edit `backend/.env` change `PORT=5001`
- Frontend: Edit `frontend/vite.config.js` change `port: 3001`

### Issue: "API Key Invalid"

**Problem:**
```
Error: Invalid API key
```

**Solution:**
1. Get new key from https://console.anthropic.com/apikeys
2. Update `backend/.env`
3. Restart backend (Ctrl+C, npm run dev)
4. Retry upload

### Issue: "Failed to extract menu"

**Causes & Solutions:**
1. Backend not running → Start backend in Terminal 1
2. Wrong URL → Frontend should call `http://localhost:5000`
3. Image too large → Use image under 20MB
4. No API key → Will use sample data instead

### Issue: "CORS error"

**Problem:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
- Backend is not running
- Start backend with `npm run dev` in backend folder

---

## Project Folders Explained

```
backend/
├── server.js           ← The main API server code
├── .env                ← Your API key goes here (SECRET!)
├── package.json        ← List of dependencies
├── node_modules/       ← Downloaded packages (auto-created)
└── uploads/            ← Temporary image storage (auto-created)

frontend/
├── src/
│   ├── App.jsx        ← Main React component
│   ├── App.css        ← All styling
│   └── main.jsx       ← React entry point
├── index.html         ← HTML template
├── vite.config.js     ← Build configuration
├── package.json       ← React dependencies
└── node_modules/      ← Downloaded packages (auto-created)
```

---

## File Permissions (Mac/Linux Only)

If you get "Permission denied" for setup.sh:

```bash
chmod +x setup.sh
./setup.sh
```

---

## Next Steps

1. **Read Documentation:** Open `README.md`
2. **Quick Reference:** Open `QUICKSTART.md`
3. **Customize:** Modify `frontend/src/App.css` for styling
4. **Extend:** Add more fields or features to `frontend/src/App.jsx`

---

## Getting Help

1. Check error messages carefully - they often tell you the problem
2. Verify both terminals show "running" state
3. Make sure API key is configured
4. Try the app with sample data (no API key) first
5. Check internet connection for API calls

---

## Uninstalling / Cleanup

To remove and reinstall:

```bash
# Delete node_modules folders
rm -r backend/node_modules frontend/node_modules

# Reinstall
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

---

Happy extracting! 🍽️
