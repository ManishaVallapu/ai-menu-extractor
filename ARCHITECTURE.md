# AI Menu Extractor — Architecture

Overview
- Frontend (React + Vite) accepts an image upload, previews it, and sends it to the backend.
- Backend (Node.js + Express) receives the image via `multer`, encodes it, calls Google Gemini Vision, parses the returned text/JSON, sanitizes the output, and returns a structured JSON array.
- Data shape: each item contains `category` (string), `item_name` (string), `description` (string), `price` (number).

High-level flow
1. User selects an image in the browser
2. Frontend POSTs the file to `POST /api/extract-menu` (multipart/form-data)
3. Backend saves the file temporarily in `uploads/`
4. Backend reads file, encodes as base64 and calls Google Gemini via `@google/generative-ai` using model `gemini-2.5-flash`
5. Backend extracts JSON from the model output, validates fields, coerces `price` to a numeric value, and falls back to demo data on errors
6. Backend deletes temporary file and returns `{ data: [...] }` to the frontend

Resilience and errors
- If `GEMINI_API_KEY` is missing or the Gemini call fails (including quota/429 responses), the backend returns demo data and logs the real error to its console. This prevents 500 responses for end users.
- The backend sanitizes and normalizes `price` to a number before returning to the frontend.

Security
- API keys are stored only in `backend/.env` as `GEMINI_API_KEY` and never sent to the frontend.
- Add `backend/.env`, `node_modules/`, and `backend/uploads/` to `.gitignore`.

API contract
- Request: `POST /api/extract-menu` multipart form data with `image` file field.
- Success response: `200 OK` JSON:
```json
{ "data": [ { "category": "Appetizers", "item_name": "Bruschetta", "description": "...", "price": 8.99 } ] }
```

Components
- Frontend: `App.jsx` handles file selection, preview, upload, table editing, and CSV/JSON export.
- Backend: `server.js` (Express) handles uploads, Gemini call, parsing, normalization, cleanup, and response.

Storage
- Temporary only: `backend/uploads/` for incoming files (deleted after processing).
- No persistent DB in this project by design.

Extensibility
- Swap the Gemini model in `backend/server.js` to a different supported model if needed.
- To persist results, add a simple datastore (SQLite/Postgres) behind the backend API.
