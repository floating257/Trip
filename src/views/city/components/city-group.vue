<template>
 <div class="city-group">
    
    <van-index-bar color="#ff9854" :index-list="indexList">
      <van-index-anchor index="热门"/>
      <div class="list">
        <template v-for="(city, index) in groupData.hotCities" >
          <div class="city" @click="cityClick(city)">{{ city.cityName }}</div>
        </template>
      </div>
      
      <template v-for="(group, index) in groupData.cities" :key="index">
        <van-index-anchor :index="group.group" />
        <template v-for="(city,indey) in group.cities" :key="indey" >
          <van-cell :title="city.cityName"  @click="cityClick(city)" />
        </template>
      </template>
    </van-index-bar>
    


   <!-- 1.原来默认搭建写法 -->
    <!-- <template v-for="(group, index) in groupData.cities" :key="index"> 
       <div class="group-item">
        <h2>标题：{{ group.group  }}</h2>
        <div class="list">
          <template v-for="(city,indey) in group.cities" :key="indey">
            <div class="city">{{ city.cityName }}</div>
          </template>
        </div>
       </div>
    </template> -->
    
 </div>


</template>

<script setup>
import useCityStore from '@/stores/modules/city';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

// 1.定义动态传递子组件
const props = defineProps({
    groupData:{
        type: Object,
        default: () => ({})
    }
})

// 2.定义右侧索引 #A-Z
const indexList = computed(() => {
    const list =  props.groupData.cities.map(item => item.group)
    list.unshift("#")
    return list
})

const router = useRouter()
const cityStore = useCityStore()
const cityClick = (city) => {
  console.log(city);
  cityStore.currentCity = city
    // 选中当前城市

    // 返回上一级
    router.back()
}



</script>


<style lang="less" scoped>
.list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    padding: 15px;
    // padding-right: 25px;
    .city {
        width: 75px;
        height: 28px;
        border-radius:14px;
        line-height: 28px;
        text-align: center;
        background-color: #fff4ec;
        margin: 10px 0;
    }
}

</style>