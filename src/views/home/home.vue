<template>
  <div class="home" ref="homeRef">
    <homeNavBar/>

    <div class="banner">
      <img src="@/assets/img/home/banner.webp" alt="">
    </div>
    <homeSearchBox />
    <home-categories />
   
    <div class="search-bar" v-if="isShowSearchBar">
      <search-bar />
    </div>

    <home-content />
    <!-- <button @click="moreBtnClick">加载更多</button> -->
  </div>
</template>

<script setup>
import { onActivated, onDeactivated, onMounted, onUnmounted, ref, watch, computed } from 'vue';
import homeNavBar from './components/home-nav-bar.vue';
import homeSearchBox from './components/home-search-box.vue';
import useHomeStore from '@/stores/modules/home';
import homeCategories from './components/home-categories.vue';
import homeContent from './components/home-content.vue';
import useScroll from '@/hooks/useScroll';
import searchBar from '@/components/search-bar/search-bar.vue';
// 发送网络请求
/**
 * 1.在这里操作pinia中的状态管理，发送请求存储数据，
 * 可以在任意页面读取状态管理内的内容
 */
const homeStore = useHomeStore()
homeStore.fetchHotSuggests()
homeStore.fetchCategories()
homeStore.fetchHouselistData()



// 默认加载更多 点击按钮
// const moreBtnClick = () => {
//   console.log("加载更多数据");
//   homeStore.fetchHouselistData()
// }
// 监听window窗口的滚动
// 1.当我们离开页面的时候，需要移除监听

// 1.监听原方法
// window.addEventListener("scroll",() => {
//   const clientHeight = document.documentElement.clientHeight
//   const scrollTop = document.documentElement.scrollTop
//   const scrollHeight = document.documentElement.scrollHeight
//   // console.log(clientHeight,"--",scrollTop,"---",scrollHeight);
//   if(clientHeight + scrollTop >= scrollHeight){
//     homeStore.fetchHouselistData()
//   }
// })
// const scrollListenerHandler = () => {
//   const clientHeight = document.documentElement.clientHeight
//   const scrollTop = document.documentElement.scrollTop
//   const scrollHeight = document.documentElement.scrollHeight
//   // console.log(clientHeight,"--",scrollTop,"---",scrollHeight);
//   if(clientHeight + scrollTop >= scrollHeight){
//     homeStore.fetchHouselistData()
//   }
// }
// onMounted(() => {
//   window.addEventListener("scroll", scrollListenerHandler)
// })

// onActivated(() => {
//   window.addEventListener("scroll", scrollListenerHandler)
// })

// onUnmounted(() => {
//   window.removeEventListener("scroll",scrollListenerHandler)
// })

// onDeactivated(() => {
//   window.removeEventListener("scroll",scrollListenerHandler)
// })

// 1.热门建议
// const hotSuggests = ref([])
// hyRequest.get({
//   url:'/home/hotSuggests'
// }).then(res => {
//   console.log("hotSuggest",res);
//   hotSuggests.value = res.data
// })

// // 2.分类
// const categories = ref([])
// hyRequest.get({
//   url:'/home/categories'
// }).then(res => {
//   console.log("categories",res);
//   categories.value = res.data
// })
// useScroll(()=>{
//   homeStore.fetchHouselistData()
// })
const homeRef = ref()
const { isReachBottom, scrollTop } = useScroll(homeRef)
watch(isReachBottom, (newValue) => {
  if(newValue){
    homeStore.fetchHouselistData().then(() => {
      isReachBottom.value = false

    })
  }
})

// 搜索框显示的控制
// const isShowSearchBar = ref(false)
// watch(scrollTop,(newTop) => {
//   isShowSearchBar.value = newTop > 100
// })
const isShowSearchBar = computed(()=> {
  return scrollTop.value >= 350
})

//  跳转回到home页面时， 保留原来的位置
onActivated(() => {
  homeRef.value?.scrollTo({
    top: scrollTop.value
  })
})
</script>


<style lang="less" scoped>
.home {
  height: 100vh;
  overflow-y: auto;
  box-sizing: border-box;
  padding-bottom: 60px;

}

.banner {
  img {
    width: 100%;
  }
}

.search-bar{
  position: fixed;
  z-index: 9;
  top: 0;
  left: 0;
  right: 0;
  height: 45px;
  padding: 16px 16px 10px;
  background-color: #fff;
}




</style>
