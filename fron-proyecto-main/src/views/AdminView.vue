<template>
    <div class="layout" :class="{ 'sidebar-open': isDrawerOpen }">
      <!-- SIDEBAR -->
      <aside class="sidebar" :class="{ open: isDrawerOpen }" aria-label="Navegación lateral">
        <div class="brand">
          <!-- Botón hamburguesa con icono -->
          <button
            class="hamb"
            @click="toggleSidebar"
            title="Menú"
            aria-label="Abrir/cerrar menú lateral"
          >
            <IconMenu class="hamb-icon" />
          </button>
  
          <!-- Logo -->
          <RouterLink to="/" class="brand-link" aria-label="Ir al inicio" @click="closeDrawerIfMobile">
            <img class="brand-logo" :src="logo" alt="logo" />
          </RouterLink>
  
        
        </div>
  
        <!-- MENÚ PRINCIPAL (solo 3 grupos) -->
        <nav class="menu">
          <!-- ABM -->
          <div class="group">
            <button class="group-btn" @click="toggle('abm')" :aria-expanded="open.abm">
              <div class="left">
                <IconFolder class="i" />
                <span>Archivos Basicos</span>
              </div>
              <IconChevron :class="{ open: open.abm }" />
            </button>
            <div v-show="open.abm" class="sub">
           <!-- Gestión Examen -->
<RouterLink to="/admin/examen/ins-por-mat" class="subitem" @click="closeDrawerIfMobile">- Inscripcion Materia</RouterLink>

<!-- ABM -->
<RouterLink to="/admin/abm/profesores"  class="subitem" @click="closeDrawerIfMobile">- Profesores</RouterLink>
<RouterLink to="/admin/abm/alumnos"     class="subitem" @click="closeDrawerIfMobile">- Alumnos</RouterLink>
<RouterLink to="/admin/abm/carreras"    class="subitem" @click="closeDrawerIfMobile">- Carreras</RouterLink>
<RouterLink to="/admin/abm/localidades" class="subitem" @click="closeDrawerIfMobile">- Localidades</RouterLink>
<RouterLink to="/admin/abm/materias"    class="subitem" @click="closeDrawerIfMobile">- Materias</RouterLink>
<RouterLink to="/admin/abm/examenes"    class="subitem" @click="closeDrawerIfMobile">- Exámenes</RouterLink>

            </div>
          </div>
  
          <!-- Gestión Terciario -->
          <div class="group">
            <button class="group-btn" @click="toggle('terciario')" :aria-expanded="open.terciario">
              <div class="left">
                <IconLayers class="i" />
                <span>Gestión Terciario</span>
              </div>
              <IconChevron :class="{ open: open.terciario }" />
            </button>
            <div v-show="open.terciario" class="sub">
              <RouterLink to="/terciario/insc-alum" class="subitem" @click="closeDrawerIfMobile">- Inscripcion Alumno Carrera</RouterLink>
              <RouterLink to="/terciario/estado-reg" class="subitem" @click="closeDrawerIfMobile">- Estado Regularidad.</RouterLink>
              <RouterLink to="/terciario/cursado" class="subitem" @click="closeDrawerIfMobile">- Cursado</RouterLink>
              <RouterLink to="/terciario/materias-cursadas" class="subitem" @click="closeDrawerIfMobile">- Materias Cursadas</RouterLink>
              <RouterLink to="/terciario/materias-aprobadas" class="subitem" @click="closeDrawerIfMobile">- Materias Aprobadas</RouterLink>
              <RouterLink to="/terciario/materias-y-alumnos" class="subitem" @click="closeDrawerIfMobile">- Materias y Alumnos</RouterLink>
              <RouterLink to="/terciario/parciales" class="subitem" @click="closeDrawerIfMobile">- Parciales</RouterLink>
              <RouterLink to="/terciario/correlatividad" class="subitem" @click="closeDrawerIfMobile">- Correlatividad</RouterLink>

            </div>
          </div>
  
          <!-- Gestión Examen -->
          <div class="group">
            <button class="group-btn" @click="toggle('examen')" :aria-expanded="open.examen">
              <div class="left">
                <IconClipboard class="i" />
                <span>Gestión Examen</span>
              </div>
              <IconChevron :class="{ open: open.examen }" />
            </button>
            <div v-show="open.examen" class="sub">
              <RouterLink to="/examen/turnos" class="subitem" @click="closeDrawerIfMobile">- Turnos</RouterLink>
              <RouterLink to="/examen/examenes" class="subitem" @click="closeDrawerIfMobile">- Exámenes</RouterLink>
              <RouterLink to="/examen/ins-por-mat" class="subitem" @click="closeDrawerIfMobile">- Inscriptos por materias</RouterLink>
              <RouterLink to="/examen/insc-alum" class="subitem" @click="closeDrawerIfMobile">- Inscribir Alumno</RouterLink>
              <RouterLink to="/examen/insc-elim" class="subitem" @click="closeDrawerIfMobile">- Eliminar Alumno</RouterLink>
              <RouterLink to="/examen/cargar-not-exam-ant" class="subitem" @click="closeDrawerIfMobile">- Cargar Notas Examenes Anteriores</RouterLink>
            </div>
          </div>
        </nav>
      </aside>
  
      <!-- Backdrop para mobile -->
      <div class="backdrop" v-if="isDrawerOpen" @click="isDrawerOpen=false" aria-hidden="true"></div>
  
      <!-- CONTENT -->
      <div class="content">
        <header class="topbar">
          <div class="left">
            <!-- Hamburguesa en la topbar para mobile -->
            <button class="hamb top-hamb mobile-only" @click="toggleSidebar" aria-label="Abrir/cerrar menú lateral">
              <IconMenu class="hamb-icon" />
            </button>
            <div class="title">INTRANET - ESCOM44</div>
          </div>
  
          <div class="user">
            <div class="avatar">{{ iniciales }}</div>
            <span class="name">{{ nombreCorto }}</span>
            <button class="logout" @click="salir">Salir</button>
          </div>
        </header>
  
        <main class="main">
  <router-view />
</main>
      </div>
    </div>
  </template>
  
  <script setup>
  import { reactive, computed, ref, onMounted, onBeforeUnmount } from 'vue'
  import { RouterLink, useRouter } from 'vue-router'
  import store from '../store'
  import logo from '@/assets/logo.png' // <-- debe existir en src/assets/logo.png
  
  const router = useRouter()
  const user = computed(() => store.getters.user || {})
  const nombreCorto = computed(() => {
    const n = user.value?.name || user.value?.email || 'Usuario'
    const p = n.trim().split(' ')
    return p.length > 1 ? `${p[0]} ${p[1][0]}.` : n
  })
  const nombreTitulo = computed(() => (nombreCorto.value || 'USUARIO').toUpperCase())
  const iniciales = computed(() => {
    const n = user.value?.name || user.value?.email || 'U'
    const p = n.trim().split(' ')
    const a = (p[0]?.[0] || '').toUpperCase()
    const b = (p[1]?.[0] || '').toUpperCase()
    return (a + b) || a || 'U'
  })
  
  const open = reactive({ abm: false, terciario: false, examen: false })
  const isDrawerOpen = ref(false)
  const MOBILE_BREAKPOINT = 980
  
  function toggle(k) { open[k] = !open[k] }
  function toggleSidebar() { isDrawerOpen.value = !isDrawerOpen.value }
  function closeDrawerIfMobile() {
    if (window.innerWidth < MOBILE_BREAKPOINT) isDrawerOpen.value = false
  }
  
  function handleResize() {
    if (window.innerWidth >= MOBILE_BREAKPOINT) {
      isDrawerOpen.value = false
    }
  }
  onMounted(() => window.addEventListener('resize', handleResize))
  onBeforeUnmount(() => window.removeEventListener('resize', handleResize))
  
  async function salir() {
    await store.dispatch('logout')
    router.push('/login')
  }
  
  /* ICONOS (SVG inline, no dependen de librerías) */
  const IconMenu = { template:'<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>' }
  const IconFolder = { template:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M10 4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>' }
  const IconLayers = { template:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2l10 6-10 6L2 8zm0 8l10 6-10 6-10-6z"/></svg>' }
  const IconClipboard = { template:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M9 2h6v2h3a1 1 0 0 1 1 1v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1h3zM8 7h8v2H8zm0 4h8v2H8z"/></svg>' }
  const IconChevron = { template:'<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M9 6l6 6-6 6z"/></svg>' }
  </script>
  
  <style>
  /* variables globales */
  :root{
    --azul-oscuro: #133a5a;
    --azul-oscuro-2:#0f2f49;
    --azul-medio:  #2f6a9c;
    --celeste:     #76a8d4;
    --texto:       #e6eef6;
    --bg:          #f5f8fc;
    --card:        #0f2f49;
    --muted:       #cfe4ff;
    --white:       #ffffff;
  }
  </style>
  
  <style scoped>
  /* ====== LAYOUT ====== */
  .layout{
    display:grid;
    grid-template-columns:260px 1fr;
    min-height:100vh;
    background:var(--bg);
    font-family: system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji","Noto Color Emoji", "Segoe UI Emoji";
  }
  
  /* ====== SIDEBAR ====== */
  .sidebar{
    background:linear-gradient(180deg,var(--azul-oscuro),var(--azul-oscuro-2));
    color:var(--texto);
    display:flex;
    flex-direction:column;
  }
  .brand{
    height:70px; display:flex; align-items:center; gap:12px;
    padding:0 12px; border-bottom:1px solid rgba(255,255,255,.12)
  }
  .hamb{
    background:transparent;border:0;color:var(--texto);
    width:38px;height:38px; display:grid;place-items:center;
    border-radius:8px;cursor:pointer
  }
  .hamb:hover{background:rgba(255,255,255,.12)}
  .hamb-icon{width:20px;height:20px}
  
  .brand-link{display:flex;align-items:center}
  .brand-logo{
    width:60px; height:60px;            /* logo más grande */
    object-fit:contain;
    filter:drop-shadow(0 1px 0 rgba(0,0,0,.15))
  }
  .brand-text{font-size:12px;letter-spacing:.06em;opacity:.95;margin-left:2px}
  
  .menu{padding:12px 10px 20px;display:flex;flex-direction:column;gap:6px}
  .group{margin-top:6px}
  .group-btn{
    width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;
    padding:12px;border-radius:10px;
    background:rgba(255,255,255,.05);
    color:var(--texto);border:1px solid rgba(255,255,255,.08);
    cursor:pointer; text-align:left;
  }
  .group-btn:hover{background:rgba(255,255,255,.12)}
  .group-btn .left{display:flex;align-items:center;gap:10px}
  .i{flex:0 0 18px}
  .group-btn .open{transform:rotate(90deg)}
  .sub{display:flex;flex-direction:column;padding:8px 0 8px 34px}
  .subitem{
    color:var(--muted); text-decoration:none; padding:7px 6px; border-radius:8px;
  }
  .subitem:hover{color:var(--white); background:rgba(255,255,255,.10)}
  
  /* ====== CONTENT / TOPBAR ====== */
  .content{display:flex;flex-direction:column}
  .topbar{
    height:64px;background:var(--azul-oscuro);color:#fff;
    display:flex;align-items:center;justify-content:space-between;padding:0 16px
  }
  .topbar .left{display:flex;align-items:center;gap:12px}
  .title{font-weight:600; letter-spacing:.02em}
  .user{display:flex;align-items:center;gap:10px}
  .avatar{
    width:30px;height:30px;border-radius:50%;
    background:#74b3ff;color:#0e2440;display:grid;place-items:center;font-weight:700
  }
  .name{font-size:14px}
  .logout{
    background:#334155;border:0;color:#fff;border-radius:8px;
    padding:.5rem .7rem;cursor:pointer
  }
  .logout:hover{filter:brightness(1.06)}
  
  .main{padding:28px}
  .welcome{
    text-align:center;margin:10px 0 24px;letter-spacing:.03em;
    font-weight:800; font-size:32px; color:#0e2440;
  }
  
  /* utilidades */
  .desktop-only{display:inline}
  .mobile-only{display:none}
  
  /* ====== RESPONSIVE (mobile < 980px) ====== */
  @media (max-width:980px){
    .layout{ display:block }
    .mobile-only{display:inline-grid}
    .desktop-only{display:none}
  
    .sidebar{
      position:fixed; inset:0 auto 0 0; width:260px;
      transform:translateX(-100%); transition:transform .25s ease;
      z-index:1000; box-shadow:2px 0 18px rgba(0,0,0,.25);
    }
    .sidebar.open{ transform:translateX(0) }
  
    .backdrop{
      position:fixed; inset:0; background:rgba(0,0,0,.45);
      z-index:999;
    }
  
    .topbar{ position:sticky; top:0; z-index:500 }
    .main{ padding:18px }
  }
  </style>
  