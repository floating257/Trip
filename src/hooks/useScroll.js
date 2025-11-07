import { onActivated, onDeactivated, onMounted, onUnmounted, ref } from 'vue';


function useScroll(elRef) {
  let el = window

  const isReachBottom = ref(false)
  const clientHeight = ref(0)
  const scrollTop = ref(0)
  const scrollHeight = ref(0)

  // 节流/防抖 ？ 
  const scrollListenerHandler = () => {
    // console.log("正在进行滚动");
    if(el === window){
       clientHeight.value = document.documentElement.clientHeight
       scrollTop.value = document.documentElement.scrollTop
       scrollHeight.value = document.documentElement.scrollHeight
    }
    else {
      clientHeight.value = el.clientHeight
      scrollTop.value = el.scrollTop
      scrollHeight.value = el.scrollHeight
    }
    //  console.log("--------");
    //  console.log(clientHeight.value,"--",scrollTop.value,"---",scrollHeight.value);
  if(clientHeight.value + scrollTop.value >= scrollHeight.value){
    // console.log("滚动到底部了");
    isReachBottom.value = true
  }
}
onMounted(() => {
  if(elRef){
    el = elRef.value
  }
  el.addEventListener("scroll", scrollListenerHandler)
})

// onActivated(() => {
//   window.addEventListener("scroll", scrollListenerHandler)
// })

onUnmounted(() => {
  el.removeEventListener("scroll",scrollListenerHandler)
})

// onDeactivated(() => {
//   window.removeEventListener("scroll",scrollListenerHandler)
// })
  return { isReachBottom, scrollTop, scrollHeight, clientHeight }
}  


export default useScroll