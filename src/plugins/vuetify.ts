import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// 配置Material Design 3主题
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#1976D2', // Material Design 3 主色
          secondary: '#424242',
          accent: '#82B1FF',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
          background: '#FFFFFF',
          surface: '#FFFFFF',
          onPrimary: '#FFFFFF',
          onSecondary: '#FFFFFF',
          onBackground: '#000000',
          onSurface: '#000000',
        },
        variables: {
          'border-color': '#E0E0E0',
          'border-radius': '8px',
        },
      },
      dark: {
        colors: {
          primary: '#64B5F6', // 浅色主色
          secondary: '#9E9E9E',
          accent: '#424242',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
          background: '#121212',
          surface: '#1E1E1E',
          onPrimary: '#000000',
          onSecondary: '#FFFFFF',
          onBackground: '#FFFFFF',
          onSurface: '#FFFFFF',
        },
        variables: {
          'border-color': '#333333',
          'border-radius': '8px',
        },
      },
    },
    // 启用Material Design 3
    variations: {
      colors: ['primary', 'secondary', 'accent'],
      lighten: 5,
      darken: 5,
    },
  },
  // 配置图标
  icons: {
    defaultSet: 'mdi',
  },
})

export default vuetify