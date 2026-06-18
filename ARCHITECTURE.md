# 🏗️ AI Menu Extractor - Architecture Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                              │
│                   http://localhost:3000                          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              FRONTEND (React + Vite)                     │   │
│  │                                                          │   │
│  │  1. Image Upload Input                                 │   │
│  │     └─ Select file from computer                       │   │
│  │                                                          │   │
│  │  2. Image Preview                                      │   │
│  │     └─ Shows selected image                            │   │
│  │                                                          │   │
│  │  3. Extract Button                                     │   │
│  │     └─ Sends image to backend                          │   │
│  │                                                          │   │
│  │  4. Loading State                                      │   │
│  │     └─ Shows "Extracting..." while waiting             │   │
│  │                                                          │   │
│  │  5. Editable Table                                     │   │
│  │     ├─ Category | Item Name | Description | Price     │   │
│  │     ├─ All cells are editable                          │   │
│  │     ├─ Add Row button                                  │   │
│  │     └─ Delete Row buttons                              │   │
│  │                                                          │   │
│  │  6. Export Buttons                                     │   │
│  │     ├─ Export CSV                                      │   │
│  │     └─ Export JSON                                     │   │
│  │                                                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP POST
                              │ multipart/form-data
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    YOUR COMPUTER (Backend)                       │
│                  http://localhost:5000                           │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │           BACKEND (Node.js + Express)                    │   │
│  │                                                          │   │
│  │  ┌────────────────────────────────────────────────────┐  │   │
│  │  │ POST /api/extract-menu                             │  │   │
│  │  │                                                    │  │   │
│  │  │ 1. Receive Image File (multer)                    │  │   │
│  │  │    └─ Uploaded to uploads/ folder                │  │   │
│  │  │                                                    │  │   │
│  │  │ 2. Convert to Base64                             │  │   │
│  │  │    └─ Read file as binary, encode as base64      │  │   │
│  │  │                                                    │  │   │
│  │  │ 3. Send to Claude API ──────────────┐            │  │   │
│  │  │    └─ Vision API with prompt       │            │  │   │
│  │  │                                     │            │  │   │
│  │  │ 4. Receive JSON Response  ◄────────┘            │  │   │
│  │  │    └─ Menu items in JSON format                 │  │   │
│  │  │                                                    │  │   │
│  │  │ 5. Parse JSON (Safe)                             │  │   │
│  │  │    ├─ Validate structure                          │  │   │
│  │  │    ├─ Extract fields                              │  │   │
│  │  │    └─ Fallback to sample data if error           │  │   │
│  │  │                                                    │  │   │
│  │  │ 6. Clean Up                                      │  │   │
│  │  │    └─ Delete temp image file                     │  │   │
│  │  │                                                    │  │   │
│  │  │ 7. Return JSON to Frontend                       │  │   │
│  │  │    └─ { data: [...], message?: "..." }          │  │   │
│  │  │                                                    │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  │                                                          │   │
│  │  📁 .env file (NEVER exposed)                          │   │
│  │     OPENAI_API_KEY=sk-ant-v1-...                       │   │
│  │                                                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ (IF API KEY MISSING)
                              │ OR (IF ERROR)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│              FALLBACK: Sample Menu Data                          │
│                                                                   │
│  [                                                              │
│    {                                                            │
│      "category": "Appetizers",                                 │
│      "item_name": "Bruschetta",                                │
│      "description": "Toasted bread with tomato...",           │
│      "price": "$8.99"                                          │
│    },                                                           │
│    ... more items ...                                          │
│  ]                                                              │
│                                                                   │
│  ✓ Perfect for testing without API key                         │
│  ✓ Shows how extraction works                                  │
│  ✓ Tests all UI features                                       │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
Step 1: USER ACTION
       ┌──────────────────────┐
       │  User selects image  │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │ Preview displays     │
       │ Show selected image  │
       └──────────┬───────────┘
                  │
Step 2: EXTRACTION REQUEST
       │
       ▼
       ┌──────────────────────┐
       │  User clicks button  │
       │  "Extract Menu"      │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Frontend converts   │
       │  image to binary     │
       │  (FileReader API)    │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Frontend shows      │
       │  "Extracting..."     │
       │  (loading state)     │
       └──────────┬───────────┘
                  │
Step 3: BACKEND PROCESSING
       │
       ▼
       ┌──────────────────────┐
       │  POST request to     │
       │  /api/extract-menu   │
       │  with image file     │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Multer receives     │
       │  and saves file      │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Convert to base64   │
       │  for API             │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Send to Claude      │
       │  Vision API with:    │
       │  - Image (base64)    │
       │  - Extract prompt    │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Claude API          │
       │  processes image     │
       │  (10-30 seconds)     │
       └──────────┬───────────┘
                  │
Step 4: RESPONSE PARSING
       │
       ▼
       ┌──────────────────────┐
       │  Claude returns      │
       │  JSON array of       │
       │  menu items          │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Backend validates   │
       │  JSON structure      │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Clean temp files    │
       │  (delete image)      │
       └──────────┬───────────┘
                  │
Step 5: RETURN TO FRONTEND
       │
       ▼
       ┌──────────────────────┐
       │  Send JSON response  │
       │  to frontend         │
       │  (HTTP 200)          │
       └──────────┬───────────┘
                  │
Step 6: FRONTEND DISPLAY
       │
       ▼
       ┌──────────────────────┐
       │  Frontend receives   │
       │  JSON data           │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Stop loading state  │
       │  Hide spinner        │
       └──────────┬───────────┘
                  │
                  ▼
       ┌──────────────────────┐
       │  Render table with   │
       │  extracted items     │
       └──────────┬───────────┘
                  │
Step 7: USER EDITS & EXPORTS
       │
       ├─ Edit cells
       ├─ Add rows
       ├─ Delete rows
       │
       ▼
       ┌──────────────────────┐
       │  Export to CSV       │
       │  or JSON             │
       │  Download file       │
       └──────────────────────┘
```

---

## Component Structure (Frontend)

```
App.jsx
├── State Management
│   ├── selectedImage (File object)
│   ├── imagePreview (Base64 data URL)
│   ├── menuData (Array of menu items)
│   ├── loading (Boolean)
│   └── error (String)
│
├── Event Handlers
│   ├── handleImageSelect()
│   ├── handleExtractMenu()
│   ├── handleAddRow()
│   ├── handleDeleteRow()
│   ├── handleCellChange()
│   ├── handleExportCSV()
│   └── handleExportJSON()
│
└── JSX Components
    ├── Header
    │   ├── Title
    │   └── Subtitle
    │
    ├── Upload Section
    │   ├── File Input
    │   └── Extract Button
    │
    ├── Preview Section
    │   └── Image Display
    │
    ├── Message Area
    │   └── Error/Info Messages
    │
    └── Table Section
        ├── Table Header
        │   ├── Title
        │   └── Action Buttons
        │       ├── Add Row
        │       ├── Export CSV
        │       └── Export JSON
        │
        └── Menu Table
            ├── Table Header Row
            │   ├── Category
            │   ├── Item Name
            │   ├── Description
            │   └── Price
            │
            └── Table Body Rows
                └── Editable Input Fields
```

---

## API Request/Response Format

### Request
```
POST /api/extract-menu HTTP/1.1
Host: localhost:5000
Content-Type: multipart/form-data

[Binary image file data]
```

### Success Response (200 OK)
```json
{
  "data": [
    {
      "category": "Appetizers",
      "item_name": "Bruschetta",
      "description": "Toasted bread with tomato, garlic, and basil",
      "price": "$8.99"
    },
    {
      "category": "Main Courses",
      "item_name": "Spaghetti Carbonara",
      "description": "Classic Italian pasta with eggs, cheese, and bacon",
      "price": "$14.99"
    }
  ],
  "message": "Successfully extracted menu"
}
```

### Demo Mode Response (No API Key)
```json
{
  "data": [ /* sample menu array */ ],
  "message": "Demo mode: Sample menu data returned (no OpenAI API key configured)"
}
```

### Error Response (500 Server Error)
```json
{
  "error": "Failed to extract menu",
  "message": "Invalid API key",
  "fallbackData": [ /* sample menu array */ ]
}
```

---

## File Storage Flow

```
User Upload
    │
    ▼
backend/uploads/ folder
    │
    ├─ Image file (temporary)
    │   └─ Converted to base64
    │   └─ Sent to Claude API
    │   └─ ✓ DELETED after processing
    │
    └─ No files remain after extraction
      (keeps server clean)
```

---

## Environment Variable Usage

```
backend/.env
│
├─ OPENAI_API_KEY
│  └─ Used only in backend/server.js
│  └─ Never sent to frontend
│  └─ Protected by .gitignore
│
└─ PORT
   └─ Server listens on this port
   └─ Default: 5000
```

---

## Error Handling Flow

```
Error Scenario 1: No Image Selected
       │
       ▼
    Frontend validates
       │
       ▼
    Shows: "Please select an image first"
       │
       ▼
    Stops - no request sent

Error Scenario 2: API Key Invalid
       │
       ▼
    Backend catches error
       │
       ▼
    Returns fallback data
       │
       ▼
    Frontend shows message
    "Failed to extract (Demo data shown)"

Error Scenario 3: Image Too Large
       │
       ▼
    Multer rejects
       │
       ▼
    Backend returns 400 error
       │
       ▼
    Frontend shows error message

Error Scenario 4: Network Error
       │
       ▼
    Frontend fetch fails
       │
       ▼
    catch block triggers
       │
       ▼
    Shows: "Error: Failed to extract menu"
```

---

## Security Architecture

```
SECURITY BOUNDARY
         │
    ┌────┴────────────────────────────────┐
    │                                      │
    │ FRONTEND (SAFE - No secrets)        │
    │ ✓ React code                        │
    │ ✓ Can be seen by users              │
    │ ✓ Can be inspected in DevTools      │
    │                                      │
    │ API Calls:                          │
    │ POST → http://localhost:5000/...    │
    │                                      │
    └─────────────────────────────────────┘
              │
              │ PROXY
              │
    ┌─────────┴───────────────────────────┐
    │                                      │
    │ BACKEND (PROTECTED - Has secrets)   │
    │ ✓ Runs on your computer             │
    │ ✓ Only you can see                  │
    │ ✓ API keys stored safely            │
    │                                      │
    │ .env file:                          │
    │ OPENAI_API_KEY=sk-ant-v1-...        │
    │ (Never exposed to frontend)         │
    │                                      │
    │ Backend makes API calls:            │
    │ POST → https://api.anthropic.com/   │
    │                                      │
    └─────────────────────────────────────┘
```

---

## Technology Interaction

```
User Browser
    │
    ├─ React 18 ────────┐
    │                   │
    ├─ Vite 5 ──────────┤ Builds & Runs Frontend
    │                   │
    └─ Vanilla CSS ─────┘
                        │
                        ▼ (HTTP)
                    localhost:3000
                        │
                        │
    ┌───────────────────┴──────────────────┐
    │                                      │
    │      Backend Server                  │
    │                                      │
    ├─ Node.js ────┐                      │
    │              │                      │
    ├─ Express ────┤ Handles Requests    │
    │              │                      │
    └─ Multer ─────┘                      │
         │                                 │
         │                                 │
    ┌────┴────────────────────────────────┐│
    │ Handles Image:                       ││
    ├─ Receives file                       ││
    ├─ Converts to base64                  ││
    ├─ Sends to AI API                     ││
    └────────────────────────────────────┘
                        │
                        ▼
                   Claude API
                 (Anthropic Cloud)
                        │
                        │ Returns JSON
                        ▼
                   Backend parses
                        │
                        ▼ (HTTP Response)
                   Frontend receives
                        │
                        ▼
                   React re-renders
                        │
                        ▼
                   User sees table
```

---

## Performance Considerations

```
Speed Optimization:

Frontend:
├─ Vite dev server: ~200ms startup
├─ React components: Instant render
└─ CSS: No framework overhead

Backend:
├─ Express: Lightweight
├─ File upload: Depends on size (usually < 1s)
└─ Claude API: 10-30 seconds (AI processing)

Network:
├─ Image upload: Depends on file size (1-5 seconds)
├─ Image download (response): < 1 second
└─ Total user-wait: Mostly Claude API time
```

---

This architecture is designed to be:
✅ **Simple** - Easy to understand
✅ **Secure** - API keys protected
✅ **Scalable** - Can be extended
✅ **Performant** - No unnecessary processing
✅ **Maintainable** - Clear separation of concerns
