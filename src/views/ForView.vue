<template>
  <div class="views-container">
    <h2>Directiva v-for</h2>
    <p>
      La directiva <strong>v-for</strong> se utiliza para renderizar listas de elementos
      a partir de un arreglo o colección.
    </p>
    <ul>
      <li v-for="(fruta, index) in frutas" :key="index">
        {{ fruta }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const frutas = ref(['Manzana', 'Banana', 'Naranja'])
</script>