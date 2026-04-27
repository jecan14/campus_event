import { createContext, useContext, useReducer, useState, useEffect, useCallback } from 'react';

// ── Auth Context ──────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('campus_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username, password) => {
    if (username && password) {
      const u = { username, role: 'admin', avatar: username[0].toUpperCase() };
      setUser(u);
      localStorage.setItem('campus_user', JSON.stringify(u));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campus_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

// ── Events Context ────────────────────────────────────────────────────────────
const EventsContext = createContext(null);

const CATEGORIES = ['Workshop', 'Seminar', 'Social', 'Sports', 'Academic', 'Cultural', 'Tech'];

function randomCategory(id) {
  return CATEGORIES[id % CATEGORIES.length];
}

function eventsReducer(state, action) {
  switch (action.type) {
    case 'SET_EVENTS':
      return { ...state, events: action.payload, lastUpdated: new Date() };
    case 'ADD_EVENT': {
      const newEvent = {
        ...action.payload,
        id: Date.now(),
        status: 'active',
        category: action.payload.category || 'Workshop',
        attendees: 0,
      };
      return { ...state, events: [newEvent, ...state.events] };
    }
    case 'DELETE_EVENT':
      return { ...state, events: state.events.filter(e => e.id !== action.payload) };
    case 'TOGGLE_STATUS':
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.payload
            ? { ...e, status: e.status === 'active' ? 'inactive' : 'active' }
            : e
        ),
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_LAST_UPDATED':
      return { ...state, lastUpdated: new Date() };
    default:
      return state;
  }
}

export function EventsProvider({ children }) {
  const [state, dispatch] = useReducer(eventsReducer, {
    events: [],
    loading: false,
    error: null,
    lastUpdated: null,
  });

  const fetchEvents = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=20');
      if (!res.ok) throw new Error('Failed to fetch events');
      const data = await res.json();
      const enriched = data.map(post => ({
        ...post,
        status: post.id % 3 === 0 ? 'inactive' : 'active',
        category: randomCategory(post.id),
        attendees: Math.floor(Math.random() * 200) + 10,
        date: new Date(Date.now() + (post.id * 86400000 * (post.id % 5 - 2))).toLocaleDateString('en-US', {
          month: 'short', day: 'numeric', year: 'numeric'
        }),
      }));
      dispatch({ type: 'SET_EVENTS', payload: enriched });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  useEffect(() => {
    fetchEvents();
    // Auto-refresh every 60 seconds
    const interval = setInterval(() => {
      fetchEvents();
    }, 60000);
    return () => clearInterval(interval);
  }, [fetchEvents]);

  return (
    <EventsContext.Provider value={{ ...state, dispatch, fetchEvents }}>
      {children}
    </EventsContext.Provider>
  );
}

export const useEvents = () => useContext(EventsContext);

// ── Theme Context ─────────────────────────────────────────────────────────────
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('campus_theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('campus_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

// ── Toast Context ─────────────────────────────────────────────────────────────
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, exit: true } : t));
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 300);
    }, duration);
  }, []);

  const icons = { success: '✓', error: '✕', info: 'ℹ' };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}${t.exit ? ' exit' : ''}`}>
            <span style={{ fontSize: 16 }}>{icons[t.type]}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

