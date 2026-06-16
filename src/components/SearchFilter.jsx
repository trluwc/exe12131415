import { useState } from 'react';

const ITEMS = [
  { id: 1, name: 'Apple', category: 'Fruits', emoji: '🍎' },
  { id: 2, name: 'Banana', category: 'Fruits', emoji: '🍌' },
  { id: 3, name: 'Cherry', category: 'Fruits', emoji: '🍒' },
  { id: 4, name: 'Date', category: 'Fruits', emoji: '📅' },
  { id: 5, name: 'Elderberry', category: 'Fruits', emoji: '🫐' },
  { id: 6, name: 'Fig', category: 'Fruits', emoji: '🪶' },
  { id: 7, name: 'Grape', category: 'Fruits', emoji: '🍇' },
  { id: 8, name: 'Orange', category: 'Fruits', emoji: '🍊' },
  { id: 9, name: 'Strawberry', category: 'Fruits', emoji: '🍓' },
  { id: 10, name: 'Watermelon', category: 'Fruits', emoji: '🍉' }
];

export default function SearchFilter() {
  const [query, setQuery] = useState('');

  const escapeRegExp = (string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  const highlightText = (text, highlight) => {
    if (!highlight.trim()) return text;
    const cleanHighlight = escapeRegExp(highlight);
    const regex = new RegExp(`(${cleanHighlight})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) => 
      regex.test(part) ? <mark key={i} className="search-highlight">{part}</mark> : part
    );
  };

  const filteredItems = ITEMS.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="card-content">
      <div className="input-group">
        <label htmlFor="search-input-field" className="input-label">
          Search items:
        </label>
        <div className="input-wrapper">
          <input
            id="search-input-field"
            type="text"
            className="text-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a fruit name..."
          />
          {query && (
            <button className="clear-btn" onClick={() => setQuery('')}>
              &times;
            </button>
          )}
        </div>
      </div>

      <div className="search-results-info">
        Found {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
      </div>

      <ul className="search-list">
        {filteredItems.map(item => (
          <li key={item.id} className="search-item">
            <span className="item-emoji">{item.emoji}</span>
            <div className="item-details">
              <span className="item-name">{highlightText(item.name, query)}</span>
              <span className="item-category">{highlightText(item.category, query)}</span>
            </div>
          </li>
        ))}
        {filteredItems.length === 0 && (
          <li className="search-empty">🔍 No matching fruits found.</li>
        )}
      </ul>
    </div>
  );
}
