import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import './styles.css';

const storageKey = 'job-session';

function loadSession() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return null;
    const session = JSON.parse(stored);
    if (!session?.token || !session?.user) throw new Error('Invalid saved session');
    return session;
  } catch {
    localStorage.removeItem(storageKey);
    return null;
  }
}

function App() {
  const [session, setSession] = useState(loadSession);
  const handleAuth = (newSession) => { localStorage.setItem(storageKey, JSON.stringify(newSession)); setSession(newSession); };
  const handleLogout = () => { localStorage.removeItem(storageKey); setSession(null); };
  return session ? <Dashboard session={session} onLogout={handleLogout} /> : <Auth onAuth={handleAuth} />;
}

createRoot(document.getElementById('root')).render(<App />);
