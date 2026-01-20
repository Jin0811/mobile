<template>
  <div class="main">
    <div class="main-content">
      <Home />
    </div>
      <Tabbar />
  </div>
</template>

<script setup>
import Home from "@/pages/main/home/index.vue";
import Tabbar from "@/components/tabbar/index.vue";
defineOptions({ name: "Main" });
</script>

<style lang="scss" scoped>
.main {
  width: 100%;
  height: 100%;
  overflow: hidden;
	display: flex;
	flex-direction: column;
	.main-content{
		flex: 1;
	}
}
</style>
