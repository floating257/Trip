<template>
 <div class="page-swiper">
   <van-swipe class="swiper-list" :autoplay="3000" indicator-color="white">
    <template v-for="(item,index) in swiperData" :key='item.index' >
      <van-swipe-item class="item">
        <img :src="item.url" alt="" >
      </van-swipe-item>
    </template>
    
    <template #indicator="props">
      <div class="indicator">{{ props.active }}/{{ swiperData.length }} - {{ props.total }}</div>
    </template>
   </van-swipe>
    
 </div>


</template>

<script setup>

// 从detail 父组件拿到数据 
defineProps({
    swiperData:{
        type: Array,
        default: () => []
    }
})

</script>


<style lang="less" scoped>

.page-swiper{

   
}

.swiper-list {
    .item{
        img{
            width: 100%;
            height: 100%;
        }
    }
   .indicator{
     position: absolute;
     right: 5px;
     bottom: 5px;
     font-size: 12px;
     color: #fff;
     background:rgba(0, 0, 0, 1);
   }
}

</style>