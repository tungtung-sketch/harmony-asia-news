import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.tsx'
import './index.css'

// After a deploy, files from the previous build are deleted. A tab opened
// before the deploy then fails to load a page's file (vite:preloadError) and
// would stay blank. Reload once to pick up the new build; the timestamp guard
// stops a reload loop if the file is genuinely broken.
const RELOAD_KEY = 'walens-chunk-reload-at';
window.addEventListener('vite:preloadError', (event) => {
  let last = 0;
  try { last = Number(sessionStorage.getItem(RELOAD_KEY)) || 0; } catch { /* storage unavailable */ }
  if (Date.now() - last < 30_000) return; // already reloaded recently: let the error surface
  event.preventDefault();
  try { sessionStorage.setItem(RELOAD_KEY, String(Date.now())); } catch { /* storage unavailable */ }
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
