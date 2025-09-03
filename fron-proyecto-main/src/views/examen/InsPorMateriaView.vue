<template>
    <div>
      <MateriasTabla :items="materias" @nuevo="openModal" />
  
      <!-- MODAL -->
      <div v-if="showModal" class="backdrop" @click.self="closeModal">
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">
          <header class="modal-header">
            <h3 id="m-title">Nueva inscripción por materia</h3>
            <button class="icon-btn" @click="closeModal" aria-label="Cerrar">×</button>
          </header>
  
          <form class="form" @submit.prevent="save">
            <div class="row">
              <label>Carrera</label>
              <input v-model.trim="form.carrera" type="text" placeholder="TSAFSI" />
              <small v-if="errors.carrera" class="err">{{ errors.carrera }}</small>
            </div>
  
            <div class="row">
              <label>Nombre de materia</label>
              <input v-model.trim="form.nombre" type="text" placeholder="BASES DE DATOS" />
              <small v-if="errors.nombre" class="err">{{ errors.nombre }}</small>
            </div>
  
            <div class="row two">
              <div>
                <label>Modalidad</label>
                <select v-model="form.modalidad">
                  <option disabled value="">Seleccionar…</option>
                  <option>Regular Presencial</option>
                  <option>Libre</option>
                  <option>Virtual</option>
                </select>
                <small v-if="errors.modalidad" class="err">{{ errors.modalidad }}</small>
              </div>
  
              <div>
                <label>Curso</label>
                <input v-model.number="form.curso" type="number" min="1" max="6" />
                <small v-if="errors.curso" class="err">{{ errors.curso }}</small>
              </div>
            </div>
  
            <div class="row two">
              <div>
                <label>Cursado</label>
                <select v-model="form.cursado">
                  <option disabled value="">Seleccionar…</option>
                  <option>Anual</option>
                  <option>1 Cuat.</option>
                  <option>2 Cuat.</option>
                </select>
                <small v-if="errors.cursado" class="err">{{ errors.cursado }}</small>
              </div>
  
              <div>
                <label>Año</label>
                <input v-model.number="form.anio" type="number" min="2000" max="2100" />
                <small v-if="errors.anio" class="err">{{ errors.anio }}</small>
              </div>
            </div>
  
            <footer class="modal-footer">
              <button type="button" class="btn ghost" @click="closeModal">Cancelar</button>
              <button type="submit" class="btn" :disabled="!isValid">Guardar</button>
            </footer>
          </form>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, computed, nextTick } from 'vue'
  import MateriasTabla from '@/components/MateriasTabla.vue'
  
  const materias = ref([
    { carrera: 'TSAFSI', nombre: 'DESARROLLO DE SISTEMAS',        modalidad: 'Regular Presencial', curso: 2, cursado: 'Anual',   anio: 2025 },
    { carrera: 'TSAFSI', nombre: 'ESTADÍSTICA',                    modalidad: 'Regular Presencial', curso: 2, cursado: 'Anual',   anio: 2023 },
    { carrera: 'TSAFSI', nombre: 'BASES DE DATOS',                 modalidad: 'Regular Presencial', curso: 3, cursado: 'Anual',   anio: 2025 },
  ])
  
  const showModal = ref(false)
  const form = reactive({ carrera:'', nombre:'', modalidad:'', curso:1, cursado:'', anio:new Date().getFullYear() })
  const errors = reactive({})
  
  function resetForm(){
    form.carrera='TSAFSI'
    form.nombre=''
    form.modalidad='Regular Presencial'
    form.curso=1
    form.cursado='Anual'
    form.anio=new Date().getFullYear()
    Object.keys(errors).forEach(k=>delete errors[k])
  }
  const isValid = computed(() =>
    form.carrera && form.nombre && form.modalidad && form.cursado &&
    form.curso>=1 && (form.anio>=2000 && form.anio<=2100)
  )
  
  function openModal(){
    resetForm()
    showModal.value=true
    nextTick(()=>{ const el=document.querySelector('.modal input, .modal select'); el&&el.focus() })
  }
  function closeModal(){ showModal.value=false }
  function validate(){
    Object.keys(errors).forEach(k=>delete errors[k])
    if(!form.carrera) errors.carrera='Requerido'
    if(!form.nombre) errors.nombre='Requerido'
    if(!form.modalidad) errors.modalidad='Requerido'
    if(!form.cursado) errors.cursado='Requerido'
    if(!form.curso || form.curso<1) errors.curso='Valor inválido'
    if(!form.anio || form.anio<2000 || form.anio>2100) errors.anio='Año inválido'
    return Object.keys(errors).length===0
  }
  function save(){
    if(!validate()) return
    materias.value.push({
      carrera:form.carrera.trim(),
      nombre:form.nombre.trim().toUpperCase(),
      modalidad:form.modalidad,
      curso:Number(form.curso),
      cursado:form.cursado,
      anio:Number(form.anio),
    })
    closeModal()
  }
  </script>
  
  <style scoped>
  .backdrop{ position:fixed; inset:0; background:rgba(0,0,0,.55); display:grid; place-items:center; z-index:2000 }
  .modal{ width:min(720px, calc(100vw - 24px)); background:#f5f8fc; color:#0e2440; border-radius:12px; border:1px solid rgba(0,0,0,.08); box-shadow:0 20px 60px rgba(0,0,0,.35); overflow:hidden }
  .modal-header{ display:flex; align-items:center; justify-content:space-between; padding:14px 16px; background:#133a5a; color:#fff }
  .icon-btn{ background:transparent; border:0; color:#fff; font-size:22px; line-height:1; cursor:pointer; padding:2px 6px }
  .form{ padding:16px; display:grid; gap:12px }
  .row{ display:grid; gap:6px }
  .row.two{ grid-template-columns:1fr 1fr; gap:12px }
  label{ font-size:13px; color:#2a4762 }
  input, select{ width:100%; background:#fff; border:1px solid rgba(0,0,0,.15); border-radius:8px; padding:.6rem .7rem; font:inherit }
  input:focus, select:focus{ outline:2px solid #76a8d4; border-color:#76a8d4 }
  .err{ color:#b3261e; font-size:12px }
  .modal-footer{ display:flex; justify-content:flex-end; gap:10px; margin-top:4px }
  .btn{ background:#2e4254; color:#fff; border:0; border-radius:8px; padding:.6rem 1rem; font-weight:600; letter-spacing:.02em; cursor:pointer }
  .btn[disabled]{ opacity:.6; cursor:not-allowed }
  .btn.ghost{ background:transparent; color:#2e4254; border:1px solid #2e4254 }
  @media (max-width:720px){ .row.two{ grid-template-columns:1fr } }
  </style>
  