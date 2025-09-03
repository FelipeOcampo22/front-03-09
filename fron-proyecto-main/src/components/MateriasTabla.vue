<template>
    <section class="box">
      <h2 class="box-title">MATERIAS INSCRIPTAS A CURSAR O PENDIENTES DE APROBAR</h2>
  
      <div class="actions">
        <button class="btn" @click="$emit('nuevo')">Nuevo</button>
      </div>
  
      <div class="table-wrap" v-if="items?.length">
        <table class="table">
          <thead>
            <tr>
              <th style="width: 120px;">Carrera</th>
              <th>Nombre</th>
              <th style="width: 180px;">Modalidad</th>
              <th style="width: 80px;">Curso</th>
              <th style="width: 110px;">Cursado</th>
              <th style="width: 80px;">Año</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(it, idx) in items" :key="idx">
              <td class="muted">{{ it.carrera }}</td>
              <td class="name"><span class="index">{{ idx + 1 }}</span> <span>{{ it.nombre }}</span></td>
              <td>{{ it.modalidad }}</td>
              <td class="center">{{ it.curso }}</td>
              <td class="center">{{ it.cursado }}</td>
              <td class="center">{{ it.anio }}</td>
            </tr>
          </tbody>
        </table>
      </div>
  
      <p v-else class="empty">No hay materias cargadas.</p>
  
      <!-- versión móvil -->
      <div class="cards">
        <article v-for="(it, idx) in items" :key="'c' + idx" class="card">
          <header><span class="index">{{ idx + 1 }}</span><strong>{{ it.nombre }}</strong></header>
          <ul>
            <li><label>Carrera</label><span>{{ it.carrera }}</span></li>
            <li><label>Modalidad</label><span>{{ it.modalidad }}</span></li>
            <li><label>Curso</label><span>{{ it.curso }}</span></li>
            <li><label>Cursado</label><span>{{ it.cursado }}</span></li>
            <li><label>Año</label><span>{{ it.anio }}</span></li>
          </ul>
        </article>
      </div>
    </section>
  </template>
  
  <script setup>
  defineProps({
    items: {
      type: Array,
      default: () => ([
        { carrera: 'TSAFSI', nombre: 'DESARROLLO DE SISTEMAS',        modalidad: 'Regular Presencial', curso: 2, cursado: 'Anual',   anio: 2025 },
        { carrera: 'TSAFSI', nombre: 'ESTADÍSTICA',                    modalidad: 'Regular Presencial', curso: 2, cursado: 'Anual',   anio: 2023 },
        { carrera: 'TSAFSI', nombre: 'BASES DE DATOS',                 modalidad: 'Regular Presencial', curso: 3, cursado: 'Anual',   anio: 2025 },
        { carrera: 'TSAFSI', nombre: 'DERECHO Y LEGISLACIÓN LABORAL',  modalidad: 'Regular Presencial', curso: 3, cursado: '2 Cuat.', anio: 2025 },
        { carrera: 'TSAFSI', nombre: 'DESARROLLO DE SISTEMAS WEB',     modalidad: 'Regular Presencial', curso: 3, cursado: 'Anual',   anio: 2025 },
        { carrera: 'TSAFSI', nombre: 'ÉTICA Y RESPONSABILIDAD SOCIAL', modalidad: 'Regular Presencial', curso: 3, cursado: '1 Cuat.', anio: 2025 },
        { carrera: 'TSAFSI', nombre: 'PRÁCTICA PROFESIONALIZANTE II',  modalidad: 'Regular Presencial', curso: 3, cursado: 'Anual',   anio: 2025 },
      ])
    }
  })
  </script>
  
  <style scoped>
  .box{ background:#e9f0f6; border-radius:8px; padding:18px; border:1px solid rgba(0,0,0,.06) }
  .box-title{ text-align:center; font-weight:700; letter-spacing:.04em; color:#21384c; margin:4px 0 16px; position:relative }
  .box-title::after{ content:""; display:block; width:60%; height:1px; margin:8px auto 0; background:rgba(0,0,0,.25) }
  .actions{ display:grid; place-items:center; margin:12px 0 8px }
  .btn{ background:#2e4254; color:#fff; padding:.6rem 1.2rem; border:0; border-radius:6px; font-weight:600; letter-spacing:.04em; cursor:pointer; box-shadow:0 6px 16px rgba(0,0,0,.12) }
  .btn:hover{ filter:brightness(1.06) }
  .table-wrap{ overflow-x:auto; border-radius:8px }
  .table{ width:100%; border-collapse:collapse; background:#f4f8fc; border:1px solid rgba(0,0,0,.08) }
  thead th{ text-align:left; padding:10px 12px; font-weight:700; color:#2a4762; background:#e3edf6; border-bottom:1px solid rgba(0,0,0,.08) }
  tbody td{ padding:8px 12px; color:#1c2c3b; border-bottom:1px solid rgba(0,0,0,.06) }
  tbody tr:hover{ background:#eef5fb }
  .muted{ color:#6c8295; white-space:nowrap }
  .name{ display:flex; align-items:center; gap:10px }
  .index{ color:#3a5c7a; font-weight:600; min-width:20px; text-align:right }
  .center{ text-align:center }
  .empty{ text-align:center; color:#6c8295; margin:16px 0 4px }
  .cards{ display:none }
  .card{ background:#f4f8fc; border:1px solid rgba(0,0,0,.08); border-radius:8px; padding:12px; margin-bottom:10px }
  .card header{ display:flex; align-items:center; gap:8px; margin-bottom:8px }
  .card .index{ font-weight:700; color:#3a5c7a }
  .card ul{ list-style:none; margin:0; padding:0; display:grid; gap:6px }
  .card li{ display:flex; justify-content:space-between; gap:10px }
  .card label{ color:#6c8295 }
  @media (max-width:760px){ .table-wrap{ display:none } .cards{ display:block } }
  </style>
  