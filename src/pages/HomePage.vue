<template>
  <MainLayout>
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="hero-title">
              打造现代化的
              <span class="highlight">Vue</span> 展示平台
            </h1>
            <p class="hero-description">
              我们专注于创建高品质的Vue应用，提供卓越的用户体验和现代化的UI设计。
              从概念到实现，我们为您的业务提供全方位的支持。
            </p>
            <div class="hero-cta">
              <button class="btn btn-primary btn-lg">了解更多</button>
              <button class="btn btn-secondary btn-lg">查看案例</button>
            </div>
            <div class="hero-stats">
              <div class="stat-item">
                <span class="stat-number">500+</span>
                <span class="stat-label">成功项目</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">100+</span>
                <span class="stat-label">满意客户</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">5+</span>
                <span class="stat-label">年行业经验</span>
              </div>
            </div>
          </div>
          <div class="hero-visual">
            <div class="visual-card">
              <div class="visual-shape shape-1"></div>
              <div class="visual-shape shape-2"></div>
              <div class="visual-shape shape-3"></div>
              <img src="https://picsum.photos/seed/hero/800/600" alt="Vue展示平台" class="hero-image">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">核心优势</h2>
          <p class="section-description">
            我们的团队拥有丰富的经验和专业的技能，为您提供全方位的Vue开发服务
          </p>
        </div>
        <div class="features-grid">
          <div class="feature-card" v-for="feature in features" :key="feature.id">
            <div class="feature-icon" :style="{ backgroundColor: feature.color + '20' }">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :style="{ color: feature.color }">
                <path :d="feature.icon"></path>
              </svg>
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Section -->
    <section class="products">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">产品服务</h2>
          <p class="section-description">
            我们提供全面的Vue开发服务，满足您的各种需求
          </p>
          <router-link to="/products" class="btn btn-secondary">查看全部</router-link>
        </div>
        <div class="products-grid">
          <div class="product-card" v-for="product in products" :key="product.id">
            <div class="product-image">
              <img :src="product.image" :alt="product.title">
              <div class="product-overlay">
                <router-link to="/products" class="btn btn-primary">了解详情</router-link>
              </div>
            </div>
            <div class="product-content">
              <h3 class="product-title">{{ product.title }}</h3>
              <p class="product-description">{{ product.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Cases Section -->
    <section class="cases">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">成功案例</h2>
          <p class="section-description">
            我们与众多客户合作，打造了一系列成功的Vue应用
          </p>
          <router-link to="/cases" class="btn btn-secondary">查看全部</router-link>
        </div>
        <div class="cases-grid">
          <div class="case-card" v-for="caseItem in cases" :key="caseItem.id">
            <div class="case-image">
              <img :src="caseItem.image" :alt="caseItem.title">
            </div>
            <div class="case-content">
              <div class="case-category">{{ caseItem.category }}</div>
              <h3 class="case-title">{{ caseItem.title }}</h3>
              <p class="case-description">{{ caseItem.description }}</p>
              <router-link to="/cases" class="case-link">
                查看详情
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">客户评价</h2>
          <p class="section-description">
            听听我们的客户怎么说
          </p>
        </div>
        <div class="testimonials-grid">
          <div class="testimonial-card" v-for="testimonial in testimonials" :key="testimonial.id">
            <div class="testimonial-rating">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <p class="testimonial-content">{{ testimonial.content }}</p>
            <div class="testimonial-author">
              <div class="author-avatar">
                <img :src="testimonial.avatar" :alt="testimonial.name">
              </div>
              <div class="author-info">
                <h4 class="author-name">{{ testimonial.name }}</h4>
                <p class="author-role">{{ testimonial.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">准备好开始您的Vue项目了吗？</h2>
          <p class="cta-description">
            联系我们，让我们一起打造令人惊叹的Vue应用
          </p>
          <div class="cta-actions">
            <button class="btn btn-primary btn-lg">立即咨询</button>
            <router-link to="/contact" class="btn btn-secondary btn-lg">联系我们</router-link>
          </div>
        </div>
      </div>
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
// 模拟数据
const features = [
  {
    id: 1,
    title: "现代化UI设计",
    description: "采用最新的设计趋势，创建美观、易用的用户界面",
    icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
    color: "#3b82f6"
  },
  {
    id: 2,
    title: "响应式开发",
    description: "确保您的应用在所有设备上都能完美运行",
    icon: "M4 6h16M4 10h16M4 14h16M4 18h16",
    color: "#10b981"
  },
  {
    id: 3,
    title: "高性能优化",
    description: "优化应用性能，提供流畅的用户体验",
    icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
    color: "#f59e0b"
  },
  {
    id: 4,
    title: "完善的文档",
    description: "提供详细的文档和技术支持",
    icon: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20",
    color: "#8b5cf6"
  },
  {
    id: 5,
    title: "持续集成",
    description: "自动化测试和部署，确保代码质量",
    icon: "M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z",
    color: "#ec4899"
  },
  {
    id: 6,
    title: "技术支持",
    description: "提供专业的技术支持和维护服务",
    icon: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
    color: "#ef4444"
  }
];

const products = [
  {
    id: 1,
    title: "前端开发",
    description: "专业的Vue前端开发服务，创建现代化的Web应用",
    image: "https://picsum.photos/seed/product1/400/300"
  },
  {
    id: 2,
    title: "UI/UX设计",
    description: "提供高品质的UI/UX设计，提升用户体验",
    image: "https://picsum.photos/seed/product2/400/300"
  },
  {
    id: 3,
    title: "移动应用开发",
    description: "使用Vue.js构建跨平台的移动应用",
    image: "https://picsum.photos/seed/product3/400/300"
  }
];

const cases = [
  {
    id: 1,
    title: "电商平台重构",
    description: "帮助客户重构了电商平台，提升了用户体验和转化率",
    category: "电商",
    image: "https://picsum.photos/seed/case1/600/400"
  },
  {
    id: 2,
    title: "企业管理系统",
    description: "开发了一套完整的企业管理系统，提高了工作效率",
    category: "企业应用",
    image: "https://picsum.photos/seed/case2/600/400"
  },
  {
    id: 3,
    title: "移动应用开发",
    description: "创建了跨平台的移动应用，覆盖了iOS和Android平台",
    category: "移动应用",
    image: "https://picsum.photos/seed/case3/600/400"
  }
];

const testimonials = [
  {
    id: 1,
    name: "张三",
    role: "CEO, 科技公司",
    content: "与VueShowcase合作非常愉快，他们的专业团队为我们打造了一个出色的Vue应用，超出了我们的预期。",
    avatar: "https://picsum.photos/seed/avatar1/100/100"
  },
  {
    id: 2,
    name: "李四",
    role: "产品经理, 电商平台",
    content: "VueShowcase的团队非常专业，他们不仅技术过硬，而且对产品设计也有独到的见解。",
    avatar: "https://picsum.photos/seed/avatar2/100/100"
  },
  {
    id: 3,
    name: "王五",
    role: "CTO, 金融科技",
    content: "我们的项目非常复杂，但VueShowcase团队成功地完成了所有需求，并且交付了高质量的代码。",
    avatar: "https://picsum.photos/seed/avatar3/100/100"
  }
];
</script>

<style lang="scss" scoped>
// Hero Section
.hero {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-white);
  
  :deep(.dark &) {
    background-color: var(--color-bg-primary);
  }
  
  .hero-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-4xl);
    align-items: center;
  }
  
  .hero-text {
    .hero-title {
      font-size: var(--font-size-6xl);
      font-weight: var(--font-weight-bold);
      line-height: var(--line-height-tight);
      margin-bottom: var(--spacing-lg);
      color: var(--color-text-primary);
      
      .highlight {
        color: var(--color-primary);
      }
    }
    
    .hero-description {
      font-size: var(--font-size-xl);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-2xl);
    }
    
    .hero-cta {
      display: flex;
      gap: var(--spacing-lg);
      margin-bottom: var(--spacing-3xl);
      
      .btn {
        &.btn-lg {
          padding: var(--spacing-md) var(--spacing-2xl);
          font-size: var(--font-size-lg);
        }
      }
    }
    
    .hero-stats {
      display: flex;
      gap: var(--spacing-3xl);
      
      .stat-item {
        display: flex;
        flex-direction: column;
        
        .stat-number {
          font-size: var(--font-size-3xl);
          font-weight: var(--font-weight-bold);
          color: var(--color-primary);
          margin-bottom: var(--spacing-xs);
        }
        
        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          font-weight: var(--font-weight-medium);
        }
      }
    }
  }
  
  .hero-visual {
    position: relative;
    
    .visual-card {
      position: relative;
      border-radius: var(--radius-2xl);
      overflow: hidden;
      box-shadow: var(--shadow-xl);
      
      .hero-image {
        width: 100%;
        height: auto;
        border-radius: var(--radius-2xl);
      }
    }
  }
}

// Features Section
.features {
  padding: var(--spacing-5xl) 0;
  
  .section-header {
    text-align: center;
    margin-bottom: var(--spacing-4xl);
    
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .feature-card {
    padding: var(--spacing-2xl);
    background-color: var(--color-white);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
    
    :deep(.dark &) {
      background-color: var(--color-card-bg);
      
      &:hover {
        background-color: var(--color-card-hover-bg);
      }
    }
    
    .feature-icon {
      width: 64px;
      height: 64px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--spacing-lg);
    }
    
    .feature-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-sm);
      color: var(--color-text-primary);
    }
    
    .feature-description {
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
    }
  }
}

// Products Section
.products {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-gray-50);
  
  :deep(.dark &) {
    background-color: var(--color-bg-primary);
  }
  
  .section-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: var(--spacing-4xl);
    
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto var(--spacing-lg);
    }
  }
  
  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .product-card {
    background-color: var(--color-white);
    border-radius: var(--radius-xl);
    overflow: hidden;
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
    
    :deep(.dark &) {
      background-color: var(--color-card-bg);
      
      &:hover {
        background-color: var(--color-card-hover-bg);
      }
    }
    
    .product-image {
      position: relative;
      overflow: hidden;
      
      img {
        width: 100%;
        height: 250px;
        object-fit: cover;
        transition: transform var(--transition-slow);
      }
      
      .product-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
        padding: var(--spacing-2xl) var(--spacing-lg) var(--spacing-lg);
        transform: translateY(100%);
        transition: transform var(--transition-normal);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      &:hover {
        img {
          transform: scale(1.1);
        }
        
        .product-overlay {
          transform: translateY(0);
        }
      }
    }
    
    .product-content {
      padding: var(--spacing-lg);
      
      .product-title {
        font-size: var(--font-size-xl);
        font-weight: var(--font-weight-semibold);
        margin-bottom: var(--spacing-sm);
        color: var(--color-text-primary);
      }
      
      .product-description {
        color: var(--color-text-secondary);
        line-height: var(--line-height-relaxed);
      }
    }
  }
}

// Cases Section
.cases {
  padding: var(--spacing-5xl) 0;
  
  .section-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: var(--spacing-4xl);
    
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto var(--spacing-lg);
    }
  }
  
  .cases-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .case-card {
    background-color: var(--color-white);
    border-radius: var(--radius-xl);
    overflow: hidden;
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
    
    :deep(.dark &) {
      background-color: var(--color-card-bg);
      
      &:hover {
        background-color: var(--color-card-hover-bg);
      }
    }
    
    .case-image {
      img {
        width: 100%;
        height: 250px;
        object-fit: cover;
      }
    }
    
    .case-content {
      padding: var(--spacing-lg);
      
      .case-category {
        display: inline-block;
        padding: var(--spacing-xs) var(--spacing-sm);
        background-color: var(--color-primary-lighter);
        color: var(--color-primary);
        font-size: var(--font-size-xs);
        font-weight: var(--font-weight-medium);
        border-radius: var(--radius-full);
        margin-bottom: var(--spacing-md);
      }
      
      .case-title {
        font-size: var(--font-size-xl);
        font-weight: var(--font-weight-semibold);
        margin-bottom: var(--spacing-sm);
        color: var(--color-text-primary);
      }
      
      .case-description {
        color: var(--color-text-secondary);
        line-height: var(--line-height-relaxed);
        margin-bottom: var(--spacing-lg);
      }
      
      .case-link {
        display: flex;
        align-items: center;
        gap: var(--spacing-xs);
        color: var(--color-primary);
        font-weight: var(--font-weight-medium);
        transition: all var(--transition-fast);
        
        &:hover {
          gap: var(--spacing-sm);
        }
      }
    }
  }
}

// Testimonials Section
.testimonials {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-gray-50);
  
  :deep(.dark &) {
    background-color: var(--color-bg-primary);
  }
  
  .section-header {
    text-align: center;
    margin-bottom: var(--spacing-4xl);
    
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }
  }
  
  .testimonials-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .testimonial-card {
    padding: var(--spacing-2xl);
    background-color: var(--color-white);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
    
    :deep(.dark &) {
      background-color: var(--color-card-bg);
      
      &:hover {
        background-color: var(--color-card-hover-bg);
      }
    }
    
    .testimonial-rating {
      display: flex;
      gap: var(--spacing-xs);
      margin-bottom: var(--spacing-lg);
      color: var(--color-warning);
    }
    
    .testimonial-content {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-2xl);
      font-style: italic;
    }
    
    .testimonial-author {
      display: flex;
      align-items: center;
      gap: var(--spacing-lg);
      
      .author-avatar {
        width: 60px;
        height: 60px;
        border-radius: var(--radius-full);
        overflow: hidden;
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
      
      .author-info {
        .author-name {
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-semibold);
          color: var(--color-text-primary);
          margin-bottom: var(--spacing-xs);
        }
        
        .author-role {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
        }
      }
    }
  }
}

// CTA Section
.cta {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-primary);
  
  .cta-content {
    text-align: center;
    max-width: 800px;
    margin: 0 auto;
    
    .cta-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-white);
      margin-bottom: var(--spacing-lg);
    }
    
    .cta-description {
      font-size: var(--font-size-xl);
      color: rgba(255, 255, 255, 0.9);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-2xl);
    }
    
    .cta-actions {
      display: flex;
      gap: var(--spacing-lg);
      justify-content: center;
      
      .btn {
        &.btn-lg {
          padding: var(--spacing-md) var(--spacing-2xl);
          font-size: var(--font-size-lg);
        }
        
        &.btn-secondary {
          background-color: var(--color-white);
          color: var(--color-primary);
          
          &:hover {
            background-color: var(--color-gray-100);
          }
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 1024px) {
  .hero {
    .hero-content {
      grid-template-columns: 1fr;
      text-align: center;
      
      .hero-cta,
      .hero-stats {
        justify-content: center;
      }
    }
  }
  
  .features-grid,
  .products-grid,
  .cases-grid,
  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero {
    padding: var(--spacing-4xl) 0;
    
    .hero-title {
      font-size: var(--font-size-4xl) !important;
    }
    
    .hero-description {
      font-size: var(--font-size-lg) !important;
    }
    
    .hero-cta {
      flex-direction: column;
      align-items: center;
    }
    
    .hero-stats {
      gap: var(--spacing-2xl);
      
      .stat-number {
        font-size: var(--font-size-2xl) !important;
      }
    }
  }
  
  .features-grid,
  .products-grid,
  .cases-grid,
  .testimonials-grid {
    grid-template-columns: 1fr;
  }
  
  .section-title {
    font-size: var(--font-size-3xl) !important;
  }
  
  .cta {
    .cta-actions {
      flex-direction: column;
      align-items: center;
    }
  }
}
</style>