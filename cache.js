const CACHE_TTL = 10 * 60 * 1000;
function getCached(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  const { data, ts } = JSON.parse(raw);
  return Date.now() - ts < CACHE_TTL ? data : null;
}
function setCached(key, data) {
  localStorage.setItem(key, JSON.stringify({ data, ts: Date.now() }));
}
