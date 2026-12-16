import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js').catch((error: unknown) => {
        console.error('Service worker registration failed:', error);
      });
    });
  }

  window.addEventListener('unhandledrejection', (event) => {
    event.preventDefault();
    if (import.meta.env.DEV) {
      console.warn('Handled async rejection:', event.reason);
    }
  });

  window.addEventListener('error', (event) => {
    if (import.meta.env.DEV && event.error) {
      console.warn('Captured window error:', event.error);
    }
  });
}

createRoot(document.getElementById('root')!).render(<App />);
