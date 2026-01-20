<template>
  <div class="home">
    <div class="block"></div>
  </div>
</template>

<script setup>
defineOptions({ name: "Home" });
</script>

<style lang="scss" scoped>
  .home {
    .block {
      width: 100px;
      height: 100px;
      background-color: red;
    }
  }
</style>