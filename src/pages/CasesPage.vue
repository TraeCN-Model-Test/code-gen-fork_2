<template>
  <MainLayout>
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">案例展示</h1>
          <p class="hero-description">我们的成功案例，见证我们的实力</p>
        </div>
      </div>
    </section>

    <!-- Case Categories -->
    <section class="case-categories">
      <div class="container">
        <div class="categories-tabs">
          <button 
            class="category-tab" 
            :class="{ active: activeCategory === 'all' }" 
            @click="activeCategory = 'all'"
          >
            全部案例
          </button>
          <button 
            class="category-tab" 
            :class="{ active: activeCategory === category }" 
            v-for="category in categories" 
            :key="category" 
            @click="activeCategory = category"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </section>

    <!-- Case List -->
    <section class="case-list">
      <div class="container">
        <div class="cases-grid">
          <div 
            class="case-card" 
            v-for="caseItem in filteredCases" 
            :key="caseItem.id"
          >
            <div class="case-image">
              <img :src="caseItem.image" :alt="caseItem.title" class="case-img">
              <div class="case-overlay">
                <div class="case-overlay-content">
                  <h3 class="overlay-title">{{ caseItem.title }}</h3>
                  <p class="overlay-category">{{ caseItem.category }}</p>
                  <router-link to="/cases" class="btn btn-primary">查看详情</router-link>
                </div>
              </div>
            </div>
            <div class="case-info">
              <div class="case-category">{{ caseItem.category }}</div>
              <h3 class="case-title">{{ caseItem.title }}</h3>
              <p class="case-description">{{ caseItem.description }}</p>
              <div class="case-tags">
                <span class="tag" v-for="tag in caseItem.tags" :key="tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Case Detail -->
    <section class="case-detail" v-if="selectedCase">
      <div class="container">
        <div class="detail-content">
          <div class="detail-header">
            <h2 class="detail-title">{{ selectedCase.title }}</h2>
            <div class="detail-meta">
              <span class="meta-item">{{ selectedCase.category }}</span>
              <span class="meta-item">{{ selectedCase.client }}</span>
              <span class="meta-item">{{ selectedCase.year }}</span>
            </div>
          </div>
          <div class="detail-image">
            <img :src="selectedCase.image" :alt="selectedCase.title" class="detail-img">
          </div>
          <div class="detail-description">
            <h3 class="description-title">项目背景</h3>
            <p class="description-text">{{ selectedCase.background }}</p>
            <h3 class="description-title">解决方案</h3>
            <p class="description-text">{{ selectedCase.solution }}</p>
            <h3 class="description-title">成果展示</h3>
            <p class="description-text">{{ selectedCase.results }}</p>
          </div>
          <div class="detail-gallery">
            <h3 class="gallery-title">项目图片</h3>
            <div class="gallery-grid">
              <div class="gallery-item" v-for="(galleryItem, index) in selectedCase.gallery" :key="index">
                <img :src="galleryItem" :alt="`${selectedCase.title} - 图片${index + 1}`" class="gallery-img">
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">准备好开始您的项目了吗？</h2>
          <p class="cta-description">
            联系我们，让我们一起打造令人惊叹的Vue应用
          </p>
          <router-link to="/contact" class="btn btn-primary btn-lg">联系我们</router-link>
        </div>
      </div>
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

// 定义案例类型
interface CaseItem {
  id: number;
  title: string;
  description: string;
  category: string;
  client: string;
  year: string;
  image: string;
  tags: string[];
  background: string;
  solution: string;
  results: string;
  gallery: string[];
}

const activeCategory = ref('all');
const selectedCase = ref<CaseItem | null>(null);

const categories = ['电商', '企业网站', '管理系统', '移动应用', '教育平台'];

// 模拟数据
const cases: CaseItem[] = [
  {
    id: 1,
    title: "电商平台重构",
    description: "帮助客户重构了电商平台，提升了用户体验和转化率",
    category: "电商",
    client: "某知名电商公司",
    year: "2023",
    image: "https://picsum.photos/seed/case1/800/600",
    tags: ["Vue", "电商", "响应式"],
    background: "客户原有电商平台用户体验不佳，转化率低，需要进行全面重构。",
    solution: "我们采用Vue 3 + TypeScript技术栈，重新设计了UI/UX，优化了性能和用户体验。",
    results: "项目上线后，用户转化率提升了30%，页面加载速度提升了50%。",
    gallery: [
      "https://picsum.photos/seed/gallery1/800/600",
      "https://picsum.photos/seed/gallery2/800/600",
      "https://picsum.photos/seed/gallery3/800/600"
    ]
  },
  {
    id: 2,
    title: "企业管理系统",
    description: "开发了一套完整的企业管理系统，提高了工作效率",
    category: "管理系统",
    client: "某大型企业",
    year: "2022",
    image: "https://picsum.photos/seed/case2/800/600",
    tags: ["Vue", "管理系统", "权限管理"],
    background: "客户需要一套完整的企业管理系统，包括员工管理、项目管理、财务管理等功能。",
    solution: "我们采用Vue 3 + Pinia + Element Plus技术栈，开发了一套功能完整的企业管理系统。",
    results: "系统上线后，客户的工作效率提升了40%，管理成本降低了20%。",
    gallery: [
      "https://picsum.photos/seed/gallery4/800/600",
      "https://picsum.photos/seed/gallery5/800/600",
      "https://picsum.photos/seed/gallery6/800/600"
    ]
  },
  {
    id: 3,
    title: "移动应用开发",
    description: "创建了跨平台的移动应用，覆盖了iOS和Android平台",
    category: "移动应用",
    client: "某科技公司",
    year: "2023",
    image: "https://picsum.photos/seed/case3/800/600",
    tags: ["Vue", "移动应用", "跨平台"],
    background: "客户需要一款跨平台的移动应用，覆盖iOS和Android平台。",
    solution: "我们采用Vue 3 + Capacitor技术栈，开发了一款跨平台的移动应用。",
    results: "应用上线后，下载量突破了10万，用户评分达到了4.8分。",
    gallery: [
      "https://picsum.photos/seed/gallery7/800/600",
      "https://picsum.photos/seed/gallery8/800/600",
      "https://picsum.photos/seed/gallery9/800/600"
    ]
  },
  {
    id: 4,
    title: "教育平台开发",
    description: "开发了一个在线教育平台，提供各种课程和学习资源",
    category: "教育平台",
    client: "某教育机构",
    year: "2022",
    image: "https://picsum.photos/seed/case4/800/600",
    tags: ["Vue", "教育平台", "在线学习"],
    background: "客户需要一个在线教育平台，提供各种课程和学习资源。",
    solution: "我们采用Vue 3 + Node.js + MongoDB技术栈，开发了一个功能完整的在线教育平台。",
    results: "平台上线后，注册用户突破了5万，课程销量达到了10万份。",
    gallery: [
      "https://picsum.photos/seed/gallery10/800/600",
      "https://picsum.photos/seed/gallery11/800/600",
      "https://picsum.photos/seed/gallery12/800/600"
    ]
  },
  {
    id: 5,
    title: "企业网站建设",
    description: "为客户设计和开发了现代化的企业网站",
    category: "企业网站",
    client: "某创业公司",
    year: "2023",
    image: "https://picsum.photos/seed/case5/800/600",
    tags: ["Vue", "企业网站", "响应式"],
    background: "客户需要一个现代化的企业网站，展示公司形象和产品服务。",
    solution: "我们采用Vue 3 + Vite技术栈，设计和开发了一个现代化的企业网站。",
    results: "网站上线后，客户的品牌知名度提升了50%，咨询量增加了30%。",
    gallery: [
      "https://picsum.photos/seed/gallery13/800/600",
      "https://picsum.photos/seed/gallery14/800/600",
      "https://picsum.photos/seed/gallery15/800/600"
    ]
  },
  {
    id: 6,
    title: "电商小程序开发",
    description: "开发了一款电商小程序，提升了客户的移动端销售业绩",
    category: "电商",
    client: "某电商公司",
    year: "2023",
    image: "https://picsum.photos/seed/case6/800/600",
    tags: ["Vue", "小程序", "电商"],
    background: "客户需要一款电商小程序，提升移动端销售业绩。",
    solution: "我们采用Vue 3 + uni-app技术栈，开发了一款功能完整的电商小程序。",
    results: "小程序上线后，移动端销售额提升了60%，用户复购率达到了30%。",
    gallery: [
      "https://picsum.photos/seed/gallery16/800/600",
      "https://picsum.photos/seed/gallery17/800/600",
      "https://picsum.photos/seed/gallery18/800/600"
    ]
  }
];

// 过滤案例
const filteredCases = computed(() => {
  if (activeCategory.value === 'all') {
    return cases;
  }
  return cases.filter(caseItem => caseItem.category === activeCategory.value);
});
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

// Case Categories
.case-categories {
  padding: var(--spacing-lg) 0;
  background-color: var(--color-white);
  box-shadow: var(--shadow-sm);
  
  .categories-tabs {
    display: flex;
    gap: var(--spacing-md);
    overflow-x: auto;
    padding: var(--spacing-md) 0;
    
    &::-webkit-scrollbar {
      display: none;
    }
  }
  
  .category-tab {
    padding: var(--spacing-sm) var(--spacing-lg);
    background-color: transparent;
    color: var(--color-text-secondary);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    border-radius: var(--radius-full);
    white-space: nowrap;
    transition: all var(--transition-fast);
    
    &:hover {
      color: var(--color-primary);
      background-color: var(--color-primary-lighter);
    }
    
    &.active {
      color: var(--color-white);
      background-color: var(--color-primary);
    }
  }
}

// Case List
.case-list {
  padding: var(--spacing-5xl) 0;
  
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
  }
  
  .case-image {
    position: relative;
    overflow: hidden;
    
    img {
      width: 100%;
      height: 300px;
      object-fit: cover;
      transition: transform var(--transition-slow);
    }
    
    .case-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.8));
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding: var(--spacing-2xl);
      opacity: 0;
      transform: translateY(20px);
      transition: all var(--transition-normal);
      
      .case-overlay-content {
        text-align: center;
        color: var(--color-white);
        
        .overlay-title {
          font-size: var(--font-size-xl);
          font-weight: var(--font-weight-bold);
          margin-bottom: var(--spacing-xs);
        }
        
        .overlay-category {
          font-size: var(--font-size-sm);
          opacity: 0.9;
          margin-bottom: var(--spacing-lg);
        }
      }
    }
    
    &:hover {
      img {
        transform: scale(1.1);
      }
      
      .case-overlay {
        opacity: 1;
        transform: translateY(0);
      }
    }
  }
  
  .case-info {
    padding: var(--spacing-lg);
    
    .case-category {
      display: inline-block;
      padding: var(--spacing-xs) var(--spacing-sm);
      background-color: var(--color-primary-lighter);
      color: var(--color-primary);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-medium);
      border-radius: var(--radius-full);
      margin-bottom: var(--spacing-sm);
    }
    
    .case-title {
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-sm);
      color: var(--color-text-primary);
    }
    
    .case-description {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-md);
    }
    
    .case-tags {
      display: flex;
      gap: var(--spacing-sm);
      
      .tag {
        display: inline-block;
        padding: var(--spacing-xs) var(--spacing-sm);
        background-color: var(--color-gray-100);
        color: var(--color-text-secondary);
        font-size: var(--font-size-xs);
        border-radius: var(--radius-full);
      }
    }
  }
}

// Case Detail
.case-detail {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-gray-50);
  
  .detail-content {
    background-color: var(--color-white);
    border-radius: var(--radius-2xl);
    overflow: hidden;
    box-shadow: var(--shadow-md);
  }
  
  .detail-header {
    padding: var(--spacing-3xl);
    text-align: center;
    
    .detail-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-lg);
      color: var(--color-text-primary);
    }
    
    .detail-meta {
      display: flex;
      justify-content: center;
      gap: var(--spacing-lg);
      
      .meta-item {
        font-size: var(--font-size-base);
        color: var(--color-text-secondary);
        padding: var(--spacing-xs) var(--spacing-sm);
        background-color: var(--color-gray-100);
        border-radius: var(--radius-full);
      }
    }
  }
  
  .detail-image {
    img {
      width: 100%;
      height: auto;
    }
  }
  
  .detail-description {
    padding: var(--spacing-3xl);
    
    .description-title {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-lg);
      color: var(--color-text-primary);
    }
    
    .description-text {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-2xl);
    }
  }
  
  .detail-gallery {
    padding: 0 var(--spacing-3xl) var(--spacing-3xl);
    
    .gallery-title {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-lg);
      color: var(--color-text-primary);
    }
    
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--spacing-lg);
      
      .gallery-item {
        img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          border-radius: var(--radius-lg);
        }
      }
    }
  }
}

// CTA Section
.cta-section {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-primary);
  
  .cta-content {
    text-align: center;
    max-width: 800px;
    margin: 0 auto;
    color: var(--color-white);
    
    .cta-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-lg);
      color: var(--color-white);
    }
    
    .cta-description {
      font-size: var(--font-size-lg);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-2xl);
      opacity: 0.9;
      color: var(--color-white);
    }
    
    .btn {
      &.btn-lg {
        padding: var(--spacing-md) var(--spacing-2xl);
        font-size: var(--font-size-lg);
      }
      
      &.btn-primary {
        background-color: var(--color-white);
        color: var(--color-primary);
        
        &:hover {
          background-color: var(--color-gray-100);
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 1024px) {
  .case-list {
    .cases-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  
  .case-detail {
    .detail-gallery {
      .gallery-grid {
        grid-template-columns: repeat(2, 1fr);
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
  
  .case-list {
    .cases-grid {
      grid-template-columns: 1fr;
    }
  }
  
  .case-detail {
    .detail-header {
      padding: var(--spacing-2xl);
      
      .detail-title {
        font-size: var(--font-size-3xl) !important;
      }
      
      .detail-meta {
        flex-direction: column;
        align-items: center;
        gap: var(--spacing-sm);
      }
    }
    
    .detail-description {
      padding: var(--spacing-2xl);
    }
    
    .detail-gallery {
      padding: 0 var(--spacing-2xl) var(--spacing-2xl);
      
      .gallery-grid {
        grid-template-columns: 1fr;
      }
    }
  }
}
</style>