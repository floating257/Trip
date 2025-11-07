<template>
 <div class="tabBar">
   <van-tabbar 
   v-model="currentIndex" 
   active-color="#ff9854" 
   route>
     <template v-for="(item,index) in tabbarData">
       <van-tabbar-item :to="item.path" >
        <!-- 1.插槽 --> 
       <template #default> 
         <span>{{ item.text }}</span>
       </template>
       <template #icon>
         <img v-if="currentIndex !== index" :src="getAssetURL(item.image)" alt="">
         <img v-else :src="getAssetURL(item.imageActive)" alt="">
       </template>
     </van-tabbar-item>
     </template>
     
   </van-tabbar>

    <!-- <template v-for="(item,index) in tabbarData"> 
    <div 
      class="tab-bar-item" 
      :class="{ active: currentIndex === index }"
      @click="itemClick(index,item)"
    >
    <img v-if="currentIndex !== index" :src="getAssetURL(item.image)" alt="">
    <img v-else :src="getAssetURL(item.imageActive)" alt="">
    <span class="text">{{ item.text }}</span>
   </div>
    </template> -->


   
  
    
 </div>


</template>

<script setup>
import tabbarData from '@/assets/data/tabbar';
import { getAssetURL } from '@/utils/load_assets';
import { ref, watch } from "vue"
import { useRouter, useRoute } from 'vue-router';

const currentIndex = ref(0)
const router = useRouter()
const route = useRoute()
watch(route, (newRoute) => {
  // console.log(newRoute.path);
  const index = tabbarData.findIndex(item => item.path === newRoute.path)
  if(index === -1) return
  currentIndex.value = index

})

// const itemClick = (index,item) => {
//       router.push(item.path)
// }


</script>


<style lang="less" scoped>
.tabBar{
  
   img{
    height: 25px;
   }
}

</style>