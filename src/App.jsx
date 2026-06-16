import { useState } from 'react';

// Context Providers
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';

// Exercise 12 Components (useState)
import Counter from './components/Counter';
import ControlledInput from './components/ControlledInput';
import ToggleVisibility from './components/ToggleVisibility';
import TodoList from './components/TodoList';
import ColorSwatcher from './components/ColorSwatcher';
import SearchFilter from './components/SearchFilter';
import DragDropList from './components/DragDropList';

// Exercise 13 Components (useEffect)
import DataFetching from './components/useEffect/DataFetching';
import CountdownTimer from './components/useEffect/CountdownTimer';
import WindowSize from './components/useEffect/WindowSize';
import FormValidation from './components/useEffect/FormValidation';

// Exercise 14 Components (useContext)
import ThemeToggleCard from './components/useContext/ThemeToggleCard';
import CartApp from './components/useContext/CartApp';

// Exercise 15 Components (useReducer)
import ReducerCounter from './components/useReducer/ReducerCounter';
import QuizApp from './components/useReducer/QuizApp';

import './App.css';

// SVG Icons
const DashboardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="9" />
    <rect x="14" y="3" width="7" height="5" />
    <rect x="14" y="12" width="7" height="9" />
    <rect x="3" y="16" width="7" height="5" />
  </svg>
);

const CounterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const InputIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 11 12 14 22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
);

const ColorIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.35857 19.5 5.5 20 5.5 20.5C5.5 21.3284 6.17157 22 7 22H12Z" />
    <circle cx="7.5" cy="10.5" r="1.5" />
    <circle cx="11.5" cy="7.5" r="1.5" />
    <circle cx="16.5" cy="9.5" r="1.5" />
    <circle cx="15.5" cy="14.5" r="1.5" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const DragIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="5 9 2 12 5 15" />
    <polyline points="9 5 12 2 15 5" />
    <polyline points="15 19 12 22 9 19" />
    <polyline points="19 9 22 12 19 15" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <line x1="12" y1="2" x2="12" y2="22" />
  </svg>
);

const FetchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const SizeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const SettingsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const CartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const ReducerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="9" y1="20" x2="15" y2="20" />
    <line x1="12" y1="4" x2="12" y2="20" />
  </svg>
);

const QuizIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
    <circle cx="12" cy="12" r="10" />
  </svg>
);

function Dashboard() {
  const [activeTab, setActiveTab] = useState('all');
  const { currentTheme, toggleTheme } = useTheme();

  const isDarkMode = currentTheme === 'dark';

  const exerciseGroups = [
    {
      name: 'useState (Ex 12)',
      items: [
        { id: 'counter', label: '1. Counter', icon: <CounterIcon />, component: <Counter />, title: 'Simple Counter', subtitle: 'Exercise 12 - Tasks 1' },
        { id: 'controlled', label: '2. Controlled Input', icon: <InputIcon />, component: <ControlledInput />, title: 'Controlled Input Field', subtitle: 'Exercise 12 - Tasks 2' },
        { id: 'toggle', label: '3. Toggle Visibility', icon: <EyeIcon />, component: <ToggleVisibility />, title: 'Toggle Visibility Card', subtitle: 'Exercise 12 - Tasks 3' },
        { id: 'todo', label: '4. Todo List', icon: <CheckIcon />, component: <TodoList />, title: 'Todo Tasks Manager', subtitle: 'Exercise 12 - Tasks 4' },
        { id: 'color', label: '5. Color Swatcher', icon: <ColorIcon />, component: <ColorSwatcher />, title: 'Color Swatcher Box', subtitle: 'Exercise 12 - Tasks 5' },
        { id: 'search', label: '6. Search Filter', icon: <SearchIcon />, component: <SearchFilter />, title: 'Search Filter List', subtitle: 'Exercise 12 - Tasks 6' },
        { id: 'dragdrop', label: '7. Drag & Drop List', icon: <DragIcon />, component: <DragDropList />, title: 'Drag and Drop Reordering', subtitle: 'Exercise 12 - Tasks 7' },
      ]
    },
    {
      name: 'useEffect (Ex 13)',
      items: [
        { id: 'fetching', label: '8. Data Fetching', icon: <FetchIcon />, component: <DataFetching />, title: 'API Data Fetching', subtitle: 'Exercise 13 - Tasks 1' },
        { id: 'timer', label: '9. Countdown Timer', icon: <ClockIcon />, component: <CountdownTimer />, title: 'Countdown Timer', subtitle: 'Exercise 13 - Tasks 2' },
        { id: 'resize', label: '10. Window Resize', icon: <SizeIcon />, component: <WindowSize />, title: 'Window Resize Listener', subtitle: 'Exercise 13 - Tasks 3' },
        { id: 'validation', label: '11. Form Validation', icon: <ShieldIcon />, component: <FormValidation />, title: 'Form Input Validation', subtitle: 'Exercise 13 - Tasks 4' },
      ]
    },
    {
      name: 'useContext (Ex 14)',
      items: [
        { id: 'context-theme', label: '12. Theme Context', icon: <SettingsIcon />, component: <ThemeToggleCard />, title: 'Theme Context Switcher', subtitle: 'Exercise 14 - Tasks 1' },
        { id: 'cart-app', label: '13. Shopping Cart', icon: <CartIcon />, component: <CartApp />, title: 'Restaurant Dish Menu Cart', subtitle: 'Exercise 14 - Tasks 2 & 3' },
      ]
    },
    {
      name: 'useReducer (Ex 15)',
      items: [
        { id: 'reducer-counter', label: '14. Reducer Counter', icon: <ReducerIcon />, component: <ReducerCounter />, title: 'useReducer Counter', subtitle: 'Exercise 15 - Tasks 1' },
        { id: 'quiz', label: '15. Question Quiz', icon: <QuizIcon />, component: <QuizApp />, title: 'Interactive Quiz Bank', subtitle: 'Exercise 15 - Tasks 2' },
      ]
    }
  ];

  // Flatten tabs for search/lookup
  const allTabs = [
    { id: 'all', label: 'All Exercises', icon: <DashboardIcon /> },
    ...exerciseGroups.flatMap(group => group.items)
  ];

  const currentTab = allTabs.find((t) => t.id === activeTab);

  return (
    <div className={`app-container ${isDarkMode ? 'dark' : ''}`}>
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="brand-section">
          <div className="brand-logo">R</div>
          <div className="brand-title-wrapper">
            <span className="brand-name">React Hooks</span>
            <span className="brand-subtitle">Lab Exercises</span>
          </div>
        </div>

        <nav style={{ flexGrow: 1, overflowY: 'auto', paddingRight: '4px' }}>
          <ul className="nav-list">
            <li>
              <button
                className={`nav-item-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                <DashboardIcon />
                <span>All Exercises</span>
              </button>
            </li>

            {exerciseGroups.map((group) => (
              <li key={group.name} style={{ display: 'contents' }}>
                <div className="sidebar-group-label" style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  color: 'var(--sidebar-text)',
                  opacity: 0.5,
                  letterSpacing: '0.8px',
                  fontWeight: '700',
                  margin: '16px 0 8px 12px',
                }}>
                  {group.name}
                </div>
                {group.items.map((tab) => (
                  <button
                    key={tab.id}
                    className={`nav-item-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle dark/light theme"
          >
            {isDarkMode ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="main-content">
        <header className="top-bar">
          <div className="top-bar-left">
            <h1 className="top-bar-title">
              {activeTab === 'all' ? 'Exercise Dashboard' : currentTab.title}
            </h1>
            <p className="top-bar-desc">
              {activeTab === 'all' 
                ? 'An interactive layout showcasing React Hooks: useState, useEffect, useContext & useReducer.' 
                : `Interactive sandbox testing ${currentTab.subtitle}`}
            </p>
          </div>
          <div className="top-bar-right">
            <span className="fpt-badge">FPT UNIVERSITY</span>
          </div>
        </header>

        <section className="dashboard-viewport">
          {activeTab === 'all' ? (
            /* Render all components in a widget grid */
            <div className="widgets-grid">
              {allTabs
                .filter((t) => t.id !== 'all')
                .map((tab) => (
                  <article key={tab.id} className="exercise-card">
                    <div className="card-header">
                      <div className="card-icon">{tab.icon}</div>
                      <div className="card-title-container">
                        <span className="card-subtitle">{tab.subtitle}</span>
                        <h2 className="card-title">{tab.title}</h2>
                      </div>
                    </div>
                    <div className="card-body">
                      {tab.component}
                    </div>
                  </article>
                ))}
            </div>
          ) : (
            /* Render a single focused component */
            <div className="single-focused-view">
              <button
                className="btn btn-secondary"
                onClick={() => setActiveTab('all')}
                style={{ marginBottom: '24px' }}
              >
                ← Back to Dashboard
              </button>
              <article className="exercise-card">
                <div className="card-header">
                  <div className="card-icon">{currentTab.icon}</div>
                  <div className="card-title-container">
                    <span className="card-subtitle">{currentTab.subtitle}</span>
                    <h2 className="card-title">{currentTab.title}</h2>
                  </div>
                </div>
                <div className="card-body">
                  {currentTab.component}
                </div>
              </article>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

// Bind Context Providers
export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Dashboard />
      </CartProvider>
    </ThemeProvider>
  );
}
