import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { App } from './App';
import './style.css';

// Hash-based routes work on static hosts without server rewrite rules.
createRoot(document.getElementById('root')!).render(<HashRouter><App /></HashRouter>);
