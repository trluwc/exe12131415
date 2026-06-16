import { useState } from 'react';

export default function DragDropList() {
  const [items, setItems] = useState([
    { id: '1', text: 'Item 1 - Standard counter component' },
    { id: '2', text: 'Item 2 - Controlled text field viewer' },
    { id: '3', text: 'Item 3 - Visibility toggle control' },
    { id: '4', text: 'Item 4 - Todo tasks manager tool' },
    { id: '5', text: 'Item 5 - Colors background switcher' },
    { id: '6', text: 'Item 6 - Dynamic list filter searcher' },
  ]);

  const [dragItemIndex, setDragItemIndex] = useState(null);
  const [dragOverItemIndex, setDragOverItemIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDragItemIndex(index);
    // Standard effect for dragging
    e.dataTransfer.effectAllowed = 'move';
    // For Firefox compatibility
    e.dataTransfer.setData('text/plain', index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (dragOverItemIndex !== index) {
      setDragOverItemIndex(index);
    }
  };

  const handleDragEnd = () => {
    if (dragItemIndex !== null && dragOverItemIndex !== null && dragItemIndex !== dragOverItemIndex) {
      const updatedItems = [...items];
      // Remove the dragged item from its original position
      const [draggedItem] = updatedItems.splice(dragItemIndex, 1);
      // Insert the dragged item at the target position
      updatedItems.splice(dragOverItemIndex, 0, draggedItem);
      setItems(updatedItems);
    }
    // Reset drag states
    setDragItemIndex(null);
    setDragOverItemIndex(null);
  };

  return (
    <div className="card-content">
      <p className="instruction-text">
        Drag the items below by clicking and holding, then drop them to change their order.
      </p>

      <ul className="drag-list">
        {items.map((item, index) => {
          const isDragging = index === dragItemIndex;
          const isDragOver = index === dragOverItemIndex && dragItemIndex !== null;

          return (
            <li
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`drag-item ${isDragging ? 'dragging' : ''} ${isDragOver ? 'drag-over' : ''}`}
            >
              <div className="drag-handle" aria-label="Drag handle">
                ☰
              </div>
              <span className="drag-item-text">{item.text}</span>
            </li>
          );
        })}
      </ul>
      
      <div className="drag-footer">
        Current order: {items.map(item => item.id).join(' → ')}
      </div>
    </div>
  );
}
