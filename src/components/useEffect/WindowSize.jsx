import { useState, useEffect } from 'react';

export default function WindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    // Clean up event listener
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Determine current screen classification (Mobile, Tablet, Desktop)
  const getDeviceType = (width) => {
    if (width < 768) return { label: 'Mobile Device', icon: '📱' };
    if (width < 1024) return { label: 'Tablet Screen', icon: '📟' };
    return { label: 'Desktop Monitor', icon: '🖥️' };
  };

  const device = getDeviceType(windowSize.width);

  return (
    <div className="card-content">
      <div className="size-display-container">
        <div className="device-icon-display">{device.icon}</div>
        <div className="device-label-text">{device.label}</div>
        
        <div className="dimensions-grid">
          <div className="dimension-card">
            <span className="dimension-label">Width</span>
            <span className="dimension-value">{windowSize.width}px</span>
          </div>
          <div className="dimension-card">
            <span className="dimension-label">Height</span>
            <span className="dimension-value">{windowSize.height}px</span>
          </div>
        </div>
      </div>
      
      <p className="hint-text">
        Resize the browser window to see these coordinates change dynamically.
      </p>
    </div>
  );
}
