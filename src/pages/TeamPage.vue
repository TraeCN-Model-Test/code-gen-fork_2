<template>
  <MainLayout>
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">团队介绍</h1>
          <p class="hero-description">认识我们的专业团队</p>
        </div>
      </div>
    </section>

    <!-- Team Overview -->
    <section class="team-overview">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">我们的团队</h2>
          <p class="section-description">
            由一群充满激情和创造力的专业人士组成
          </p>
        </div>
        <div class="team-stats">
          <div class="stat-item" v-for="stat in stats" :key="stat.id">
            <div class="stat-number">{{ stat.number }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Members -->
    <section class="team-members">
      <div class="container">
        <div class="members-grid">
          <div class="member-card" v-for="member in members" :key="member.id">
            <div class="member-image">
              <img :src="member.avatar" :alt="member.name" class="member-avatar">
              <div class="member-overlay">
                <div class="social-links">
                  <a href="#" class="social-link" aria-label="微信">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  </a>
                  <a href="#" class="social-link" aria-label="微博">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  </a>
                  <a href="#" class="social-link" aria-label="GitHub">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                  <a href="#" class="social-link" aria-label="LinkedIn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div class="member-info">
              <h3 class="member-name">{{ member.name }}</h3>
              <p class="member-position">{{ member.position }}</p>
              <p class="member-description">{{ member.description }}</p>
              <div class="member-skills">
                <span class="skill" v-for="skill in member.skills" :key="skill">{{ skill }}</span>
              </div>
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
          <p class="section-description">
            我们的工作方式和价值观
          </p>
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
            我们正在寻找优秀的人才加入我们的团队
          </p>
          <button class="btn btn-primary btn-lg">查看职位</button>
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
    number: "50+",
    label: "团队成员"
  },
  {
    id: 2,
    number: "5+",
    label: "年平均经验"
  },
  {
    id: 3,
    number: "10+",
    label: "技术专家"
  },
  {
    id: 4,
    number: "500+",
    label: "成功项目"
  }
];

const members = [
  {
    id: 1,
    name: "张三",
    position: "创始人 & CEO",
    description: "拥有10年以上的技术和管理经验，专注于Vue开发和团队建设。",
    avatar: "https://picsum.photos/seed/member1/400/400",
    skills: ["Vue", "Node.js", "团队管理", "产品战略"]
  },
  {
    id: 2,
    name: "李四",
    position: "技术总监",
    description: "资深前端开发工程师，精通Vue、React等现代前端技术。",
    avatar: "https://picsum.photos/seed/member2/400/400",
    skills: ["Vue", "React", "TypeScript", "性能优化"]
  },
  {
    id: 3,
    name: "王五",
    position: "UI/UX设计总监",
    description: "优秀的UI/UX设计师，专注于创造用户友好的产品体验。",
    avatar: "https://picsum.photos/seed/member3/400/400",
    skills: ["UI设计", "UX设计", "Figma", "用户研究"]
  },
  {
    id: 4,
    name: "赵六",
    position: "产品经理",
    description: "经验丰富的产品经理，擅长需求分析和产品规划。",
    avatar: "https://picsum.photos/seed/member4/400/400",
    skills: ["产品规划", "需求分析", "敏捷开发", "用户体验"]
  },
  {
    id: 5,
    name: "孙七",
    position: "前端开发工程师",
    description: "热爱技术的前端开发者，热衷于学习和探索新技术。",
    avatar: "https://picsum.photos/seed/member5/400/400",
    skills: ["Vue", "TypeScript", "Vite", "组件库"]
  },
  {
    id: 6,
    name: "周八",
    position: "后端开发工程师",
    description: "专注于后端开发，擅长Node.js和各种数据库技术。",
    avatar: "https://picsum.photos/seed/member6/400/400",
    skills: ["Node.js", "MongoDB", "Redis", "API设计"]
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

// Team Overview
.team-overview {
  padding: var(--spacing-4xl) 0;
  background-color: var(--color-gray-50);
  
  .section-header {
    text-align: center;
    margin-bottom: var(--spacing-2xl);
    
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
  
  .team-stats {
    display: flex;
    justify-content: center;
    gap: var(--spacing-4xl);
    
    .stat-item {
      text-align: center;
      
      .stat-number {
        font-size: var(--font-size-4xl);
        font-weight: var(--font-weight-bold);
        color: var(--color-primary);
        margin-bottom: var(--spacing-xs);
      }
      
      .stat-label {
        font-size: var(--font-size-base);
        color: var(--color-text-secondary);
        font-weight: var(--font-weight-medium);
      }
    }
  }
}

// Team Members
.team-members {
  padding: var(--spacing-5xl) 0;
  
  .members-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .member-card {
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
  
  .member-image {
    position: relative;
    
    img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      transition: transform var(--transition-slow);
    }
    
    .member-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
      padding: var(--spacing-2xl) var(--spacing-lg) var(--spacing-lg);
      transform: translateY(100%);
      transition: transform var(--transition-normal);
      
      .social-links {
        display: flex;
        gap: var(--spacing-md);
        justify-content: center;
        
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          background-color: var(--color-white);
          color: var(--color-primary);
          transition: all var(--transition-fast);
          
          &:hover {
            background-color: var(--color-primary);
            color: var(--color-white);
            transform: translateY(-2px);
          }
        }
      }
    }
    
    &:hover {
      img {
        transform: scale(1.1);
      }
      
      .member-overlay {
        transform: translateY(0);
      }
    }
  }
  
  .member-info {
    padding: var(--spacing-lg);
    
    .member-name {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-xs);
      color: var(--color-text-primary);
    }
    
    .member-position {
      font-size: var(--font-size-base);
      color: var(--color-primary);
      font-weight: var(--font-weight-medium);
      margin-bottom: var(--spacing-sm);
    }
    
    .member-description {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-lg);
    }
    
    .member-skills {
      display: flex;
      flex-wrap: wrap;
      gap: var(--spacing-sm);
      
      .skill {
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
    text-align: center;
    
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
      margin: 0 auto var(--spacing-lg);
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
  .team-overview {
    .team-stats {
      gap: var(--spacing-2xl);
    }
  }
  
  .team-members {
    .members-grid {
      grid-template-columns: repeat(2, 1fr);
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
  
  .team-overview {
    .team-stats {
      flex-direction: column;
      gap: var(--spacing-lg);
    }
  }
  
  .team-members {
    .members-grid {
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