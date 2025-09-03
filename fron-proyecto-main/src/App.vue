<!-- App.vue -->
<!-- src/App.vue -->
<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default { name: 'App' }
</script>
<style>
/* Fondo global: tapa los bordes blancos del navegador */
html, body, #app {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  background: linear-gradient(135deg, #0a2a43, #1e3c56);
  background-attachment: fixed;
}
</style>
