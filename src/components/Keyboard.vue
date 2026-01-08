<template>
  <div class="keyboard">
    <button
      v-for="letter in alphabet"
      :key="letter"
      class="key"
      :disabled="disabledLetters.includes(letter)"
      @click="$emit('guess', letter)"
    >
      {{ letter }}
    </button>
  </div>
</template>

<script>
export default {
  name: "Keyboard",
  props: { disabledLetters: Array },
  data() {
    return {
      alphabet: "abcdefghijklmnopqrstuvwxyz".split(""),
    };
  },
};
</script>

<style scoped>
.keyboard {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
  margin-top: 20px;
}

.key {
  font-size: 20px;
  padding: 14px 0;
  background: #334155;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.key:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}
</style>
