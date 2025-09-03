// src/store/index.js
import { createStore } from 'vuex';
import axios from 'axios';

// ✅ Detección robusta de variables de entorno (Vite vs Vue‑CLI)
let VITE_ENV = {};
try {
  VITE_ENV = (import.meta && import.meta.env) ? import.meta.env : {};
} catch (e) {
  VITE_ENV = {};
}
const CLI_ENV = (typeof process !== 'undefined' && process.env) ? process.env : {};

// URL completa del API. Aquí incluimos el prefijo /api/v2 para no tener que
// concatenarlo más abajo. Ajusta el host y puerto si tu Laravel corre en otro sitio.
const API_BASE =
  VITE_ENV.VITE_API_BASE_URL ||
  CLI_ENV.VUE_APP_API_BASE_URL ||
  'http://127.0.0.1:8000/api/v2';

// Cuando USE_BACKEND es true, el front usará el backend real; si lo pones en false
// seguirá usando los usuarios mock de LOCAL_USERS.
const USE_BACKEND =
  String(
    (VITE_ENV.VITE_USE_BACKEND !== undefined ? VITE_ENV.VITE_USE_BACKEND : CLI_ENV.VUE_APP_USE_BACKEND) ?? 'true'
  ).toLowerCase() === 'true';

// Configuración de Axios
// No necesitamos enviar cookies porque usamos tokens Bearer, por lo que
// desactivamos withCredentials para evitar bloqueos por CORS.
axios.defaults.withCredentials = false;
axios.defaults.baseURL = API_BASE;            // Base URL completa: http://127.0.0.1:8000/api/v2
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

// Usuarios de ejemplo para el modo local/demo
const LOCAL_USERS = [
  { email: 'admin@test.com',    password: '123456', role: 'admin',    name: 'Administrador' },
  { email: 'profesor@test.com', password: '123456', role: 'profesor', name: 'Profesor' },
  { email: 'alumno@test.com',   password: '123456', role: 'alumno',   name: 'Alumno'  },
];

// Helpers para localStorage
const saveUser = (u) => localStorage.setItem('user', JSON.stringify(u));
const readUser = ()  => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } };
const clearLS  = ()  => localStorage.removeItem('user');

export default createStore({
  state: { user: readUser(), useBackend: USE_BACKEND },
  getters: {
    isAuthenticated: s => !!s.user,
    user: s => s.user,
    role: s => s.user?.role || null,
    useBackend: s => s.useBackend,
  },
  mutations: {
    setUser(state, user) { state.user = user; user ? saveUser(user) : clearLS(); },
    clearUser(state) { state.user = null; clearLS(); },
    setUseBackend(state, v) { state.useBackend = !!v; },
  },
  actions: {
    setMode({ commit }, v) { commit('setUseBackend', !!v); },

    async login({ commit, state }, { email, password }) {
      // Modo demo: datos locales simulados
      if (!state.useBackend) {
        const u = LOCAL_USERS.find(x => x.email === email && x.password === password);
        if (!u) throw new Error('Credenciales incorrectas');
        commit('setUser', { name: u.name, email: u.email, role: u.role });
        return;
      }

      // Modo backend: autenticación contra Laravel Sanctum
      try {
        // Llamamos directamente a 'login' porque API_BASE ya contiene /api/v2
        const resp = await axios.post('login', { email, password });
        const { user, token } = resp.data || {};
        if (!user || !token) {
          throw new Error('Respuesta de login inválida');
        }
        // Establece el token como cabecera Authorization para todas las solicitudes subsecuentes.
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        // Obtiene los datos completos del usuario.
        const userDetailResp = await axios.get(`usuario/${user.id}`);
        const userData = userDetailResp.data?.message || userDetailResp.data;

        // Obtiene la lista de roles asignados al usuario.
        let role = 'alumno';
        try {
          const roleResp = await axios.get(`usuario/${user.id}/rol`);
          const roles = roleResp.data?.message || [];
          const firstRole = Array.isArray(roles) && roles.length ? roles[0].rol : null;
          switch (firstRole) {
            case 'A': role = 'admin';    break;
            case 'D': role = 'profesor'; break;
            case 'E': role = 'alumno';   break;
            case 'V': role = 'alumno';   break;
            default:  role = 'alumno';
          }
        } catch (e) {
          role = 'alumno';
        }

        commit('setUser', { ...userData, token, role });
      } catch (e) {
        // En caso de error, limpiamos el header Authorization
        delete axios.defaults.headers.common['Authorization'];
        throw e;
      }
    },

    async fetchUser({ commit, state }) {
      // Modo demo: recarga de datos locales
      if (!state.useBackend) {
        const u = readUser();
        if (u) commit('setUser', u);
        return;
      }
      // Intenta restaurar la sesión a partir del usuario almacenado en localStorage
      const saved = readUser();
      if (!saved || !saved.token || !saved.id) return;
      // Asigna el token al header Authorization
      axios.defaults.headers.common['Authorization'] = `Bearer ${saved.token}`;
      try {
        // Recupera los detalles actualizados del usuario
        const userDetailResp = await axios.get(`usuario/${saved.id}`);
        const userData = userDetailResp.data?.message || userDetailResp.data;
        // Obtiene los roles
        let role = saved.role || 'alumno';
        try {
          const roleResp = await axios.get(`usuario/${saved.id}/rol`);
          const roles = roleResp.data?.message || [];
          const firstRole = Array.isArray(roles) && roles.length ? roles[0].rol : null;
          switch (firstRole) {
            case 'A': role = 'admin';    break;
            case 'D': role = 'profesor'; break;
            case 'E': role = 'alumno';   break;
            case 'V': role = 'alumno';   break;
            default:  role = 'alumno';
          }
        } catch (e) { /* silencioso */ }
        commit('setUser', { ...userData, token: saved.token, role });
      } catch {
        // Si falla, se limpia cualquier dato de usuario
        commit('clearUser');
      }
    },

    async whoAmI({ dispatch }) { await dispatch('fetchUser'); },
    async logout({ commit, state }) {
      if (state.useBackend) {
        try {
          // Cierra la sesión en el backend
          await axios.get('logout');
        } catch (e) {
          // Ignoramos errores al cerrar sesión
        }
      }
      // Eliminamos el token de las cabeceras y limpiamos los datos del usuario
      delete axios.defaults.headers.common['Authorization'];
      commit('clearUser');
    },
  },
});
