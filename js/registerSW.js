// Register the service worker (needed to install the app and use it offline).
// Skipped when the file is opened straight from disk (file://), where it can't run.
function registerSW(){
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(err => console.warn('Service worker not registered:', err));
  });
}
