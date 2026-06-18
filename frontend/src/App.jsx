import { useState } from 'react';
import './App.css';
import * as XLSX from 'xlsx';

function App() {
  const [selectedImages, setSelectedImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [menuData, setMenuData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    // limit to 20
    const allFiles = [...selectedImages, ...files].slice(0, 20);
    setSelectedImages(allFiles);

    // generate previews
    const readers = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => resolve(ev.target.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then(results => {
      setImagePreviews(prev => [...prev, ...results].slice(0,20));
    });

    setError('');
  };

  const removeImageAt = (index) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleExtractMenu = async () => {
    if (selectedImages.length === 0) {
      setError('Please select at least one image first');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      selectedImages.forEach((file) => {
        formData.append('images', file);
      });

      const response = await fetch('http://localhost:5000/api/extract-menu', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Failed to extract menu');
      }

      const result = await response.json();
      setMenuData(result.data || []);

      if (result.message) {
        setError(result.message); // Show demo message as info
      }
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddRow = () => {
    setMenuData([
      ...menuData,
      { category: '', item_name: '', description: '', price: '' }
    ]);
  };

  const handleDeleteRow = (index) => {
    setMenuData(menuData.filter((_, i) => i !== index));
  };

  const handleCellChange = (index, field, value) => {
    const newData = [...menuData];
    newData[index][field] = value;
    setMenuData(newData);
  };

  const handleExportCSV = () => {
    if (menuData.length === 0) {
      setError('No menu data to export');
      return;
    }

    const headers = ['Category', 'Item Name', 'Description', 'Price'];
    const csvContent = [
      headers.join(','),
      ...menuData.map(item =>
        [
          `"${item.category || ''}"`,
          `"${item.item_name || ''}"`,
          `"${item.description || ''}"`,
          `"${item.price || ''}"`
        ].join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'menu.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    if (menuData.length === 0) {
      setError('No menu data to export');
      return;
    }

    const jsonContent = JSON.stringify(menuData, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'menu.json';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleExportExcel = () => {
    if (menuData.length === 0) {
      setError('No menu data to export');
      return;
    }

    // Map data to worksheet rows
    const rows = menuData.map(item => ({
      Category: item.category || '',
      'Item Name': item.item_name || '',
      Description: item.description || '',
      Price: item.price != null ? Number(item.price) : ''
    }));

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Menu Data');
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });

    const blob = new Blob([wbout], { type: 'application/octet-stream' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'menu.xlsx';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>AI Menu Extractor</h1>
        <p className="subtitle">Upload a restaurant menu image and convert it into structured data.</p>
      </header>

      <div className="main-content">
        {/* Upload Section */}
        <div className="upload-section">
          <div className="upload-area">
            <label htmlFor="image-input" className="file-input-label">
              <input
                id="image-input"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                className="file-input"
              />
              <span className="upload-text">
                {selectedImages.length > 0 ? `✓ ${selectedImages.length} image(s) selected` : '+ Select Image(s)'}
              </span>
            </label>
          </div>

          <button 
            className="btn btn-primary"
            onClick={handleExtractMenu}
            disabled={!selectedImages.length === 0 || loading}
          >
            {loading ? 'Extracting...' : 'Extract Menu'}
          </button>
        </div>

        {/* Image Preview */}
        {imagePreviews.length > 0 && (
          <div className="preview-section">
            <h2>Image Preview ({imagePreviews.length})</h2>
            <div className="preview-gallery">
              {imagePreviews.map((src, idx) => (
                <div className="thumbnail" key={idx}>
                  <img src={src} alt={`Preview ${idx + 1}`} className="preview-thumb" />
                  <button className="btn btn-delete thumb-remove" onClick={() => removeImageAt(idx)}>Remove</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className={`message ${error.includes('Demo') ? 'message-info' : 'message-error'}`}>
            {error}
          </div>
        )}

        {/* Menu Table */}
        {menuData.length > 0 && (
          <div className="table-section">
            <div className="table-header">
              <h2>Extracted Menu</h2>
              <div className="table-actions">
                <button className="btn btn-secondary" onClick={handleAddRow}>
                  + Add Row
                </button>
                <button className="btn btn-success" onClick={handleExportCSV}>
                  Export CSV
                </button>
                <button className="btn btn-success" onClick={handleExportJSON}>
                  Export JSON
                </button>
                <button className="btn btn-success" onClick={handleExportExcel}>
                  Export Excel
                </button>
              </div>
            </div>

            <div className="table-wrapper">
              <table className="menu-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Item Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {menuData.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="text"
                          value={item.category}
                          onChange={(e) => handleCellChange(index, 'category', e.target.value)}
                          className="table-input"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={item.item_name}
                          onChange={(e) => handleCellChange(index, 'item_name', e.target.value)}
                          className="table-input"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => handleCellChange(index, 'description', e.target.value)}
                          className="table-input"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={item.price}
                          onChange={(e) => handleCellChange(index, 'price', e.target.value)}
                          className="table-input"
                        />
                      </td>
                      <td>
                        <button
                          className="btn btn-delete"
                          onClick={() => handleDeleteRow(index)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
