<template>
  <AbmPage title="ABM - Localidades" entityName="localidad" :schema="schema" idKey="id" :seed="[]" />
</template>

<script setup>
import AbmPage from '@/components/AbmPage.vue'

// Adaptamos Localidad a los campos reales del modelo Localidad: id, nombre e id_provincia.
const schema = {
  columns: [
    { key:'id', label:'ID', width:'60px' },
    { key:'nombre', label:'Nombre' },
    { key:'id_provincia', label:'ID Provincia', width:'120px' },
  ],
  form: [
    { key:'id', label:'ID', type:'text', required:false, readonly:true, default:'' },
    { key:'nombre', label:'Nombre', type:'text', required:true },
    { key:'id_provincia', label:'ID Provincia', type:'number', required:true },
  ]
}
</script>
  