<template>
  <MainLayout>
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">关于我们</h1>
          <p class="hero-description">了解我们的公司、文化和价值观</p>
        </div>
      </div>
    </section>

    <!-- Company Introduction -->
    <section class="company-intro">
      <div class="container">
        <div class="intro-content">
          <div class="intro-text">
            <h2 class="section-title">我们是谁</h2>
            <p class="section-description">
              我们是一家专注于Vue开发的技术公司，致力于为客户提供高品质的Web应用解决方案。
              成立于2018年，我们的团队由一群充满激情和创造力的开发者组成，拥有丰富的行业经验。
            </p>
            <p class="section-description">
              我们始终坚持以客户为中心，以技术创新为动力，不断提升服务质量和产品价值。
              我们相信，通过我们的专业能力和不懈努力，可以帮助客户实现业务目标，创造更大的价值。
            </p>
            <div class="company-values">
              <div class="value-item">
                <div class="value-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <div class="value-content">
                  <h3 class="value-title">客户至上</h3>
                  <p class="value-description">我们始终将客户需求放在首位，为客户提供优质的服务和解决方案。</p>
                </div>
              </div>
              <div class="value-item">
                <div class="value-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <div class="value-content">
                  <h3 class="value-title">技术创新</h3>
                  <p class="value-description">我们不断探索和应用新技术，为客户提供更具竞争力的产品和服务。</p>
                </div>
              </div>
              <div class="value-item">
                <div class="value-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <div class="value-content">
                  <h3 class="value-title">诚信务实</h3>
                  <p class="value-description">我们坚持诚信经营，以务实的态度对待每一个项目和客户。</p>
                </div>
              </div>
            </div>
          </div>
          <div class="intro-image">
            <img src="https://picsum.photos/seed/about/600/800" alt="公司介绍" class="company-image">
          </div>
        </div>
      </div>
    </section>

    <!-- Company Statistics -->
    <section class="company-stats">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card" v-for="stat in stats" :key="stat.id">
            <div class="stat-number">{{ stat.number }}</div>
            <div class="stat-label">{{ stat.label }}</div>
            <div class="stat-description">{{ stat.description }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Development History -->
    <section class="development-history">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">发展历程</h2>
          <p class="section-description">我们的成长与进步</p>
        </div>
        <div class="timeline">
          <div class="timeline-item" v-for="item in timeline" :key="item.id" :class="{ 'timeline-item-reverse': item.id % 2 === 0 }">
            <div class="timeline-content">
              <div class="timeline-date">{{ item.year }}</div>
              <h3 class="timeline-title">{{ item.title }}</h3>
              <p class="timeline-description">{{ item.description }}</p>
            </div>
            <div class="timeline-marker"></div>
            <div class="timeline-image">
              <img :src="item.image" :alt="item.title" class="history-image">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Culture -->
    <section class="team-culture">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">团队文化</h2>
          <p class="section-description">我们的工作方式和团队精神</p>
        </div>
        <div class="culture-grid">
          <div class="culture-card" v-for="culture in cultures" :key="culture.id">
            <div class="culture-icon" :style="{ backgroundColor: culture.color + '20' }">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :style="{ color: culture.color }">
                <path :d="culture.icon"></path>
              </svg>
            </div>
            <h3 class="culture-title">{{ culture.title }}</h3>
            <p class="culture-description">{{ culture.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Join Us -->
    <section class="join-us">
      <div class="container">
        <div class="join-content">
          <h2 class="join-title">加入我们</h2>
          <p class="join-description">
            我们正在寻找优秀的人才加入我们的团队，一起创造更美好的未来。
            如果你对Vue开发充满热情，欢迎加入我们！
          </p>
          <button class="btn btn-primary btn-lg">查看招聘职位</button>
        </div>
      </div>
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
// 模拟数据
const stats = [
  {
    id: 1,
    number: "500+",
    label: "成功项目",
    description: "完成了500多个成功的项目"
  },
  {
    id: 2,
    number: "100+",
    label: "满意客户",
    description: "服务了100多家满意客户"
  },
  {
    id: 3,
    number: "50+",
    label: "专业团队",
    description: "拥有50多名专业技术人员"
  },
  {
    id: 4,
    number: "5+",
    label: "行业经验",
    description: "5年以上的行业经验"
  }
];

const timeline = [
  {
    id: 1,
    year: "2018",
    title: "公司成立",
    description: "我们的公司正式成立，开始专注于Vue开发服务",
    image: "https://picsum.photos/seed/history1/400/300"
  },
  {
    id: 2,
    year: "2019",
    title: "团队扩张",
    description: "团队规模扩大到20人，服务客户超过30家",
    image: "https://picsum.photos/seed/history2/400/300"
  },
  {
    id: 3,
    year: "2020",
    title: "技术升级",
    description: "引入最新的技术栈，提升服务质量和效率",
    image: "https://picsum.photos/seed/history3/400/300"
  },
  {
    id: 4,
    year: "2021",
    title: "业务拓展",
    description: "业务范围拓展到移动应用开发和UI/UX设计",
    image: "https://picsum.photos/seed/history4/400/300"
  },
  {
    id: 5,
    year: "2022",
    title: "品牌升级",
    description: "完成品牌升级，提升公司知名度和影响力",
    image: "https://picsum.photos/seed/history5/400/300"
  },
  {
    id: 6,
    year: "2023",
    title: "持续发展",
    description: "继续保持快速发展，服务客户超过100家",
    image: "https://picsum.photos/seed/history6/400/300"
  }
];

const cultures = [
  {
    id: 1,
    title: "开放沟通",
    description: "我们鼓励团队成员之间开放、坦诚的沟通，分享想法和经验。",
    icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
    color: "#3b82f6"
  },
  {
    id: 2,
    title: "协作共赢",
    description: "我们相信团队协作的力量，通过合作实现共赢。",
    icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",
    color: "#10b981"
  },
  {
    id: 3,
    title: "创新精神",
    description: "我们鼓励创新和尝试，不断探索新的技术和解决方案。",
    icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
    color: "#f59e0b"
  },
  {
    id: 4,
    title: "学习成长",
    description: "我们重视团队成员的学习和成长，提供良好的发展空间。",
    icon: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20",
    color: "#8b5cf6"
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

// Company Introduction
.company-intro {
  padding: var(--spacing-5xl) 0;
  
  .intro-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-4xl);
    align-items: center;
  }
  
  .intro-text {
    .section-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-lg);
      color: var(--color-text-primary);
    }
    
    .section-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-lg);
    }
    
    .company-values {
      margin-top: var(--spacing-2xl);
      
      .value-item {
        display: flex;
        gap: var(--spacing-lg);
        margin-bottom: var(--spacing-xl);
        
        .value-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-lg);
          background-color: var(--color-primary-lighter);
          color: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        
        .value-content {
          flex: 1;
          
          .value-title {
            font-size: var(--font-size-lg);
            font-weight: var(--font-weight-semibold);
            margin-bottom: var(--spacing-xs);
            color: var(--color-text-primary);
          }
          
          .value-description {
            color: var(--color-text-secondary);
            font-size: var(--font-size-base);
          }
        }
      }
    }
  }
  
  .intro-image {
    img {
      width: 100%;
      height: auto;
      border-radius: var(--radius-2xl);
      box-shadow: var(--shadow-xl);
    }
  }
}

// Company Statistics
.company-stats {
  padding: var(--spacing-5xl) 0;
  background: linear-gradient(135deg, var(--color-gray-50), var(--color-white));
  
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .stat-card {
    text-align: center;
    padding: var(--spacing-2xl);
    background-color: var(--color-white);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
    
    .stat-number {
      font-size: var(--font-size-5xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-primary);
      margin-bottom: var(--spacing-xs);
    }
    
    .stat-label {
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-primary);
      margin-bottom: var(--spacing-xs);
    }
    
    .stat-description {
      color: var(--color-text-secondary);
      font-size: var(--font-size-base);
    }
  }
}

// Development History
.development-history {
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
  
  .timeline {
    position: relative;
    
    &::before {
      content: '';
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 2px;
      background-color: var(--color-border);
      transform: translateX(-50%);
    }
    
    .timeline-item {
      display: flex;
      align-items: center;
      margin-bottom: var(--spacing-4xl);
      position: relative;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      &.timeline-item-reverse {
        flex-direction: row-reverse;
      }
      
      .timeline-content {
        width: calc(50% - var(--spacing-2xl));
        padding: var(--spacing-2xl);
        background-color: var(--color-white);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-md);
        transition: all var(--transition-normal);
        
        &:hover {
          box-shadow: var(--shadow-xl);
        }
      }
      
      .timeline-marker {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        width: 20px;
        height: 20px;
        border-radius: var(--radius-full);
        background-color: var(--color-primary);
        border: 4px solid var(--color-white);
        box-shadow: 0 0 0 2px var(--color-primary-lighter);
        z-index: 1;
      }
      
      .timeline-image {
        width: calc(50% - var(--spacing-2xl));
        
        img {
          width: 100%;
          height: 300px;
          object-fit: cover;
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
        }
      }
      
      .timeline-date {
        display: inline-block;
        padding: var(--spacing-xs) var(--spacing-sm);
        background-color: var(--color-primary-lighter);
        color: var(--color-primary);
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        border-radius: var(--radius-full);
        margin-bottom: var(--spacing-md);
      }
      
      .timeline-title {
        font-size: var(--font-size-xl);
        font-weight: var(--font-weight-semibold);
        margin-bottom: var(--spacing-sm);
        color: var(--color-text-primary);
      }
      
      .timeline-description {
        color: var(--color-text-secondary);
        line-height: var(--line-height-relaxed);
      }
    }
  }
}

// Team Culture
.team-culture {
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
  
  .culture-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .culture-card {
    padding: var(--spacing-2xl);
    background-color: var(--color-white);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
    
    .culture-icon {
      width: 64px;
      height: 64px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--spacing-lg);
    }
    
    .culture-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-sm);
      color: var(--color-text-primary);
    }
    
    .culture-description {
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
    }
  }
}

// Join Us
.join-us {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-primary);
  
  .join-content {
    text-align: center;
    max-width: 800px;
    margin: 0 auto;
    color: var(--color-white);
    
    .join-title {
      font-size: var(--font-size-4xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-lg);
      color: var(--color-white);
    }
    
    .join-description {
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
  .company-intro {
    .intro-content {
      grid-template-columns: 1fr;
    }
  }
  
  .company-stats {
    .stats-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  
  .development-history {
    .timeline {
      &::before {
        left: 30px;
      }
      
      .timeline-item {
        flex-direction: column !important;
        align-items: flex-start;
        
        .timeline-content {
          width: 100%;
          margin-left: var(--spacing-2xl);
        }
        
        .timeline-marker {
          left: 30px;
          top: 30px;
        }
        
        .timeline-image {
          width: 100%;
          margin-left: var(--spacing-2xl);
          margin-top: var(--spacing-lg);
        }
      }
    }
  }
  
  .team-culture {
    .culture-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

@media (max-width: 768px) {
  .page-hero {
    .hero-title {
      font-size: var(--font-size-4xl) !important;
    }
  }
  
  .company-stats {
    .stats-grid {
      grid-template-columns: 1fr;
    }
  }
  
  .team-culture {
    .culture-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>