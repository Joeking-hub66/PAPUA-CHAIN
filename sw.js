self.options = {
  "domain": "5gvci.com",
  "zoneId": 12561612
};
self.lary = "";

try {
  importScripts('https://5gvci.com/act/files/service-worker.min.js?r=sw');
} catch (err) {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
}
