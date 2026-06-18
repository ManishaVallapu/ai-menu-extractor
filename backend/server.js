import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const upload = multer({ dest: 'uploads/' });

// Middleware
app.use(cors());
app.use(express.json());

// Create uploads folder if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Initialize Google Generative AI client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Sample menu data for demo/fallback
const sampleMenuData = [
  {
    category: "Appetizers",
    item_name: "Bruschetta",
    description: "Toasted bread with tomato, garlic, and basil",
    price: 260
  },
  {
    category: "Appetizers",
    item_name: "Calamari Fritti",
    description: "Golden fried squid with marinara sauce",
    price: 240
  },
  {
    category: "Main Courses",
    item_name: "Spaghetti Carbonara",
    description: "Classic Italian pasta with eggs, cheese, and bacon",
    price: 345
  },
  {
    category: "Main Courses",
    item_name: "Grilled Salmon",
    description: "Fresh Atlantic salmon with lemon butter sauce",
    price: 320
  },
  {
    category: "Desserts",
    item_name: "Tiramisu",
    description: "Traditional Italian dessert with mascarpone and coffee",
    price: 250
  },
  {
    category: "Desserts",
    item_name: "Panna Cotta",
    description: "Silky vanilla cream with berry compote",
    price: 260
  }
];

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Extract menu endpoint
app.post('/api/extract-menu', upload.single('image'), async (req, res) => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    // Read the uploaded file
    const imagePath = req.file.path;
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');

    // Check if API key is available
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      // Return sample data if no API key
      fs.unlinkSync(imagePath); // Clean up
      return res.json({
        data: sampleMenuData,
        message: 'Demo mode: Sample menu data returned (no Gemini API key configured)'
      });
    }

    // Send to Google Gemini Vision API
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const response = await model.generateContent([
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Image
        }
      },
      `Extract all menu items from this restaurant menu image. Return ONLY a valid JSON array with no other text.

Each item must have:
- category
- item_name
- description
- price

Rules:
- Extract every visible menu item.
- Keep exact item names.
- Price must be a number, not a string.
- Do not include ₹, $, commas, or any currency symbols.
- If description is missing, return an empty string.
- Return valid JSON only.

Example:
[
  {
    "category": "Soup",
    "item_name": "Veg Manchow Soup",
    "description": "",
    "price": 210
  }
]`
    ]);

    // Extract JSON from response
    let extractedText = response.response.text();
    
    // Try to parse JSON - look for JSON array in the response
    let menuData = [];
    const jsonMatch = extractedText.match(/\[[\s\S]*\]/);
    
    if (jsonMatch) {
      try {
        menuData = JSON.parse(jsonMatch[0]);
        
        // Validate and clean the data
        if (Array.isArray(menuData)) {
          menuData = menuData.map(item => {
            // Clean price: remove currency symbols, keep only numbers and dots
            let price = String(item.price || '').trim();
            price = price.replace(/[^\d.]/g, ''); // Remove all non-digit, non-dot characters
            
            return {
              category: String(item.category || '').trim(),
              item_name: String(item.item_name || item.name || '').trim(),
              description: String(item.description || '').trim(),
              price: Number(price) || 0
            };
          });
        } else {
          menuData = sampleMenuData;
        }
      } catch (parseError) {
        menuData = sampleMenuData;
      }
    } else {
      menuData = sampleMenuData;
    }

    // Clean up uploaded file
    fs.unlinkSync(imagePath);

    res.json({ data: menuData });
  } catch (error) {
    console.error('Error extracting menu:', error);

    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    return res.json({
      data: sampleMenuData,
      message: 'Gemini API failed or quota exceeded. Showing sample data for demo.'
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  if (process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
    console.log('⚠️  Warning: GEMINI_API_KEY not configured. Using sample data for demo.');
  }
});
