<template>
 <div class="city-page top-page">
  <!-- 1.头部搜索区域 -->
  <div class="top">
    <van-search
    v-model="searchValue"
    placeholder="城市/区域/位置"
    shape="round"
    show-action="true"
    @cancel="cancelClick"
  />
  <!-- 2.tab切换 -->
   <van-tabs  v-model:active="tabActive" color="#ff9854">
    <template v-for="(value, key, index) in allCities" :key="key">
      <van-tab :title="value.title" :name="key"></van-tab>
    </template>
   </van-tabs>
  </div>
  <div class="content">
    <!-- <template v-for="item in allCities[tabActive]?.cities">  -->
    <!-- <city-group :group-data="currentGroup" /> -->
    <template v-for="(value, key, index) in allCities" :key="index">
      <city-group v-show="tabActive ===key" :group-data="value" />
    </template>    

  </div>

 </div>


</template>

<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import useCityStore from '@/stores/modules/city';
import { storeToRefs } from 'pinia';
// import { getCityAll } from '@/services/modules/city';
import cityGroup from './components/city-group.vue';

const router = useRouter()
// 搜索框功能部分
const searchValue = ref('') 
const cancelClick = () => {
  router.back()
}

// tab切换
const tabActive = ref()

/**
 * 这个位置发送网络请求有两个缺点：
 * 1.如果网络请求太多，那么页面组件中包含大量的对于网络请求和数据的处理逻辑
 * 2.如果页面封装了很多的子组件，子组件需要通过这些数据，我们必须一步一步将数据传递过去(props)
 */
// 网络请求：请求城市的数据
// const allCity = ref()
// getCityAll().then(res => {
//   // console.log(res);
//   allCity.value = res.data
// })

// 从Store中拿数据
const cityStore = useCityStore() 
cityStore.fetchAllCitesData()
const { allCities } = storeToRefs(cityStore)


// 获取选中标签后的数据 方法1
// 1.获取正确的key：将tabs中绑定的tabActive正确绑定
// 2.根据key 从 allCities获取数据，默认直接获取的数据不是响应式的，所以必须包裹computed
const currentGroup = computed(() => allCities.value[tabActive.value])




</script>


<style lang="less" scoped>
.city-page{
  // 1.top 固定定位  
  // .top{
  //   position: fixed;
  //   top: 0;
  //   left: 0;
  //   right: 0;
  // }
  // .content{
  //   margin-top: 98px;
  // }
  .top{
    position: relative;
    z-index: 9;
  }
  // 2.局部滚动
  .content{
    height: calc(100vh - 98px);
    overflow-y: auto;
    
  }
}

</style>