<template>
  <AbmPage
    title="ABM - Profesores"
    entityName="profesor"
    :schema="schema"
    idKey="id"
    :seed="[]"
  />
</template>

<script setup>
import AbmPage from '@/components/AbmPage.vue'

// Para trabajar con el backend actual, usamos los campos reales del modelo User.
// Se muestran el ID, nombre completo, email, DNI y teléfono.  El campo
// contraseña se incluye en el formulario para la creación/modificación.
const schema = {
  columns: [
    { key:'id',    label:'ID',    width:'80px' },
    { key:'name',  label:'Nombre' },
    { key:'email', label:'Email', width:'220px' },
    { key:'dni',   label:'DNI',   width:'120px' },
    { key:'telefono', label:'Teléfono', width:'140px' },
  ],
  form: [
    { key:'id',         label:'ID',          type:'text',    required:false, readonly:true, default:'' },
    { key:'name',       label:'Nombre completo', type:'text',    required:true },
    { key:'email',      label:'Email',       type:'email',  required:true },
    { key:'password',   label:'Contraseña',  type:'password', required:true },
    { key:'dni',        label:'DNI',         type:'text',    required:true },
    { key:'domicilio',  label:'Domicilio',   type:'text',    required:true },
    { key:'id_localidad', label:'ID Localidad', type:'number', required:true },
    { key:'telefono',   label:'Teléfono',    type:'text',    required:true },
    { key:'activo',     label:'Activo',      type:'select',  required:true, options:['S','N'], default:'S' },
  ]
}
</script>
  