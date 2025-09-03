<template>
    <AbmPage title="ABM - Exámenes" entityName="examen" :schema="schema" idKey="id" :seed="seed" />
  </template>
  
  <script setup>
  import AbmPage from '@/components/AbmPage.vue'
  const schema = {
    columns: [
      { key:'materia', label:'Materia' },
      { key:'turno',   label:'Turno', width:'110px' },
      { key:'fecha',   label:'Fecha', width:'130px' },
    ],
    form: [
      { key:'id',     label:'ID', type:'text' },
      { key:'materia',label:'Materia', type:'text', required:true },
      { key:'turno',  label:'Turno',   type:'select', required:true, options:['Febrero','Julio','Diciembre'] },
      { key:'fecha',  label:'Fecha',   type:'date', required:true },
    ]
  }
  const seed = [
    { id:'e1', materia:'Bases de Datos', turno:'Julio', fecha:'2025-07-12' },
  ]
  </script>
  