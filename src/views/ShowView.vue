<template>
  <div class="views-container">
    <h2>Directiva v-show</h2>
    <p>
      La directiva <strong>v-show</strong> también se utiliza para mostrar u ocultar elementos,
      pero en lugar de eliminarlos del DOM, simplemente cambia su estilo con <code>display: none</code>.
    </p>
    <button @click="visible = !visible">
      OPRIMEME
    </button>
    <p v-show="visible">Este mensaje sigue en el DOM, pero se oculta visualmente.</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const visible = ref(true)
</script>