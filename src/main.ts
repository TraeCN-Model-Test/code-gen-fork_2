import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import './styles/main.scss'
import { initScrollAnimations } from './utils/animation'

// 导入Material Design Icons字体
import '@mdi/font/css/materialdesignicons.min.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')

// 初始化滚动动画
initScrollAnimations()