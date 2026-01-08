<template>
  <span v-for="n in lives" :key="n">❤️</span>
</template>

<script>
export default {
  name: "Heart",
  props: { lives: { type: Number } },
};
</script>
