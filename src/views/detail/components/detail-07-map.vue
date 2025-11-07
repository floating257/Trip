<template>
 <div class="map">
   <detail-section title="位置周边" more-text="查看周边信息">
     <div class="baidu" ref="mapRef">
       
     </div>
   </detail-section>
    
 </div>
</template>

<script setup>
import detailSection from '@/components/detail-section/detail-section.vue';
import { onMounted, ref } from 'vue';

const props = defineProps({
    position:{
        type: Object,
        default: () => ({})
    }
})


const mapRef = ref()

onMounted(() => {
  const map = new BMapGL.map(map.value)
  const point = new BMapGL.point(props.position.longitude, props.position.latitude)
  map.centerAndZoom(point, 15)
  const marker = new BMapGL.Marker(point)
  map.addOverlay(marker)
})
</script>


<style lang="less" scoped>

.baidu{
    height: 300px;
}

</style>