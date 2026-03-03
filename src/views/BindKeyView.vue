<template>
  <div class=" views-container"> 
    <h2>Directiva v-bind:key</h2>
    <p>
      La directiva <strong>v-bind:key</strong> se utiliza junto con <strong>v-for</strong>
      para asignar un identificador único a cada elemento de la lista. Esto ayuda a Vue
      a mantener el orden y actualizar solo lo necesario cuando la lista cambia.
    </p>
    <ul>
      <li v-for="fruta in frutas" :key="fruta.id">
        {{ fruta.nombre }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const frutas = ref([
  { id: 1, nombre: 'Manzana' },
  { id: 2, nombre: 'Banana' },
  { id: 3, nombre: 'Naranja' }
])
</script>