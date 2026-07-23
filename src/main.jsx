import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// HashRouter: URL 用 /#/chat 形式,GitHub Pages 静态托管下深链接不会 404
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './App.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);
