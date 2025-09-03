<template>
  <AbmPage title="ABM - Materias" entityName="materia" :schema="schema" idKey="id" :seed="[]" />
</template>

<script setup>
import AbmPage from '@/components/AbmPage.vue'

// Ajustamos la vista Materia a los campos del modelo Materia: id, nombre, abreviado, curso y cursado.
const schema = {
  columns: [
    { key:'id',        label:'ID',        width:'60px' },
    { key:'nombre',    label:'Nombre' },
    { key:'abreviado', label:'Abreviado', width:'120px' },
    { key:'curso',     label:'Curso',     width:'80px' },
    { key:'cursado',   label:'Cursado',   width:'110px' },
  ],
  form: [
    { key:'id',        label:'ID',        type:'text',    required:false, readonly:true, default:'' },
    { key:'nombre',    label:'Nombre',    type:'text',    required:true },
    { key:'abreviado', label:'Abreviado', type:'text',    required:true },
    { key:'curso',     label:'Curso',     type:'number',  min:1, max:6, required:true, default:1 },
    { key:'cursado',   label:'Cursado',   type:'select',  required:true, options:['Anual','1 Cuat.','2 Cuat.'], default:'Anual' },
    { key:'libre',     label:'Libre',     type:'select',  required:true, options:['S','N'], default:'N' },
    { key:'promociona', label:'Promociona', type:'select', required:true, options:['S','N'], default:'N' },
    { key:'id_carrera', label:'ID Carrera', type:'number', required:true },
    { key:'id_profesor', label:'ID Profesor', type:'number', required:false, default:'' },
    { key:'id_suplente', label:'ID Suplente', type:'number', required:false, default:'' },
  ]
}
</script>
  