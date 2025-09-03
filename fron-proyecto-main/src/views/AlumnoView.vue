<template>
    <div class="page">
      <header class="topbar">
        <h1>Panel Alumno</h1>
        <button class="logout" @click="salir">Salir</button>
      </header>
  
      <main class="content">
        <p>Hola, <strong>{{ user?.name || 'Alumno' }}</strong>.</p>
        <ul>
          <li>Inscripción a materias</li>
          <li>Estado regularidad</li>
          <li>Notas parciales y finales</li>
        </ul>
      </main>
    </div>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex'
  export default {
    name: 'AlumnoView',
    computed: { ...mapGetters(['user']) },
    methods: {
      ...mapActions(['logout']),
      async salir() {
        await this.logout()
        this.$router.push({ name: 'login' })
      }
    }
  }
  </script>
  
  <style scoped>
  .page{min-height:100vh;display:flex;flex-direction:column;background:#f5f8fc}
  .topbar{height:64px;background:#133a5a;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16px}
  .logout{background:#334155;border:0;color:#fff;border-radius:8px;padding:.45rem .6rem;cursor:pointer}
  .logout:hover{filter:brightness(1.06)}
  .content{padding:24px}
  </style>
  