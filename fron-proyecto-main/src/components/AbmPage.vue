<template>
    <section class="box">
      <header class="head">
        <h2 class="title">{{ title }}</h2>
        <div class="tools">
          <input v-model.trim="q" class="search" type="search" placeholder="Buscar…" />
          <button class="btn" @click="openNew">Nuevo</button>
          <button class="btn" :disabled="selectedIds.size!==1" @click="openEdit">Editar</button>
          <button class="btn danger" :disabled="!selectedIds.size" @click="removeSelected">Eliminar</button>
          <button class="btn ghost" :disabled="!items.length" @click="exportCsv">Exportar</button>
        </div>
      </header>
  
      <!-- Tabla -->
      <div class="table-wrap" v-if="items.length">
        <table class="table">
          <thead>
            <tr>
              <th style="width:40px;">
                <input type="checkbox" :checked="allChecked" @change="toggleAll($event.target.checked)" />
              </th>
              <th v-for="c in schema.columns" :key="c.key" :style="{width:c.width||undefined}">
                {{ c.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in filtered" :key="row[idKey]" @dblclick="editRow(row)">
              <td>
                <input type="checkbox"
                       :checked="selectedIds.has(row[idKey])"
                       @change="toggleOne(row[idKey], $event.target.checked)" />
              </td>
              <td v-for="c in schema.columns" :key="c.key">
                <span v-if="c.render" v-html="c.render(row[c.key], row)"></span>
                <span v-else>{{ row[c.key] }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="empty">No hay registros.</p>
  
      <!-- Modal -->
      <div v-if="showModal" class="backdrop" @click.self="close">
        <div class="modal">
          <header class="modal-header">
            <h3>{{ isEdit ? 'Editar' : 'Nuevo' }} {{ entityName }}</h3>
            <button class="icon-btn" @click="close">×</button>
          </header>
  
          <form class="form" @submit.prevent="save">
            <div class="grid" :class="{two: twoCols}">
              <div v-for="f in schema.form" :key="f.key" class="row">
                <label :for="f.key">{{ f.label }}</label>
  
                <input v-if="!f.type || f.type==='text' || f.type==='email' || f.type==='date' || f.type==='number'"
                       :id="f.key" :type="f.type||'text'"
                       v-model="draft[f.key]" :min="f.min" :max="f.max" :step="f.step"
                       :placeholder="f.placeholder||''" />
  
                <select v-else-if="f.type==='select'" :id="f.key" v-model="draft[f.key]">
                  <option disabled value="">Seleccionar…</option>
                  <option v-for="opt in f.options||[]" :key="opt" :value="opt">{{ opt }}</option>
                </select>
  
                <small v-if="errs[f.key]" class="err">{{ errs[f.key] }}</small>
              </div>
            </div>
  
            <footer class="modal-footer">
              <button type="button" class="btn ghost" @click="close">Cancelar</button>
              <button type="submit" class="btn" :disabled="!formOk">Guardar</button>
            </footer>
          </form>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { reactive, ref, computed, onMounted } from 'vue'
  import axios from 'axios'
  import store from '@/store'

  // Prefijo de la API para acceder a las rutas del backend.  Si cambias la
  // versión del API o el prefijo en Laravel, ajusta aquí.
  const API_PREFIX = '/api/v2'
  
  const props = defineProps({
    title: { type: String, required: true },
    entityName: { type: String, default: 'registro' },
    idKey: { type: String, default: 'id' },
    schema: { type: Object, required: true },
    seed: { type: Array, default: () => [] },
    twoCols: { type: Boolean, default: true },
    idGenerator: { type: Function, default: () => Math.random().toString(36).slice(2, 9) }
  })
  
  // Los datos que se muestran en la tabla.  Si se utiliza el backend, este
  // array se rellenará al montar el componente mediante loadItems().
  const items = ref(props.seed.map(r => ({ ...r })))
  const q = ref('')
  const selectedIds = reactive(new Set())
  
  const filtered = computed(() => {
    if (!q.value) return items.value
    const needle = q.value.toLowerCase()
    return items.value.filter(r =>
      Object.values(r).some(v => String(v ?? '').toLowerCase().includes(needle))
    )
  })
  
  const allChecked = computed(() =>
    filtered.value.length && filtered.value.every(r => selectedIds.has(r[props.idKey]))
  )
  
  function toggleAll(checked) {
    selectedIds.clear()
    if (checked) filtered.value.forEach(r => selectedIds.add(r[props.idKey]))
  }
  function toggleOne(id, checked) {
    checked ? selectedIds.add(id) : selectedIds.delete(id)
  }
  
  /* Modal + Form */
  const showModal = ref(false)
  const isEdit = ref(false)
  const draft = reactive({})
  const errs = reactive({})
  
  function openNew() {
    isEdit.value = false
    Object.assign(draft, {})
    props.schema.form.forEach(f => draft[f.key] = f.default ?? '')
    showModal.value = true
  }
  function editRow(row) {
    isEdit.value = true
    Object.assign(draft, JSON.parse(JSON.stringify(row)))
    showModal.value = true
  }
  function openEdit() {
    const id = [...selectedIds][0]
    const row = items.value.find(r => r[props.idKey] === id)
    if (row) editRow(row)
  }
  function close() {
    showModal.value = false
    Object.keys(errs).forEach(k => delete errs[k])
  }
  
  const formOk = computed(() => {
    // validación rápida (solo required)
    return props.schema.form.every(f => !f.required || !!String(draft[f.key] ?? '').trim())
  })
  
  async function save() {
    // validación completa
    Object.keys(errs).forEach(k => delete errs[k])
    props.schema.form.forEach(f => {
      if (f.required && !String(draft[f.key] ?? '').trim()) errs[f.key] = 'Requerido'
    })
    if (Object.keys(errs).length) return

    // Si el backend está habilitado, persiste en el servidor
    if (store.state.useBackend) {
      try {
        // Carrera
        if (props.entityName === 'carrera') {
          if (isEdit.value) {
            await axios.put(`${API_PREFIX}/carrera/${draft[props.idKey]}`, {
              nombre: draft.nombre,
              abreviado: draft.abreviado,
              cant_anios: draft.cant_anios,
              activa: draft.activa ?? 'S',
            })
          } else {
            await axios.post(`${API_PREFIX}/carrera`, {
              nombre: draft.nombre,
              abreviado: draft.abreviado,
              cant_anios: draft.cant_anios,
              activa: draft.activa ?? 'S',
            })
          }
          await loadItems()
          close()
          return
        }
        // Profesor (usuario con rol D)
        if (props.entityName === 'profesor') {
          if (isEdit.value) {
            await axios.put(`${API_PREFIX}/usuario/${draft[props.idKey]}`, {
              name: draft.name,
              email: draft.email,
              password: draft.password,
              dni: draft.dni,
              domicilio: draft.domicilio,
              id_localidad: draft.id_localidad,
              telefono: draft.telefono,
              activo: draft.activo,
            })
          } else {
            const res = await axios.post(`${API_PREFIX}/usuario`, {
              name: draft.name,
              email: draft.email,
              password: draft.password,
              dni: draft.dni,
              domicilio: draft.domicilio,
              id_localidad: draft.id_localidad,
              telefono: draft.telefono,
              activo: draft.activo,
            })
            // Asignar rol docente
            const newId = res.data?.user?.id || res.data?.message?.id
            if (newId) {
              await axios.post(`${API_PREFIX}/usuario/${newId}/rol/D`)
            }
          }
          await loadItems()
          close()
          return
        }
        // Localidad
        if (props.entityName === 'localidad') {
          if (isEdit.value) {
            await axios.put(`${API_PREFIX}/localidad/${draft[props.idKey]}`, {
              nombre: draft.nombre,
              id_provincia: draft.id_provincia,
            })
          } else {
            await axios.post(`${API_PREFIX}/localidad`, {
              nombre: draft.nombre,
              id_provincia: draft.id_provincia,
            })
          }
          await loadItems()
          close()
          return
        }
        // Materia
        if (props.entityName === 'materia') {
          if (isEdit.value) {
            await axios.put(`${API_PREFIX}/materia/${draft[props.idKey]}`, {
              nombre: draft.nombre,
              abreviado: draft.abreviado,
              curso: draft.curso,
              cursado: draft.cursado,
              libre: draft.libre,
              promociona: draft.promociona,
              id_carrera: draft.id_carrera,
              id_profesor: draft.id_profesor || null,
              id_suplente: draft.id_suplente || null,
            })
          } else {
            await axios.post(`${API_PREFIX}/materia`, {
              nombre: draft.nombre,
              abreviado: draft.abreviado,
              curso: draft.curso,
              cursado: draft.cursado,
              libre: draft.libre,
              promociona: draft.promociona,
              id_carrera: draft.id_carrera,
              id_profesor: draft.id_profesor || null,
              id_suplente: draft.id_suplente || null,
            })
          }
          await loadItems()
          close()
          return
        }
      } catch (e) {
        // Muestra el error en consola; no cierra el modal para permitir corrección
        console.error(e)
        return
      }
    }
    // Modo local: actúa sobre la lista local
    if (isEdit.value) {
      const idx = items.value.findIndex(r => r[props.idKey] === draft[props.idKey])
      if (idx !== -1) items.value[idx] = { ...draft }
    } else {
      const id = draft[props.idKey] || props.idGenerator()
      items.value.push({ ...draft, [props.idKey]: id })
    }
    close()
  }
  
  async function removeSelected() {
    if (!selectedIds.size) return
    if (!confirm('¿Eliminar los registros seleccionados?')) return
    if (store.state.useBackend) {
      // Intenta eliminar en el backend
      try {
        for (const id of selectedIds) {
          if (props.entityName === 'carrera') {
            await axios.delete(`${API_PREFIX}/carrera/${id}`)
          } else if (props.entityName === 'profesor') {
            await axios.delete(`${API_PREFIX}/usuario/${id}`)
          } else if (props.entityName === 'localidad') {
            await axios.delete(`${API_PREFIX}/localidad/${id}`)
          } else if (props.entityName === 'materia') {
            await axios.delete(`${API_PREFIX}/materia/${id}`)
          }
        }
        await loadItems()
      } catch (e) {
        console.error(e)
      } finally {
        selectedIds.clear()
      }
    } else {
      items.value = items.value.filter(r => !selectedIds.has(r[props.idKey]))
      selectedIds.clear()
    }
  }
  
  function exportCsv() {
    const cols = props.schema.columns.map(c => c.key)
    const head = props.schema.columns.map(c => `"${c.label}"`).join(',')
    const rows = filtered.value.map(r =>
      cols.map(k => `"${String(r[k] ?? '').replaceAll('"','""')}"`).join(',')
    )
    const csv = [head, ...rows].join('\r\n')
    const a = document.createElement('a')
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
    a.download = `${props.title.replace(/\s+/g,'_').toLowerCase()}.csv`
    a.click()
  }

  // Carga los registros desde el backend según la entidad
  async function loadItems() {
    if (!store.state.useBackend) return
    try {
      if (props.entityName === 'carrera') {
        const resp = await axios.get(`${API_PREFIX}/carrera`)
        const list = resp.data?.message?.data || resp.data?.message || []
        items.value = list.map(c => ({
          id: c.id,
          nombre: c.nombre,
          abreviado: c.abreviado,
          cant_anios: c.cant_anios,
          activa: c.activa,
        }))
      } else if (props.entityName === 'profesor') {
        const resp = await axios.get(`${API_PREFIX}/usuario/rol/D`)
        const list = resp.data?.message || []
        items.value = list.map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          dni: u.dni,
          domicilio: u.domicilio,
          id_localidad: u.id_localidad,
          telefono: u.telefono,
          activo: u.activo,
        }))
      } else if (props.entityName === 'localidad') {
        const resp = await axios.get(`${API_PREFIX}/localidad`)
        const list = resp.data?.message?.data || resp.data?.message || []
        items.value = list.map(l => ({
          id: l.id,
          nombre: l.nombre,
          id_provincia: l.id_provincia,
        }))
      } else if (props.entityName === 'materia') {
        const resp = await axios.get(`${API_PREFIX}/materia`)
        const list = resp.data?.message?.data || resp.data?.message || []
        items.value = list.map(m => ({
          id: m.id,
          nombre: m.nombre,
          abreviado: m.abreviado,
          curso: m.curso,
          cursado: m.cursado,
          libre: m.libre,
          promociona: m.promociona,
          id_carrera: m.id_carrera,
          id_profesor: m.id_profesor,
          id_suplente: m.id_suplente,
        }))
      }
    } catch (e) {
      console.error(e)
    }
  }

  // Al montar el componente, carga datos del backend si corresponde
  onMounted(async () => {
    if (store.state.useBackend) {
      await loadItems()
    }
  })
  </script>
  
  <style scoped>
  .box{ background:#e9f0f6; border-radius:10px; padding:16px; border:1px solid rgba(0,0,0,.08) }
  .head{ display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap }
  .title{ margin:0; color:#21384c; letter-spacing:.02em }
  .tools{ display:flex; gap:8px; align-items:center; flex-wrap:wrap }
  .search{ background:#fff; border:1px solid rgba(0,0,0,.15); border-radius:8px; padding:.55rem .7rem; min-width:220px }
  
  .btn{ background:#2e4254; color:#fff; border:0; border-radius:8px; padding:.55rem .9rem; font-weight:600; cursor:pointer }
  .btn:hover{ filter:brightness(1.06) }
  .btn.ghost{ background:transparent; color:#2e4254; border:1px solid #2e4254 }
  .btn.danger{ background:#b3261e }
  
  .table-wrap{ overflow-x:auto; margin-top:10px; border-radius:8px }
  .table{ width:100%; border-collapse:collapse; background:#f4f8fc; border:1px solid rgba(0,0,0,.08) }
  thead th{ text-align:left; padding:10px 12px; background:#e3edf6; color:#2a4762; font-weight:700; border-bottom:1px solid rgba(0,0,0,.08) }
  tbody td{ padding:8px 12px; border-bottom:1px solid rgba(0,0,0,.06); color:#0f2332 }
  tbody tr:hover{ background:#eef5fb }
  .empty{ text-align:center; color:#6c8295; margin:12px 0 }
  
  .backdrop{ position:fixed; inset:0; background:rgba(0,0,0,.55); display:grid; place-items:center; z-index:2000 }
  .modal{ width:min(720px, calc(100vw - 24px)); background:#f5f8fc; border-radius:12px; border:1px solid rgba(0,0,0,.08); box-shadow:0 20px 60px rgba(0,0,0,.35); overflow:hidden }
  .modal-header{ display:flex; align-items:center; justify-content:space-between; padding:14px 16px; background:#133a5a; color:#fff }
  .icon-btn{ background:transparent; border:0; color:#fff; font-size:22px; cursor:pointer }
  
  .form{ padding:16px; display:grid; gap:12px }
  .grid.two{ grid-template-columns:1fr 1fr; gap:12px }
  .row{ display:grid; gap:6px }
  label{ font-size:13px; color:#2a4762 }
  input,select{ width:100%; background:#fff; border:1px solid rgba(0,0,0,.15); border-radius:8px; padding:.55rem .6rem; font:inherit }
  input:focus,select:focus{ outline:2px solid #76a8d4; border-color:#76a8d4 }
  .err{ color:#b3261e; font-size:12px }
  .modal-footer{ display:flex; justify-content:flex-end; gap:10px; margin-top:4px }
  @media (max-width:760px){ .grid.two{ grid-template-columns:1fr } }
  </style>
  