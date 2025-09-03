<template>
  <AbmPage title="ABM - Carreras" entityName="carrera" :schema="schema" idKey="id" :seed="[]" />
</template>

<script setup>
import AbmPage from '@/components/AbmPage.vue'

// Adaptamos la estructura de la carrera a los campos que existen en la base.
// Mostramos ID, nombre, abreviado y cantidad de años.  El campo 'activa' se
// incluye en el formulario para poder activar/desactivar la carrera.
const schema = {
  columns: [
    { key:'id',        label:'ID',        width:'60px' },
    { key:'nombre',    label:'Nombre' },
    { key:'abreviado', label:'Abreviado', width:'120px' },
    { key:'cant_anios', label:'Años',      width:'80px' },
    { key:'activa',    label:'Activa',    width:'80px' },
  ],
  form: [
    { key:'id',         label:'ID',        type:'text',    required:false, readonly:true, default:'' },
    { key:'nombre',     label:'Nombre',    type:'text',    required:true },
    { key:'abreviado',  label:'Abreviado', type:'text',    required:true },
    { key:'cant_anios', label:'Cantidad de años', type:'number', required:true },
    { key:'activa',     label:'Activa',    type:'select', options:['S','N'], required:true, default:'S' },
  ]
}
</script>
  