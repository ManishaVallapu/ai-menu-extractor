# AI Menu Extractor

A concise full‑stack application that extracts structured restaurant menu data from images using Google Gemini Vision.

Key points:
- Uses Google Gemini Vision (`@google/generative-ai`) on the backend.
- Configure your API key in `backend/.env` as `GEMINI_API_KEY`.
- Model: `gemini-2.5-flash` (used for vision + multimodal extraction).
- Frontend: React + Vite. Backend: Node.js + Express + Multer.
- Output: array of items with `category`, `item_name`, `description`, and numeric `price` (number, not a string).

Features
- Multiple image upload (1–20 pages) with gallery preview
- AI extraction via Google Gemini Vision (merges pages)
- Automatic duplicate removal (by `item_name`, case-insensitive)
- Editable data table (inline edits, add/delete rows)
- CSV, JSON and Excel (.xlsx) export
- Safe backend proxy for the API key

Quick example response
```json
{
  "data": [
    {
      "category": "Appetizers",
      "item_name": "Bruschetta",
      "description": "Toasted bread with tomato and basil",
      "price": 8.99
    }
  ]
}
```

Project layout
```
ai-menu-extractor/
├─ frontend/        # React + Vite app
├─ backend/         # Express API + Gemini integration
│  ├─ server.js
│  ├─ package.json
│  ├─ .env          # set GEMINI_API_KEY here (excluded from git)
│  └─ uploads/      # temporary files (excluded from git)
└─ docs/            # documentation files
```

Installation (short)
1. Install backend deps:
```bash
cd backend
npm install
```
2. Install frontend deps:
```bash
cd ../frontend
npm install
```
3. Create `backend/.env`:
```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```
4. Start servers:
```bash
# Terminal 1
cd backend && npm run dev
# Terminal 2
cd frontend && npm run dev
```

Notes
- If `GEMINI_API_KEY` is missing or the AI call fails, the backend will return demo/sample data so you can test editing and export in the frontend.
- Do not commit `backend/.env`, `node_modules/`, or `backend/uploads/` to version control. Add them to `.gitignore`.
- The backend uses `gemini-2.5-flash` by default; change model in `backend/server.js` only if you understand the implications.

API
- Health: `GET /api/health`
- Extract: `POST /api/extract-menu` (multipart/form-data, field `images` — send multiple files)

If you need more details, read the other documentation files in the repository.

License: MIT
