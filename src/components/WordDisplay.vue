<script>
export default {
  props: {
    solution: {
      type: Array,
    },
  },
};
</script>

<template>
  <div class="word">
    <span v-for="(letter, index) in solution" :key="index" class="letter">
      {{ letter }}
    </span>
  </div>
</template>
<style scoped>
.word {
  display: flex;
  justify-content: center;
  margin: 20px 0;
}

.letter {
  margin: 0 6px;
  font-size: 36px; /* 👈 aquí haces los _ y letras grandes */
  font-weight: bold;
}
</style>
