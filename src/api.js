// Detectamos si estamos en navegador y bajo HTTPS
const isBrowser = typeof window !== 'undefined';
const isHttps = isBrowser && window.location.protocol === 'https:';

// Base por defecto: Mock API en localhost
const defaultBase = 'http://localhost:8010/usuarios/api';

// Si existe VITE_API_URL (ej: en producción), se usa esa
const API_BASE = import.meta.env.VITE_API_URL || defaultBase;

// ------------------ Manejo de Tokens ------------------
export function getToken() {
  return localStorage.getItem('access_token') || '';
}

export function setTokens({ access, refresh }) {
  if (access) localStorage.setItem('access_token', access);
  if (refresh) localStorage.setItem('refresh_token', refresh);
}

export function clearTokens() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
}

// ------------------ Fetch con auth ------------------
export async function authFetch(url, options = {}) {
  const token = getToken();
  const headers = {
    ...(options.headers || {}),
    ...(token ? { 'Authorization': 'Bearer ' + token } : {}),
  };

  const res = await fetch(API_BASE + url, { ...options, headers });
  return res;
}

// ------------------ Endpoints ------------------
export const endpoints = {
  login: '/login/',
  perfil: '/perfil/',
  editarPerfil: '/usuario/perfil/',
  foto: '/perfil/foto/',
};

