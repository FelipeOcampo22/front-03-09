<template>
    <AbmPage title="ABM - Alumnos" entityName="alumno" :schema="schema" idKey="id" :seed="seed" />
  </template>
  
  <script setup>
  import AbmPage from '@/components/AbmPage.vue'
  const schema = {
    columns: [
      { key:'dni', label:'Dni', width:'220px' },
      { key:'nombre',   label:'Nombre y Apellido', width:'220px'},
      { key:'telefono',   label:'Telefono' },
      { key:'email',    label:'Email', width:'220px' },
      { key:'carrera',  label:'Carrera' },
      { key:'estado',   label:'Estado' },
      { key:'anioing',   label:'Ingreso' },
      { key:'anioegr',   label:'Egreso' },
    ],
    form: [
      
      
      { key:'apellido', label:'Apellido y Nombres', type:'text',  required:true },
      { key:'dni',   label:'DNI',   type:'text',  required:true },
      { key:'domicilio',   label:'Domicilio',   type:'text',  required:true },
      { key:'localidad',   label:'Localidad',   type:'text',  required:true },
      { key:'telefono',   label:'Telefono',   type:'text',  required:true },
      { key:'email',    label:'Email',    type:'email', required:true },
      { key:'carrera',  label:'Carrera',  type:'select', required:true,
      
        options:['TSAFSI',] },
    ]
  }
  const seed = [
    { id:'a1', legajo:'AL-001', apellido:'Suárez', nombre:'Camila', email:'camila@escom.edu', carrera:'TSAFSI' },
  ]
  </script>
  