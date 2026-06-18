# 🎉 AI Menu Extractor - Project Summary

This document summarizes the project, features, setup notes, and testing guidance for the AI Menu Extractor (React + Vite frontend, Node/Express backend with Google Gemini integration).

---

## Quick Start

- Install dependencies:
  - `cd backend && npm install`
  - `cd frontend && npm install`
- Add your Gemini API key in `backend/.env`:
```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```
- Start servers:
  - Terminal 1: `cd backend && npm run dev`
  - Terminal 2: `cd frontend && npm run dev`

If you don't add a key, the backend returns sample/demo data for UI testing.

---

## Features

- Multiple image upload (1–20 images) with gallery previews and removal
- Sequential server-side processing of images via Google Gemini
- Merge results across pages and remove duplicates (by `item_name`, case-insensitive)
- Normalize `price` to Number on the backend
- Inline-editable table on frontend
- Exports: CSV, JSON, Excel (.xlsx via SheetJS)
- Graceful fallback: returns `sampleMenuData` on missing key or Gemini errors

---

## Architecture

- Frontend: React + Vite — `frontend/src/App.jsx` handles file selection, previews, extraction request, editable table, and exports (including Excel via `xlsx`).
- Backend: Node.js + Express — `backend/server.js` accepts multipart `images` (up to 20), encodes images, calls Gemini via `@google/generative-ai`, parses JSON response, normalizes data, deduplicates, and returns combined results.
- API key kept server-side in `backend/.env` as `GEMINI_API_KEY`.

---

## Dependencies (high-level)

- Backend: `express`, `multer`, `@google/generative-ai`, `dotenv`, `cors`, `nodemon`.
- Frontend: `react`, `react-dom`, `vite`, `xlsx` (SheetJS) for Excel export.

---

## Testing Checklist

1. Run setup scripts or `npm install` in each folder.
2. Start backend and frontend.
3. Without API key: upload image(s) → click Extract → verify sample data appears.
4. With API key: upload real menu images → verify extraction, merged results, and deduplication.
5. Test exports: CSV, JSON, and Excel (`menu.xlsx`).

---

## Notes & Next Steps

- Update `setup.sh` / `setup.bat` to mention `GEMINI_API_KEY` (done).
- Verify `.gitignore` contains `backend/.env`, `node_modules/`, and `backend/uploads/`.
- Consider using actual `file.mimetype` when sending inline mimeType to Gemini for robustness.
- Run `npm install` and start both servers locally to validate runtime behavior.

---

**Built with:** React • Vite • Node.js • Express • Gemini Vision API
