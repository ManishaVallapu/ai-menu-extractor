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
app.post('/api/extract-menu', upload.array('images', 20), async (req, res) => {
  try {
    // Validate files
    const files = req.files || [];
    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No image files provided' });
    }

    if (files.length > 20) {
      // Clean up files
      files.forEach(f => { if (fs.existsSync(f.path)) fs.unlinkSync(f.path); });
      return res.status(400).json({ error: 'Too many files. Maximum 20 images allowed.' });
    }

    // Check API key availability
    const missingKey = !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here';
    if (missingKey) {
      // Clean up files
      files.forEach(f => { if (fs.existsSync(f.path)) fs.unlinkSync(f.path); });
      return res.json({
        data: sampleMenuData,
        message: 'Demo mode: Sample menu data returned (no Gemini API key configured)'
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    let combinedItems = [];

    // Process each image sequentially
    for (const file of files) {
      try {
        const imageBuffer = fs.readFileSync(file.path);
        const base64Image = imageBuffer.toString('base64');

        const response = await model.generateContent([
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          `Extract all menu items from this restaurant menu image. Return ONLY a valid JSON array with no other text.\n\nEach item must have: category, item_name, description, price. Price must be a number (no currency symbols). If description is missing, return an empty string.`
        ]);

        const extractedText = response.response.text();
        const jsonMatch = extractedText.match(/\[[\s\S]*\]/);

        if (jsonMatch) {
          try {
            const menuData = JSON.parse(jsonMatch[0]);
            if (Array.isArray(menuData)) {
              const cleaned = menuData.map(item => {
                let price = String(item.price || '').trim();
                price = price.replace(/[^\d.]/g, '');

                return {
                  category: String(item.category || '').trim(),
                  item_name: String(item.item_name || item.name || '').trim(),
                  description: String(item.description || '').trim(),
                  price: Number(price) || 0
                };
              });

              combinedItems = combinedItems.concat(cleaned);
            }
          } catch (parseError) {
            // skip this file's result on parse error
            console.error('Parse error for file', file.originalname, parseError);
          }
        }
      } catch (innerErr) {
        console.error('Error processing file', file.originalname, innerErr);
      } finally {
        // Clean up each file
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      }
    }

    // Remove duplicates based on item_name (case-insensitive), keep first occurrence
    const seen = new Set();
    const deduped = [];
    for (const item of combinedItems) {
      const key = (item.item_name || '').toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        deduped.push(item);
      }
    }

    // If nothing extracted, return sample data
    const finalData = deduped.length > 0 ? deduped : sampleMenuData;

    return res.json({ data: finalData });
  } catch (error) {
    console.error('Error extracting menu:', error);

    // Clean up any uploaded files
    const files = req.files || [];
    files.forEach(f => { if (fs.existsSync(f.path)) fs.unlinkSync(f.path); });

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
