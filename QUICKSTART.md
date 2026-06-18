# 🚀 AI Menu Extractor - Quick Start Guide

## ⚡ Fastest Way to Get Started (5 minutes)

### Step 1: Prepare your OpenAI API Key
- Go to https://console.anthropic.com/apikeys
- Create a new API key and copy it
- Keep it ready for Step 4

### Step 2: Install Dependencies

**Windows:**
```bash
setup.bat
```

**Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

**Or manually:**
```bash
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### Step 3: Add Your API Key

Open `backend/.env` and replace:
```
OPENAI_API_KEY=your_api_key_here
```

With your actual Claude API key:
```
OPENAI_API_KEY=sk-ant-v1-abc123...
```

### Step 4: Start Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Wait for: `Server running on http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Wait for: App opens at `http://localhost:3000`

### Step 5: Use the App

1. 📸 Click "Select Image" to upload a restaurant menu photo
2. 👀 Preview appears below
3. 🤖 Click "Extract Menu"
4. ✏️ Edit the table if needed
5. 📥 Export as CSV or JSON

---

## 🎯 No API Key? Test with Sample Data

If you skip adding an API key, the app still works! It returns demo Italian restaurant data so you can test the UI and export features.

Just leave the .env as:
```
OPENAI_API_KEY=your_api_key_here
PORT=5000
```

The backend will show: `⚠️ Warning: OPENAI_API_KEY not configured. Using sample data for demo.`

---

## ⚙️ Troubleshooting

### "Port 5000 already in use"
Change in `backend/.env`:
```
PORT=3001
```

### "Port 3000 already in use"
Change in `frontend/vite.config.js`:
```javascript
server: {
  port: 3001,  // Change this number
}
```

### "Cannot find module 'express'"
You skipped Step 2. Run:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### "Failed to extract menu"
Backend isn't running! Check Terminal 1:
- Is it on `http://localhost:5000`?
- Is there an error message?

### "Invalid API Key"
Check your OpenAI API key:
- Go to https://console.anthropic.com/apikeys
- Generate a new key and update `backend/.env`
- Restart backend (Ctrl+C, npm run dev)

---

## 📁 Project Structure

```
ai-menu-extractor/
├── backend/
│   ├── server.js              ← API server
│   ├── .env                   ← Add API key here ✨
│   └── package.json
│
├── frontend/
│   ├── src/App.jsx            ← Main app
│   ├── src/App.css            ← Styling
│   └── package.json
│
├── README.md                  ← Full documentation
├── setup.bat / setup.sh       ← Auto-setup
└── QUICKSTART.md              ← You are here
```

---

## 📚 Next Steps

- Read [README.md](./README.md) for full documentation
- Customize styling in `frontend/src/App.css`
- Modify export formats or add more fields in `frontend/src/App.jsx`
- Change API prompts in `backend/server.js`

---

## 💡 Tips

- **Test the UI first:** Leave API key as `your_api_key_here` to use sample data
- **Good menu images:** Clear, flat photos work best
- **Export data:** CSV works with Excel, JSON for programmatic use
- **Edit live:** All table cells are editable before exporting

---

## 🔗 Links

- Claude API: https://console.anthropic.com/apikeys
- Node.js: https://nodejs.org/
- React: https://react.dev/
- Vite: https://vitejs.dev/

Happy menu extracting! 🍽️
