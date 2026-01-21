<template>
  <MainLayout>
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">产品服务</h1>
          <p class="hero-description">我们提供全面的Vue开发服务，满足您的各种需求</p>
        </div>
      </div>
    </section>

    <!-- Services Overview -->
    <section class="services-overview">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">我们的服务</h2>
          <p class="section-description">
            从前端开发到UI/UX设计，我们为您提供全方位的服务
          </p>
        </div>
        <div class="services-grid">
          <div class="service-card" v-for="service in services" :key="service.id">
            <div class="service-image">
              <img :src="service.image" :alt="service.title" class="service-img">
            </div>
            <div class="service-content">
              <div class="service-category">{{ service.category }}</div>
              <h3 class="service-title">{{ service.title }}</h3>
              <p class="service-description">{{ service.description }}</p>
              <div class="service-features">
                <div class="feature-item" v-for="feature in service.features" :key="feature">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feature-icon">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>{{ feature }}</span>
                </div>
              </div>
              <button class="btn btn-primary">了解详情</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Section -->
    <section class="products-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">我们的产品</h2>
          <p class="section-description">
            精心打造的Vue产品，帮助您快速构建现代化的Web应用
          </p>
        </div>
        <div class="products-grid">
          <div class="product-card" v-for="product in products" :key="product.id">
            <div class="product-header">
              <div class="product-badge" :class="product.badge.type">{{ product.badge.text }}</div>
              <div class="product-icon" :style="{ backgroundColor: product.color + '20' }">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :style="{ color: product.color }">
                  <path :d="product.icon"></path>
                </svg>
              </div>
            </div>
            <h3 class="product-title">{{ product.title }}</h3>
            <p class="product-description">{{ product.description }}</p>
            <div class="product-price">
              <span class="price-value">{{ product.price }}</span>
              <span class="price-unit">{{ product.priceUnit }}</span>
            </div>
            <button class="btn btn-primary">立即购买</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="process-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">我们的流程</h2>
          <p class="section-description">
            标准化的开发流程，确保项目高质量交付
          </p>
        </div>
        <div class="process-grid">
          <div class="process-step" v-for="step in processSteps" :key="step.id">
            <div class="step-number">{{ step.number }}</div>
            <div class="step-content">
              <h3 class="step-title">{{ step.title }}</h3>
              <p class="step-description">{{ step.description }}</p>
            </div>
            <div class="step-connector" v-if="step.id < processSteps.length"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="pricing-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">价格方案</h2>
          <p class="section-description">
            灵活的价格方案，满足不同规模的项目需求
          </p>
        </div>
        <div class="pricing-grid">
          <div class="pricing-card" v-for="plan in pricingPlans" :key="plan.id">
            <div class="plan-header">
              <div class="plan-name">{{ plan.name }}</div>
              <div class="plan-price">
                <span class="price-number">{{ plan.price }}</span>
                <span class="price-period">{{ plan.period }}</span>
              </div>
              <div class="plan-description">{{ plan.description }}</div>
            </div>
            <div class="plan-features">
              <div class="feature-item" v-for="feature in plan.features" :key="feature">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feature-icon">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>{{ feature }}</span>
              </div>
              <div class="feature-item disabled" v-for="feature in plan.disabledFeatures" :key="feature">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feature-icon">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                <span>{{ feature }}</span>
              </div>
            </div>
            <button class="btn btn-secondary">选择方案</button>
          </div>
        </div>
      </div>
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
// 模拟数据
const services = [
  {
    id: 1,
    category: "前端开发",
    title: "Vue前端开发",
    description: "专业的Vue开发服务，创建现代化的Web应用",
    image: "https://picsum.photos/seed/service1/800/600",
    features: [
      "现代化UI设计",
      "响应式开发",
      "高性能优化",
      "完整的测试覆盖"
    ]
  },
  {
    id: 2,
    category: "UI/UX设计",
    title: "UI/UX设计服务",
    description: "提供高品质的UI/UX设计，提升用户体验",
    image: "https://picsum.photos/seed/service2/800/600",
    features: [
      "用户研究",
      "交互设计",
      "视觉设计",
      "原型制作"
    ]
  },
  {
    id: 3,
    category: "移动应用",
    title: "跨平台移动应用开发",
    description: "使用Vue.js构建跨平台的移动应用",
    image: "https://picsum.photos/seed/service3/800/600",
    features: [
      "跨平台开发",
      "原生体验",
      "性能优化",
      "应用商店发布"
    ]
  }
];

const products = [
  {
    id: 1,
    title: "Vue组件库",
    description: "一套完整的Vue组件库，包含各种常用组件",
    category: "组件库",
    image: "https://picsum.photos/seed/product1/400/300",
    price: "¥99",
    priceUnit: "/套",
    badge: { type: "new", text: "新品" },
    features: ["50+组件", "响应式设计", "完整文档", "持续更新"],
    icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
    color: "#3b82f6"
  },
  {
    id: 2,
    title: "Vue Admin模板",
    description: "一个现代化的Vue Admin模板，快速构建管理系统",
    category: "模板",
    image: "https://picsum.photos/seed/product2/400/300",
    price: "¥199",
    priceUnit: "/套",
    badge: { type: "hot", text: "热销" },
    features: ["完整的权限管理", "多种主题", "图表支持", "响应式设计"],
    icon: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    color: "#10b981"
  },
  {
    id: 3,
    title: "Vue电商模板",
    description: "一个功能完整的Vue电商模板，快速搭建电商平台",
    category: "模板",
    image: "https://picsum.photos/seed/product3/400/300",
    price: "¥299",
    priceUnit: "/套",
    badge: { type: "best", text: "推荐" },
    features: ["完整的电商功能", "支付集成", "物流管理", "数据分析"],
    icon: "M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z",
    color: "#f59e0b"
  }
];

const processSteps = [
  {
    id: 1,
    number: "01",
    title: "需求分析",
    description: "深入了解客户需求，制定详细的项目计划"
  },
  {
    id: 2,
    number: "02",
    title: "设计阶段",
    description: "进行UI/UX设计，创建产品原型"
  },
  {
    id: 3,
    number: "03",
    title: "开发阶段",
    description: "按照设计和计划进行开发，定期交付成果"
  },
  {
    id: 4,
    number: "04",
    title: "测试阶段",
    description: "进行全面的测试，确保产品质量"
  },
  {
    id: 5,
    number: "05",
    title: "上线交付",
    description: "将产品部署上线，提供后续的技术支持"
  }
];

const pricingPlans = [
  {
    id: 1,
    name: "基础版",
    price: "¥999",
    period: "/月",
    description: "适合小型项目",
    features: [
      "1个项目",
      "5个页面",
      "基础支持",
      "代码审查"
    ],
    disabledFeatures: [
      "高级支持",
      "性能优化",
      "持续集成",
      "定制开发"
    ],
    popular: false
  },
  {
    id: 2,
    name: "专业版",
    price: "¥2999",
    period: "/月",
    description: "适合中型项目",
    features: [
      "5个项目",
      "20个页面",
      "高级支持",
      "代码审查",
      "性能优化",
      "持续集成"
    ],
    disabledFeatures: [
      "定制开发"
    ],
    popular: true
  },
  {
    id: 3,
    name: "企业版",
    price: "¥9999",
    period: "/月",
    description: "适合大型项目",
    features: [
      "无限项目",
      "无限页面",
      "高级支持",
      "代码审查",
      "性能优化",
      "持续集成",
      "定制开发"
    ],
    disabledFeatures: [],
    popular: false
  }
];
</script>

<style lang="scss" scoped>
// Page Hero
.page-hero {
  padding: var(--spacing-3xl) 0;
  background-color: var(--color-primary);
  color: var(--color-white);
  
  .hero-content {
    text-align: center;
    
    .hero-title {
      font-size: var(--font-size-5xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
      color: var(--color-white);
    }
    
    .hero-description {
      font-size: var(--font-size-lg);
      opacity: 0.9;
      color: var(--color-white);
    }
  }
}

// Services Overview
.services-overview {
  padding: var(--spacing-5xl) 0;
  
  .section-header {
    text-align: center;
    margin-bottom: var(--spacing-4xl);
    
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
      color: var(--color-text-primary);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }
  }
  
  .services-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--spacing-3xl);
  }
  
  .service-card {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-3xl);
    align-items: center;
    padding: var(--spacing-2xl);
    background-color: var(--color-white);
    border-radius: var(--radius-2xl);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      box-shadow: var(--shadow-xl);
    }
    
    &:nth-child(even) {
      grid-template-columns: 1fr 1fr;
    }
  }
  
  .service-image {
    img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: var(--radius-xl);
    }
  }
  
  .service-content {
    .service-category {
      display: inline-block;
      padding: var(--spacing-xs) var(--spacing-sm);
      background-color: var(--color-primary-lighter);
      color: var(--color-primary);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-medium);
      border-radius: var(--radius-full);
      margin-bottom: var(--spacing-md);
    }
    
    .service-title {
      font-size: var(--font-size-3xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-lg);
      color: var(--color-text-primary);
    }
    
    .service-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-xl);
    }
    
    .service-features {
      margin-bottom: var(--spacing-2xl);
      
      .feature-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        margin-bottom: var(--spacing-sm);
        color: var(--color-text-secondary);
        font-size: var(--font-size-base);
        
        .feature-icon {
          color: var(--color-success);
        }
      }
    }
  }
}

// Products Section
.products-section {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-gray-50);
  
  .section-header {
    text-align: center;
    margin-bottom: var(--spacing-4xl);
    
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
      color: var(--color-text-primary);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }
  }
  
  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .product-card {
    padding: var(--spacing-2xl);
    background-color: var(--color-white);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    position: relative;
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
    
    .product-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: var(--spacing-lg);
    }
    
    .product-badge {
      padding: var(--spacing-xs) var(--spacing-sm);
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-medium);
      
      &.new {
        background-color: var(--color-success-light);
        color: var(--color-success-dark);
      }
      
      &.hot {
        background-color: var(--color-error-light);
        color: var(--color-error-dark);
      }
      
      &.best {
        background-color: var(--color-warning-light);
        color: var(--color-warning-dark);
      }
    }
    
    .product-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .product-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-sm);
      color: var(--color-text-primary);
    }
    
    .product-description {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-lg);
    }
    
    .product-price {
      display: flex;
      align-items: baseline;
      gap: var(--spacing-xs);
      margin-bottom: var(--spacing-lg);
      
      .price-value {
        font-size: var(--font-size-2xl);
        font-weight: var(--font-weight-bold);
        color: var(--color-primary);
      }
      
      .price-unit {
        font-size: var(--font-size-base);
        color: var(--color-text-secondary);
      }
    }
  }
}

// Process Section
.process-section {
  padding: var(--spacing-5xl) 0;
  
  .section-header {
    text-align: center;
    margin-bottom: var(--spacing-4xl);
    
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
      color: var(--color-text-primary);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }
  }
  
  .process-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: var(--spacing-md);
    position: relative;
  }
  
  .process-step {
    text-align: center;
    position: relative;
    
    .step-number {
      width: 60px;
      height: 60px;
      border-radius: var(--radius-full);
      background-color: var(--color-primary);
      color: var(--color-white);
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto var(--spacing-lg);
      transition: all var(--transition-normal);
    }
    
    .step-content {
      .step-title {
        font-size: var(--font-size-lg);
        font-weight: var(--font-weight-semibold);
        margin-bottom: var(--spacing-xs);
        color: var(--color-text-primary);
      }
      
      .step-description {
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
        line-height: var(--line-height-relaxed);
      }
    }
    
    .step-connector {
      position: absolute;
      top: 30px;
      left: 50%;
      width: 100%;
      height: 2px;
      background-color: var(--color-border);
      transform: translateX(50%);
      z-index: -1;
    }
    
    &:hover {
      .step-number {
        transform: scale(1.1);
        box-shadow: var(--shadow-lg);
      }
    }
  }
}

// Pricing Section
.pricing-section {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-gray-50);
  
  .section-header {
    text-align: center;
    margin-bottom: var(--spacing-4xl);
    
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
      color: var(--color-text-primary);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }
  }
  
  .pricing-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-3xl);
  }
  
  .pricing-card {
    padding: var(--spacing-2xl);
    background-color: var(--color-white);
    border-radius: var(--radius-2xl);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
    
    &.popular {
      border: 2px solid var(--color-primary);
      transform: scale(1.05);
      
      .plan-name {
        color: var(--color-primary);
      }
    }
    
    .plan-header {
      text-align: center;
      margin-bottom: var(--spacing-2xl);
    }
    
    .plan-name {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-sm);
      color: var(--color-text-primary);
    }
    
    .plan-price {
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: var(--spacing-xs);
      margin-bottom: var(--spacing-xs);
      
      .price-number {
        font-size: var(--font-size-4xl);
        font-weight: var(--font-weight-bold);
        color: var(--color-text-primary);
      }
      
      .price-period {
        font-size: var(--font-size-base);
        color: var(--color-text-secondary);
      }
    }
    
    .plan-description {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
    }
    
    .plan-features {
      margin-bottom: var(--spacing-2xl);
      
      .feature-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        margin-bottom: var(--spacing-md);
        font-size: var(--font-size-base);
        
        &:not(.disabled) {
          color: var(--color-text-primary);
          
          .feature-icon {
            color: var(--color-success);
          }
        }
        
        &.disabled {
          color: var(--color-text-tertiary);
          opacity: 0.6;
          
          .feature-icon {
            color: var(--color-text-tertiary);
          }
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 1024px) {
  .services-overview {
    .service-card {
      grid-template-columns: 1fr !important;
    }
  }
  
  .products-grid,
  .pricing-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .process-section {
    .process-grid {
      grid-template-columns: repeat(2, 1fr);
      
      .step-connector {
        display: none;
      }
    }
  }
}

@media (max-width: 768px) {
  .page-hero {
    .hero-title {
      font-size: var(--font-size-4xl) !important;
    }
  }
  
  .services-overview {
    .service-card {
      padding: var(--spacing-xl);
    }
    
    .service-content {
      .service-title {
        font-size: var(--font-size-2xl) !important;
      }
    }
  }
  
  .products-grid,
  .pricing-grid {
    grid-template-columns: 1fr;
  }
  
  .process-section {
    .process-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>