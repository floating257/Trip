import { createApp } from 'vue'
import App from './App.vue'

import router from './router'
import pinia from './stores'

// 1.重置默认的css样式
import "normalize.css"
import "./assets/css/index.css"

createApp(App).use(router).use(pinia).mount('#app')
