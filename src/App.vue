<template>
  <div class="app">
    <!-- 1. 简易写法 但是有警告 -->
    <!-- <keep-alive includes="home">
      <router-view/>
    </keep-alive> -->
    
    <!-- 2.官方推荐 -->
    <RouterView v-slot="props">
      <keep-alive includes="home">
        <component :is="props.Component"></component>
      </keep-alive>
    </RouterView>

    <tabBar v-if="!route.meta.hideTabBar"/>
    <!-- <tabBar/> -->
    <loading />

  </div>
</template>



<script setup>
import tabBar from './components/tabbar/tabBar.vue';
import { useRoute } from 'vue-router'
import loading from './components/loading/loading.vue';
const route = useRoute()

</script>

<style lang="less" scoped>



</style>
