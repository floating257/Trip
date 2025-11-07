<template>
 <div class="tabBar">
   <van-tabbar v-model="currentIndex" active-color="#ff9854">
     <template v-for="(item,index) in tabbarData">
       <van-tabbar-item :to="item.path" icon="home-o">
       <span>{{ item.text }}</span>
       <!-- <template #icon>
         <img v-if="currentIndex !== index" :src="getAssetURL(item.image)" alt="">
         <img v-else :src="getAssetURL(item.imageActive)" alt="">
       </template> -->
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
import { ref } from "vue"
import { useRouter } from 'vue-router';

const currentIndex = ref(0)
const router = useRouter()

const itemClick = (index,item) => {
      router.push(item.path)
}


</script>


<style lang="less" scoped>
.tabBar{
  // 可以重新覆盖原来的属性
  // --van-tabbar-item-font-size: 45px;
  // 样式穿透 :deep() 找到子组件的类
  :deep(.van-tabbar-item__icon){
      font-size: 30px;
  }
   img{
    height: 25px;
   }
}

</style>