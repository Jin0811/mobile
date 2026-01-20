<template>
  <div class="no-rem-tabbar"></div>
</template>

<script setup>
defineOptions({ name: "Tabbar" });
</script>

<style lang="scss" scoped>
@include norem(tabbar) {
  width: 100%;
  height: 50px;
  background-color: #782c2c;
}
</style>
