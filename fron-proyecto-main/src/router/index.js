// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store'

// Vistas principales
const LoginView    = () => import('@/views/LoginView.vue')
const AdminView    = () => import('@/views/AdminView.vue')
const AlumnoView   = () => import('@/views/AlumnoView.vue')
const ProfesorView = () => import('@/views/ProfesorView.vue')

// Hijos de /admin
const ExamenInsPorMateriaView = () => import('@/views/examen/InsPorMateriaView.vue')

// ABM hijos de /admin
const AbmProfesoresView  = () => import('@/views/abm/ProfesoresView.vue')
const AbmAlumnosView     = () => import('@/views/abm/AlumnosView.vue')
const AbmCarrerasView    = () => import('@/views/abm/CarrerasView.vue')
const AbmLocalidadesView = () => import('@/views/abm/LocalidadesView.vue')
const AbmMateriasView    = () => import('@/views/abm/MateriasView.vue')
const AbmExamenesView    = () => import('@/views/abm/ExamenesView.vue')

// Home por rol
function homeByRole(role) {
  if (role === 'admin')    return { name: 'admin' }
  if (role === 'profesor') return { name: 'profesor' }
  if (role === 'alumno')   return { name: 'alumno' }
  return { name: 'login' }
}

// Vista por defecto dentro de /admin
const AdminHome = { template: '<h1 class="welcome" style="text-align:center;margin:10px 0 24px;letter-spacing:.03em;font-weight:800;font-size:32px;color:#0e2440;">BIENVENIDO ADMINISTRADOR.</h1>' }

const routes = [
  { path: '/login', name: 'login', component: LoginView, meta: { public: true } },

  {
    path: '/admin',
    name: 'admin',
    component: AdminView,
    meta: { requiresAuth: true, roles: ['admin'] },
    children: [
      { path: '', name: 'admin-home', component: AdminHome, meta: { requiresAuth: true, roles: ['admin'] } },

      // Gestión Examen
      { path: 'examen/ins-por-mat', name: 'examen-ins-por-mat', component: ExamenInsPorMateriaView, meta: { requiresAuth: true, roles: ['admin'] } },

      // ABM
      { path: 'abm/profesores',  name: 'abm-profesores',  component: AbmProfesoresView,  meta: { requiresAuth: true, roles: ['admin'] } },
      { path: 'abm/alumnos',     name: 'abm-alumnos',     component: AbmAlumnosView,     meta: { requiresAuth: true, roles: ['admin'] } },
      { path: 'abm/carreras',    name: 'abm-carreras',    component: AbmCarrerasView,    meta: { requiresAuth: true, roles: ['admin'] } },
      { path: 'abm/localidades', name: 'abm-localidades', component: AbmLocalidadesView, meta: { requiresAuth: true, roles: ['admin'] } },
      { path: 'abm/materias',    name: 'abm-materias',    component: AbmMateriasView,    meta: { requiresAuth: true, roles: ['admin'] } },
      { path: 'abm/examenes',    name: 'abm-examenes',    component: AbmExamenesView,    meta: { requiresAuth: true, roles: ['admin'] } },
    ]
  },

  { path: '/profesor', name: 'profesor', component: ProfesorView, meta: { requiresAuth: true, roles: ['profesor'] } },
  { path: '/alumno',   name: 'alumno',   component: AlumnoView,   meta: { requiresAuth: true, roles: ['alumno'] } },

  // raíz -> manda al home por rol si está logueado
  {
    path: '/',
    name: 'root',
    redirect: () => {
      const isAuth = store.getters.isAuthenticated
      const role   = store.getters.role
      return isAuth ? homeByRole(role) : { name: 'login' }
    }
  },

  // catch-all
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Guard global
router.beforeEach(async (to, from, next) => {
  if (!store.getters.user) {
    try { await store.dispatch('fetchUser') } catch {}
  }
  const isAuth = store.getters.isAuthenticated
  const role   = store.getters.role

  if (to.meta.public) {
    if (to.name === 'login' && isAuth) return next(homeByRole(role))
    return next()
  }

  if (to.meta.requiresAuth && !isAuth) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  if (to.meta.roles && Array.isArray(to.meta.roles)) {
    if (!role || !to.meta.roles.includes(role)) {
      return next(homeByRole(role))
    }
  }

  next()
})

export default router
