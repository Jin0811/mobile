<template>
  <div class="root-container">
    <Main />
  </div>
</template>

<script setup>
import Main from "@/pages/main/index.vue";
defineOptions({ name: "App" });
</script>

<style lang="scss">
.root-container {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
