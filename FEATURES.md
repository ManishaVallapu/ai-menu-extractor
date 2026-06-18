# Features — AI Menu Extractor

This file documents the core features and how they work in the current implementation (Google Gemini Vision).

Image Upload & Preview
- File input accepts common image types (JPG, PNG, WebP, etc.)
- Supports multiple image selection (1–20 files)
- Selected images are previewed in a gallery with thumbnails and can be removed before extraction
- Multer on the backend stores the uploaded files temporarily in `backend/uploads/` and they are removed after processing

AI Extraction
- Backend calls Google Gemini Vision via `@google/generative-ai` using model `gemini-2.5-flash`.
- The prompt requests a JSON array containing objects with fields: `category`, `item_name`, `description`, `price`.
- The backend processes multiple pages sequentially and merges extracted items into one combined list.
- Backend extracts JSON from each model response, validates the structure, coerces `price` to a numeric type, and merges results.
- Automatic duplicate removal occurs server-side: duplicates are detected by `item_name` (case-insensitive) and the first occurrence is kept.
- If parsing fails or the API call fails (including quota/429), the backend returns demo/sample data so the frontend continues to work.

Editable Table
- The frontend displays a table with columns: Category, Item Name, Description, Price.
- All cells are editable inline. Changes update local state immediately.
- Users can add new rows and delete existing rows.

Export
- CSV export: compatible with Excel and Google Sheets. Price values are numeric (no currency symbol) in the CSV.
- JSON export: valid JSON array matching the in-app data structure, with `price` as a number.
- Excel (.xlsx) export: added on the frontend using SheetJS (`xlsx`) with sheet name `Menu Data`.

Data Format
- Example item:
```json
{
  "category": "Main Courses",
  "item_name": "Grilled Salmon",
  "description": "Fresh Atlantic salmon with lemon butter sauce",
  "price": 12.5
}
```

Robustness & Fallback
- Missing or invalid `GEMINI_API_KEY`: demo data returned.
- API quota or other errors: demo data returned; full error logged on the backend.

Notes for developers
- Backend model string is configurable in `backend/server.js` (default: `gemini-2.5-flash`).
- Keep `GEMINI_API_KEY` in `backend/.env`; do not expose it to the frontend.
- `.env`, `node_modules/`, and `backend/uploads/` should be excluded from git.
