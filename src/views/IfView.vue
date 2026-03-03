<template>
  <div class="views-container">
    <h2>Directiva v-if</h2>
    <p>
      La directiva <strong>v-if</strong> se utiliza para mostrar u ocultar elementos
      en el DOM dependiendo de una condición booleana.
    </p>
    <button @click="mostrar = !mostrar">
      OPRIMEME
    </button>
    <p v-if="mostrar">Este mensaje aparece solo si la condición es verdadera.</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const mostrar = ref(true)
</script>