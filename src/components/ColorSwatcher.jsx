import { useState } from 'react';

const COLORS = [
  { name: 'Red', hex: '#EF4444', class: 'bg-red-500' },
  { name: 'Blue', hex: '#3B82F6', class: 'bg-blue-500' },
  { name: 'Green', hex: '#10B981', class: 'bg-green-500' },
  { name: 'Yellow', hex: '#F59E0B', class: 'bg-yellow-500' },
  { name: 'Purple', hex: '#8B5CF6', class: 'bg-purple-500' },
  { name: 'Pink', hex: '#EC4899', class: 'bg-pink-500' },
  { name: 'Dark Slate', hex: '#1E293B', class: 'bg-slate-800' },
];

export default function ColorSwatcher() {
  const [selectedColor, setSelectedColor] = useState(COLORS[1]); // Blue by default

  const handleChange = (e) => {
    const color = COLORS.find(c => c.name === e.target.value);
    if (color) setSelectedColor(color);
  };

  return (
    <div className="card-content">
      <div className="swatcher-control">
        <label htmlFor="color-select" className="input-label">
          Select a color:
        </label>
        <select
          id="color-select"
          className="select-input"
          value={selectedColor.name}
          onChange={handleChange}
        >
          {COLORS.map(color => (
            <option key={color.name} value={color.name}>
              {color.name}
            </option>
          ))}
        </select>
      </div>

      <div className="swatch-container">
        <div
          className="swatch-preview"
          style={{ backgroundColor: selectedColor.hex }}
        >
          <span className="swatch-text" style={{ color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>
            {selectedColor.name}
          </span>
        </div>
      </div>

      <div className="swatch-details">
        <span>Color Name: <strong>{selectedColor.name}</strong></span>
        <span>HEX Value: <code className="hex-code">{selectedColor.hex}</code></span>
      </div>
    </div>
  );
}
