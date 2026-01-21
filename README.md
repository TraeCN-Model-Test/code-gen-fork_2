# VueShowcase

一个现代化的Vue展示平台，致力于打造高品质的用户体验和现代化的前端解决方案。

## 技术栈

- **前端框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **UI框架**: Vuetify 4.0 (Alpha)
- **状态管理**: Pinia
- **路由管理**: Vue Router
- **样式预处理器**: SCSS
- **图标库**: Material Design Icons

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
src/
├── components/          # 通用组件
│   ├── Footer.vue
│   └── Navbar.vue
├── layouts/            # 布局组件
│   └── MainLayout.vue
├── pages/              # 页面组件
│   ├── AboutPage.vue
│   ├── CasesPage.vue
│   ├── ContactPage.vue
│   ├── HomePage.vue
│   ├── ProductsPage.vue
│   └── TeamPage.vue
├── plugins/            # 插件配置
│   └── vuetify.ts
├── router/             # 路由配置
│   └── index.ts
├── styles/             # 全局样式
│   ├── _variables.scss
│   └── main.scss
├── utils/              # 工具函数
│   └── animation.ts
├── App.vue             # 根组件
├── main.ts             # 应用入口
└── vite-env.d.ts       # Vite环境类型声明
```

## 可用脚本

| 脚本 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产构建 |

## 功能特点

- 现代化的UI设计
- 响应式布局，适配各种屏幕尺寸
- 丰富的动画效果
- 清晰的代码结构和组件化设计
- 完善的路由管理
- 灵活的样式系统

## 许可证

MIT
