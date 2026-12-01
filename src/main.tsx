import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const stored = (() => {
  try {
    return localStorage.getItem('emi-calculator-theme');
  } catch {
    return null;
  }
})();
if (stored === 'light' || stored === 'dark') {
  document.documentElement.dataset.theme = stored;
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.dataset.theme = 'dark';
} else {
  document.documentElement.dataset.theme = 'light';
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
