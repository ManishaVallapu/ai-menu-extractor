# AI Menu Extractor

A full-stack web application that extracts structured menu data from restaurant menu card images using AI (Claude Vision API).

## Features

✨ **Upload Menu Image** - Select a restaurant menu image for processing
👀 **Image Preview** - See the uploaded image before extraction
🤖 **AI Extraction** - Automatically extract menu items, descriptions, and prices using Claude AI
✏️ **Editable Table** - Edit extracted data in a live table with add/delete row options
📥 **Export Options** - Download menu data as CSV or JSON
🔐 **Secure** - API keys kept safe on backend, never exposed to frontend

## Project Structure

```
ai-menu-extractor/
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── App.css        # Styling
│   │   └── main.jsx       # Entry point
│   ├── index.html         # HTML template
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
│
└── backend/               # Node.js + Express server
    ├── server.js          # Express server & API endpoints
    ├── package.json       # Backend dependencies
    ├── .env               # Environment variables (API keys)
    └── uploads/           # Temporary image storage
```

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Fast build tool and dev server
- **Vanilla CSS** - Clean, simple styling (no Tailwind)

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Multer** - File upload handling
- **Claude Vision API** - AI-powered image analysis

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key (get one at https://console.anthropic.com/apikeys)

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `backend` folder:
```
OPENAI_API_KEY=your_actual_api_key_here
PORT=5000
```

Replace `your_actual_api_key_here` with your actual Claude API key from Anthropic.

4. Start the backend server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

✅ If you see: "⚠️ Warning: OPENAI_API_KEY not configured" - use sample data instead

### Frontend Setup

1. Open a new terminal and navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## How to Use

1. **Upload Image**: Click the upload area to select a restaurant menu image (JPG, PNG, etc.)

2. **Preview**: Your selected image will appear in a preview section

3. **Extract Menu**: Click the "Extract Menu" button to send the image to the backend for AI processing

4. **Wait for Results**: The button shows "Extracting..." while processing

5. **Edit Data**: Once extracted, the menu items appear in an editable table:
   - Click any cell to edit it
   - Change category, item name, description, or price
   - Add new rows with "+ Add Row" button
   - Delete rows with "Delete" button

6. **Export Data**:
   - Click "Export CSV" to download as spreadsheet format
   - Click "Export JSON" to download as JSON format

## API Endpoints

### Health Check
```
GET http://localhost:5000/api/health
```
Returns server status.

### Extract Menu
```
POST http://localhost:5000/api/extract-menu
```

**Request:**
- Content-Type: `multipart/form-data`
- Body: `image` (file)

**Response:**
```json
{
  "data": [
    {
      "category": "Appetizers",
      "item_name": "Bruschetta",
      "description": "Toasted bread with tomato and basil",
      "price": "$8.99"
    }
  ]
}
```

## Sample Data

If no OpenAI API key is configured, the backend returns sample Italian restaurant menu data for testing:
- Appetizers: Bruschetta, Calamari Fritti
- Main Courses: Spaghetti Carbonara, Grilled Salmon
- Desserts: Tiramisu, Panna Cotta

## Configuration

### Environment Variables

**Backend `.env` file:**
```
OPENAI_API_KEY=your_api_key_here
PORT=5000
```

### Frontend Configuration

The frontend is configured to call the backend at:
```
http://localhost:5000/api/extract-menu
```

If you need to change the backend URL, edit the fetch URL in `frontend/src/App.jsx` (line 38).

## Error Handling

- **No image selected**: Shows error message "Please select an image first"
- **Upload failed**: Displays error details from the server
- **API unavailable**: Uses fallback sample data for testing
- **Invalid response**: Gracefully falls back to sample data

## Troubleshooting

### Backend won't start
```
Error: Cannot find module 'express'
```
Solution: Run `npm install` in the backend folder

### Frontend can't connect to backend
```
Error: Failed to extract menu
```
Solution: Make sure backend is running on `http://localhost:5000`

### OpenAI API errors
- Check your API key in `.env` file
- Ensure the key is valid and has sufficient credits
- Backend will use sample data if key is missing

### Port already in use
If port 5000 or 3000 is already in use:
- Backend: Change `PORT=5000` in `.env` to another port
- Frontend: Change port in `vite.config.js` `server.port`

## Security Notes

🔒 **API Key Protection:**
- OpenAI API key is stored ONLY in backend `.env` file
- Frontend never has access to the API key
- All API requests go through backend proxy
- API key never exposed in network requests

## Scripts

### Backend
```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start server
```

### Frontend
```bash
npm run dev      # Start dev server with hot reload
npm run build    # Build for production
npm run preview  # Preview production build
```

## File Upload Size

Default max file size: 50MB (set by multer in backend/server.js)

Modify if needed:
```javascript
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 100 * 1024 * 1024 } // 100MB
});
```

## Performance Tips

1. **Image Size**: Crop or compress menu images for faster processing
2. **File Format**: JPG files process faster than PNG
3. **Quality**: Ensure menu text is clear and readable in the image

## License

MIT

## Support

If you encounter any issues:
1. Check that both frontend and backend are running
2. Verify OpenAI API key is set correctly
3. Check browser console (F12) for frontend errors
4. Check terminal for backend errors
5. Ensure ports 3000 and 5000 are available
