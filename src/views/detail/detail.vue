<template>
 <div class="detail top-page" ref="detailRef">
  <tab-control 
     v-if="showTabControl"
     class="tabs"
     :titles="names"  
     @tabItemClick = "tabClick"
     ref="tabControlRef"
  />
   <van-nav-bar
    title="房屋详情"
    left-text="旅途"
    left-arrow
    @click-left="onClickLeft"
   />
   <div class="swiper-main" v-if="mainPart" v-memo="[mainPart]">
    <detail-swiper :swiper-data="mainPart.topModule.housePicture.housePics" />
    <detail02-infos name="描述" :ref="getSectionRef" :top-infos="mainPart.topModule"/>
    <detail03-facility name="设施" :ref="getSectionRef" :house-facility="mainPart.dynamicModule.facilityModule.houseFacility" />
    <detail04-landlord name="房东" :ref="getSectionRef" :landlord="mainPart.dynamicModule.landlordModule"/>
    <detail05-comment name="评论" :ref="getSectionRef" :comment="mainPart.dynamicModule.commentModule"/>
    <detail06-notice name="须知"  :ref="getSectionRef" :order-rules="mainPart.dynamicModule.rulesModule.orderRules"/>
    <!-- <detail07-map :position="mainPart.dynamicModule.positionModule" /> -->
  
  </div>
 </div>


</template>

<script setup>
import { computed, ref , watch} from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getDetailInfos } from '@/services';
import useScroll from '@/hooks/useScroll';

import tabControl from '@/components/tab-control.vue/tab-control.vue';
import detailSwiper from './components/detail-01-swiper.vue';
import detail02Infos from './components/detail-02-infos.vue';
import detail03Facility from './components/detail-03-facility.vue';
import detail04Landlord from './components/detail-04-landlord.vue';
import detail05Comment from './components/detail-05-comment.vue';
import detail06Notice from './components/detail-06-notice.vue';
// import detail07Map from './components/detail-07-map.vue';


const router = useRouter()
const route = useRoute()
const houseId = route.params.id

// 发送网络请求
const detailInfos = ref({})
const mainPart = computed(() => detailInfos.value.mainPart)

getDetailInfos(houseId).then(res => {
    // console.log(res);
    detailInfos.value = res.data
})


// 返回上级菜单
const onClickLeft = () => {
    router.back()
}

// tabControl控制器
const detailRef = ref()
const { scrollTop } = useScroll(detailRef)
const showTabControl = computed(()=>{
  // console.log("测试"+scrollTop.value);
   return scrollTop.value > 300
})

// 
// const landlordRef = ref()
// const sectionEls = []
// const getSectionRef  = (value) => {
//   console.log(value);
//   sectionEls.push(value.$el)  
// }

const sectionEls = ref({})
const names = computed(() => {
   return Object.keys(sectionEls.value)
})
// console.log("names",names);

const getSectionRef = (value) => {
  // console.log(value.$el);
  if(!value) return
  const name = value.$el.getAttribute("name")
  // console.log(name);
  sectionEls.value[name] = value.$el
  
}
let isClick = false
let currentDistance = -1 
const tabClick = (index) => {
  const key = Object.keys(sectionEls.value)[index]
  const el = sectionEls.value[key]
  let distance = el.offsetTop

  // let instance = sectionEls[index].offsetTop
  if( index !== 0 ){
      distance = distance - 44
  }
  isClick = true
  currentDistance = distance

  detailRef.value.scrollTo({
    top: distance,
    behavior: "smooth"
  }) 
}
const tabControlRef = ref()
// 页面滚动，滚动时匹配对应的tabControl的index
watch(scrollTop,(newValue) => {
  if(newValue === currentDistance) {
    isClick = false
  } 
  if(isClick) return 
  // 1.获取所有区域的offsetTops
  const els = Object.values(sectionEls.value)
  const values = els.map( el => el.offsetTop)
  // console.log(values);

  // 2.根据newValue去匹配想要的索引
  let index = values.length - 1
  for(let i = 0; i < values.length; i++){
    if(values[i] > newValue + 44){
      index = i - 1
      break
    }
  }
  // console.log(index);
  // console.log(tabControlRef);
  
  tabControlRef.value?.setCurrentIndex(index)
})

</script>


<style lang="less" scoped>

.tabs{
  position: fixed;
  z-index: 9;
  left: 0;
  right: 0;
  top: 0;
}

</style>