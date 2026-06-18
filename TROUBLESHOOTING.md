# 🔧 AI Menu Extractor - Troubleshooting Guide

## Quick Reference

| Problem | Quick Fix |
|---------|-----------|
| Port already in use | Change PORT in `.env` |
| Cannot find module | Run `npm install` in that folder |
| API key invalid | Get new key from Anthropic console |
| Backend not running | Terminal 1: `cd backend && npm run dev` |
| Frontend won't load | Terminal 2: `cd frontend && npm run dev` |
| No extraction response | Check backend console for errors |
| Export not working | Ensure table has data first |
| Image won't upload | Use JPG/PNG under 50MB |

---

## Backend Issues

### Issue 1: Backend won't start

**Error Message:**
```
Error: Cannot find module 'express'
```

**Cause:** Dependencies not installed

**Solution:**
```bash
cd backend
npm install
npm run dev
```

**Alternative Solution:**
```bash
cd backend
rm -rf node_modules
rm package-lock.json
npm install
npm run dev
```

---

### Issue 2: Port 5000 already in use

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Cause:** Another application using port 5000

**Solution 1: Change the port**
Edit `backend/.env`:
```
PORT=5001
```

**Solution 2: Kill process using port (Windows)**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Solution 3: Kill process using port (Mac/Linux)**
```bash
lsof -ti:5000 | xargs kill -9
```

---

### Issue 3: API key invalid

**Error Message:**
```
Error: Invalid API key
or
401 Unauthorized
```

**Cause:** Wrong or expired API key

**Steps:**
1. Go to: https://console.anthropic.com/apikeys
2. Generate a new API key
3. Copy the key
4. Open `backend/.env`
5. Replace the old key with new one
6. Restart backend:
   ```bash
   npm run dev
   ```

**Verify Key Format:**
- Should start with: `sk-ant-v1-`
- Should be 100+ characters
- No spaces or extra characters
- Not in quotes

---

### Issue 4: Backend crashes on image upload

**Error Message:**
```
Error: ENOENT: no such file or directory, open 'uploads/...'
```

**Cause:** uploads folder doesn't exist

**Solution:**
```bash
cd backend
mkdir uploads
npm run dev
```

**Or:** Delete node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

### Issue 5: Timeout waiting for Claude API

**Error Message:**
```
Error: API timeout
or
Connection timeout after 30s
```

**Cause:** 
- Slow internet connection
- Claude API overloaded
- Large image size

**Solutions:**
1. Check internet connection
2. Wait a minute and retry
3. Use smaller image (resize/crop)
4. Try a different image
5. Use demo mode (no API needed)

---

### Issue 6: CORS error

**Error Message:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Cause:** Backend not running or wrong URL

**Solution:**
- Make sure backend is running in Terminal 1
- Check backend shows: `Server running on http://localhost:5000`
- Check frontend calls correct URL: `http://localhost:5000/api/extract-menu`

---

### Issue 7: Node.js/npm not found

**Error Message:**
```
'node' is not recognized as an internal or external command
or
command not found: npm
```

**Cause:** Node.js not installed or not in PATH

**Solution:**
1. Download Node.js: https://nodejs.org/
2. Install (follow wizard)
3. Restart terminal
4. Verify: `node --version` and `npm --version`
5. Try again: `npm run dev`

---

## Frontend Issues

### Issue 1: Frontend won't start

**Error Message:**
```
Error: Cannot find module 'react'
```

**Solution:**
```bash
cd frontend
npm install
npm run dev
```

---

### Issue 2: Port 3000 already in use

**Error Message:**
```
Port 3000 is in use, trying another one...
```

**Solution 1: Use different port**
Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 3001,  // Changed from 3000
  open: true
}
```

**Solution 2: Kill process using port (Windows)**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Solution 3: Kill process using port (Mac/Linux)**
```bash
lsof -ti:3000 | xargs kill -9
```

---

### Issue 3: Page won't load

**Error:** Blank white page or loading spinner stuck

**Cause:** Vite dev server not fully loaded or backend not running

**Solutions:**
1. Hard refresh browser: `Ctrl+Shift+R` (or `Cmd+Shift+R` Mac)
2. Clear browser cache:
   - Press `F12` (DevTools)
   - Right-click reload button
   - Select "Empty cache and hard refresh"
3. Check backend is running:
   - Terminal 1 should show: `Server running on http://localhost:5000`
   - If not, start backend

---

### Issue 4: Console errors

**Error in Console (F12):**
```
Uncaught TypeError: Cannot read property 'map' of undefined
```

**Cause:** Malformed response from backend

**Solution:**
1. Check backend is running
2. Check backend console for errors
3. Try demo mode (no API key)
4. Check API key configuration

---

### Issue 5: Upload button not working

**Problem:** Can't click upload button or file picker doesn't open

**Solutions:**
1. Hard refresh: `Ctrl+Shift+R`
2. Clear cache: `Ctrl+Shift+Delete`
3. Try different browser
4. Check browser permissions for file access

---

### Issue 6: File upload too slow

**Problem:** Image upload taking > 10 seconds

**Causes:**
- Large file size (> 50MB)
- Slow internet
- Background apps using bandwidth

**Solutions:**
1. Use smaller image:
   - Crop image to just menu
   - Resize to 1000x1000px
   - Compress image file
2. Check internet speed
3. Close other apps using bandwidth
4. Try wired connection instead of WiFi

---

## Data & Extraction Issues

### Issue 1: Extraction returns wrong data

**Problem:** Menu items are incorrect or incomplete

**Cause:** 
- Image not clear
- Menu text too small
- Wrong language detected

**Solutions:**
1. Try different image (clearer photo)
2. Ensure menu text is legible
3. Crop image to show only menu
4. Use JPG format (not PNG or GIF)
5. Increase image brightness/contrast

**Test:**
- Try sample data (leave API key as is)
- Verify UI and export work correctly
- Then get new API key and try again

---

### Issue 2: Table is empty after extraction

**Problem:** Extraction completes but no data appears in table

**Cause:** 
- Claude returned empty array
- JSON parsing failed
- Backend error

**Solution:**
1. Check browser console (F12)
2. Check backend terminal for error messages
3. Try same image again
4. Check .env file for API key
5. Use demo mode to test UI

---

### Issue 3: Price format incorrect

**Problem:** Prices missing $ symbol or wrongly formatted

**Cause:** Claude API extracted differently than expected

**Solutions:**
1. Edit prices in table manually
2. Add $ symbol manually
3. Export and fix in spreadsheet
4. Try different menu image

---

### Issue 4: Column data in wrong cells

**Problem:** Description appears in price, price in category, etc.

**Cause:** Image text layout confused AI

**Solutions:**
1. Use clearer menu image
2. Crop image to show one section at a time
3. Edit table cells manually
4. Reorder columns in exported file

---

## Export Issues

### Issue 1: Export button does nothing

**Problem:** Click export but no file downloads

**Solutions:**
1. Check: Table has data (not empty)
2. Check: Browser allows downloads
3. Check: Downloads folder not full/locked
4. Try: Different browser
5. Try: Incognito/Private mode

---

### Issue 2: Downloaded file is empty

**Problem:** CSV/JSON file has no data or wrong format

**Cause:** Table was empty when exported

**Solution:** Ensure menu data loaded before exporting

**Steps:**
1. Click extract menu
2. Wait for table to appear
3. Verify data shows in table
4. Then click export

---

### Issue 3: CSV shows garbage characters

**Problem:** CSV file has special characters or encoding issues

**Cause:** Wrong character encoding

**Solution:**
1. Open with correct encoding
2. In Excel: File → Open → Choose encoding (UTF-8)
3. In Google Sheets: Import → Select UTF-8

---

### Issue 4: JSON won't open in text editor

**Problem:** Error opening JSON file

**Cause:** File corrupted or wrong extension

**Solution:**
1. Re-export file
2. Make sure file ends with `.json`
3. Try different text editor
4. Check file size is > 0 bytes

---

## Browser-Specific Issues

### Chrome

**Issue: Large image upload hangs**
```
Solution: Use JPG instead of PNG
```

**Issue: Multiple extractions fail**
```
Solution: Clear cache (Ctrl+Shift+Delete)
```

---

### Firefox

**Issue: File download blocked**
```
Solution: Check Firefox download settings
```

---

### Safari (Mac)

**Issue: Localhost won't load**
```
Solution: Use 127.0.0.1 instead of localhost
Visit: http://127.0.0.1:3000
```

---

### Edge

**Issue: CORS error**
```
Solution: Make sure backend running
Check: http://localhost:5000/api/health
```

---

## Performance Issues

### Issue 1: Extraction takes too long

**Normal time:** 10-30 seconds (Claude API processing)

**If longer than 1 minute:**
1. Check internet connection
2. Check CPU/RAM not maxed out
3. Try smaller image
4. Try different image
5. Wait and try again

---

### Issue 2: Table editing is slow/laggy

**Cause:** Too many rows in table (100+)

**Solution:**
1. Delete unused rows
2. Split data into multiple uploads
3. Export and work in spreadsheet

---

### Issue 3: Browser freezing

**Cause:** Large data set

**Solution:**
1. Close other browser tabs
2. Close other applications
3. Restart browser
4. Export data and reduce size

---

## Network Issues

### Issue 1: Backend can't connect to Claude API

**Error in terminal:**
```
Error: getaddrinfo ENOTFOUND api.anthropic.com
```

**Cause:** No internet or network blocked

**Solution:**
1. Check internet connection
2. Check firewall not blocking requests
3. Try with different network (mobile hotspot)
4. Check API key format

---

### Issue 2: Slow API responses

**Problem:** Extraction takes 60+ seconds

**Cause:** 
- Slow internet
- Claude API overloaded
- Large image

**Solution:**
1. Check internet speed
2. Try smaller image
3. Wait and retry
4. Use demo mode

---

## Configuration Issues

### Issue 1: .env file not read

**Problem:** API key not working even though in .env

**Cause:** Backend not restarted or .env not saved

**Solution:**
1. Verify .env file saved (Ctrl+S)
2. Check file location: `backend/.env` (not in wrong folder)
3. Stop backend (Ctrl+C)
4. Start backend again: `npm run dev`

---

### Issue 2: .env file not found

**Error:**
```
Error: Cannot find module '.env'
```

**Solution:**
1. Check .env exists in backend folder
2. Create if missing:
   ```bash
   echo OPENAI_API_KEY=your_key_here > .env
   echo PORT=5000 >> .env
   ```
3. Restart backend

---

## Installation Issues

### Issue 1: npm install hangs

**Problem:** Installation seems stuck (no progress)

**Solution:**
1. Wait 5+ minutes (dependencies downloading)
2. If still stuck, try: `Ctrl+C` to stop
3. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
4. Try install again:
   ```bash
   npm install
   ```

---

### Issue 2: Disk space error

**Error:**
```
ENOSPC: no space left on device
```

**Cause:** Not enough disk space

**Solution:**
1. Delete unnecessary files
2. Empty recycle bin
3. Free up at least 1GB
4. Try install again

---

### Issue 3: Permission denied

**Error (Mac/Linux):**
```
permission denied: npm
```

**Solution:**
```bash
sudo npm install
```

Or fix permissions:
```bash
sudo chown -R $(whoami) ~/.npm
```

---

## Security Issues

### Issue 1: API key leaked in git

**Prevent:** Already protected by .gitignore

**If already happened:**
1. Regenerate API key: https://console.anthropic.com/apikeys
2. Delete old key
3. Force push to git: `git push -f`
4. Never commit .env file

---

### Issue 2: Accidentally exposed API key in code

**Solution:**
1. Don't hardcode API keys
2. Always use environment variables
3. Always add .env to .gitignore
4. Regenerate API key

---

## Getting Help

### Debugging Steps
1. **Check logs:**
   - Frontend: Browser console (F12)
   - Backend: Terminal output

2. **Verify setup:**
   - Run SETUP_VERIFICATION.md checklist
   - Make sure both servers running

3. **Try demo mode:**
   - Leave API key as `your_api_key_here`
   - Test without AI API

4. **Check documentation:**
   - README.md - Features overview
   - QUICKSTART.md - Quick setup
   - FEATURES.md - Feature details
   - ARCHITECTURE.md - System design

5. **Isolate issue:**
   - Test each feature separately
   - Try different images/browsers
   - Run setup script again

---

## Still Having Issues?

### Information to gather:
1. Error message (copy exact text)
2. What you were doing when error occurred
3. Browser type and version
4. Operating system (Windows/Mac/Linux)
5. Terminal output from servers

### Documentation to check:
- [ ] README.md - General overview
- [ ] QUICKSTART.md - Setup issues
- [ ] INSTALL.md - Installation help
- [ ] FEATURES.md - Feature issues
- [ ] ARCHITECTURE.md - Design issues
- [ ] SETUP_VERIFICATION.md - Verification checklist

### Reset everything:
```bash
# Delete everything
rm -rf backend/node_modules backend/package-lock.json
rm -rf frontend/node_modules frontend/package-lock.json

# Reinstall
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# Start fresh
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend && npm run dev
```

---

## Common Success Indicators

✅ Backend shows: `Server running on http://localhost:5000`
✅ Frontend shows: `Local: http://localhost:3000/`
✅ Browser loads app successfully
✅ Upload button works
✅ Extraction completes (shows table)
✅ Export buttons create files
✅ No red console errors

---

## Most Common Issues (80%)

1. **npm install not run** → Run `npm install` in both folders
2. **Wrong port** → Change PORT in .env or vite.config.js
3. **Backend not running** → Terminal 1 shows "Server running"
4. **API key wrong** → Get new key from Anthropic console
5. **Node.js not installed** → Install from https://nodejs.org/

---

## Quick Fixes (Try These First!)

```bash
# Fix 1: Reinstall dependencies
rm -rf backend/node_modules frontend/node_modules
npm install --save

# Fix 2: Clear all npm cache
npm cache clean --force

# Fix 3: Reset everything
git clean -fd
npm install

# Fix 4: Restart everything
# Kill terminals (Ctrl+C in both)
# Close browser
# Start fresh from step 1
```

---

Happy debugging! 🔍

Remember: Most issues are solved by:
1. Running `npm install`
2. Adding API key to .env
3. Starting both servers
4. Hard refreshing browser

If all else fails, reset and try the setup script again! 🚀
