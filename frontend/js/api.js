// ── API Configuration ───────────────────────────────────────────────────────
// Change this to your Render backend URL when deployed
// e.g. const API_BASE = 'https://perai-village-api.onrender.com/api';
const API_BASE = 'http://192.168.1.100:3000/api';

// ── API Helper ──────────────────────────────────────────────────────────────
async function apiFetch(path, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.error('API error:', err.message);
    throw err;
  }
}

// ── Toast Notification ──────────────────────────────────────────────────────
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── Active nav link ─────────────────────────────────────────────────────────
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === 'index.html' && href === '../index.html')) {
      a.classList.add('active');
    }
  });
}

// ── Format date ─────────────────────────────────────────────────────────────
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDay(dateStr)   { return new Date(dateStr).getDate(); }
function formatMonth(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', { month: 'short' });
}

// ── Tag label map ───────────────────────────────────────────────────────────
const TAG_LABELS = {
  general: 'General', event: 'Event', health: 'Health',
  market: 'Market',   meeting: 'Meeting'
};

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();

  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.textContent = open ? '✕' : '☰';
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.textContent = '☰';
      });
    });
  }
});
