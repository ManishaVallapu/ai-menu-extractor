import { useState } from 'react';
import './App.css';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [menuData, setMenuData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target.result);
      };
      reader.readAsDataURL(file);
      
      setError('');
    }
  };

  const handleExtractMenu = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', selectedImage);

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
                onChange={handleImageSelect}
                className="file-input"
              />
              <span className="upload-text">
                {selectedImage ? '✓ Image Selected' : '+ Select Image'}
              </span>
            </label>
          </div>

          <button 
            className="btn btn-primary"
            onClick={handleExtractMenu}
            disabled={!selectedImage || loading}
          >
            {loading ? 'Extracting...' : 'Extract Menu'}
          </button>
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="preview-section">
            <h2>Image Preview</h2>
            <img src={imagePreview} alt="Selected menu" className="preview-image" />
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
