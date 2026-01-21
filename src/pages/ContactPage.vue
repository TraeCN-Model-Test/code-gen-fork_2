<template>
  <MainLayout>
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">联系方式</h1>
          <p class="hero-description">欢迎随时与我们联系，我们将竭诚为您服务</p>
        </div>
      </div>
    </section>

    <!-- Contact Info -->
    <section class="contact-info">
      <div class="container">
        <div class="info-grid">
          <div class="info-card" v-for="item in contactInfo" :key="item.id">
            <div class="info-icon" :style="{ backgroundColor: item.color + '20' }">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :style="{ color: item.color }">
                <path :d="item.icon"></path>
              </svg>
            </div>
            <div class="info-content">
              <h3 class="info-title">{{ item.title }}</h3>
              <p class="info-text">{{ item.content }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form -->
    <section class="contact-form-section">
      <div class="container">
        <div class="form-content">
          <div class="form-info">
            <h2 class="form-title">发送消息</h2>
            <p class="form-description">
              有任何问题或需求，欢迎填写表单与我们联系，我们将在24小时内回复您。
            </p>
            <div class="form-social">
              <h3 class="social-title">关注我们</h3>
              <div class="social-links">
                <a href="#" class="social-link" aria-label="微信">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" class="social-link" aria-label="微博">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" class="social-link" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
                <a href="#" class="social-link" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <form class="contact-form" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="form-group">
                <label for="name" class="form-label">姓名</label>
                <input type="text" id="name" name="name" class="form-input" placeholder="请输入您的姓名" required>
              </div>
              <div class="form-group">
                <label for="email" class="form-label">邮箱</label>
                <input type="email" id="email" name="email" class="form-input" placeholder="请输入您的邮箱" required>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="phone" class="form-label">电话</label>
                <input type="tel" id="phone" name="phone" class="form-input" placeholder="请输入您的电话">
              </div>
              <div class="form-group">
                <label for="subject" class="form-label">主题</label>
                <select id="subject" name="subject" class="form-input" required>
                  <option value="">请选择主题</option>
                  <option value="咨询">咨询</option>
                  <option value="合作">合作</option>
                  <option value="建议">建议</option>
                  <option value="其他">其他</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label for="message" class="form-label">消息内容</label>
              <textarea id="message" name="message" class="form-textarea" rows="6" placeholder="请输入您的消息内容" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-lg">发送消息</button>
          </form>
        </div>
      </div>
    </section>

    <!-- Map -->
    <section class="map-section">
      <div class="container">
        <div class="map-container">
          <img src="https://picsum.photos/seed/map/1200/600" alt="公司位置" class="map-image">
        </div>
      </div>
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
// 模拟数据
const contactInfo = [
  {
    id: 1,
    title: "公司地址",
    content: "北京市朝阳区科技园区88号",
    icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z",
    color: "#3b82f6"
  },
  {
    id: 2,
    title: "联系电话",
    content: "+86 10 1234 5678",
    icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
    color: "#10b981"
  },
  {
    id: 3,
    title: "联系邮箱",
    content: "contact@vueshowcase.com",
    icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
    color: "#f59e0b"
  },
  {
    id: 4,
    title: "工作时间",
    content: "周一至周五 9:00-18:00",
    icon: "M12 2v4m6.364.89l-1.414-1.414M21 12h-4m-6.364.89l1.414-1.414M3 12h4m6.364-.89l-1.414 1.414M12 18v4m-6.364-.89l1.414 1.414",
    color: "#8b5cf6"
  }
];

// 表单提交处理
const submitForm = () => {
  // 这里可以添加表单提交逻辑
  console.log('表单提交成功');
};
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

// Contact Info
.contact-info {
  padding: var(--spacing-4xl) 0;
  background-color: var(--color-gray-50);
  
  .info-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-2xl);
  }
  
  .info-card {
    display: flex;
    gap: var(--spacing-lg);
    align-items: center;
    padding: var(--spacing-2xl);
    background-color: var(--color-white);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    
    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }
  }
  
  .info-icon {
    width: 64px;
    height: 64px;
    border-radius: var(--radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  
  .info-content {
    .info-title {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-semibold);
      margin-bottom: var(--spacing-xs);
      color: var(--color-text-primary);
    }
    
    .info-text {
      font-size: var(--font-size-base);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
    }
  }
}

// Contact Form
.contact-form-section {
  padding: var(--spacing-5xl) 0;
  
  .form-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-3xl);
    align-items: start;
  }
  
  .form-info {
    .form-title {
      font-size: var(--font-size-3xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-lg);
      color: var(--color-text-primary);
    }
    
    .form-description {
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      margin-bottom: var(--spacing-2xl);
    }
    
    .form-social {
      .social-title {
        font-size: var(--font-size-xl);
        font-weight: var(--font-weight-semibold);
        margin-bottom: var(--spacing-lg);
        color: var(--color-text-primary);
      }
      
      .social-links {
        display: flex;
        gap: var(--spacing-md);
        
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: var(--radius-full);
          background-color: var(--color-gray-100);
          color: var(--color-text-secondary);
          transition: all var(--transition-fast);
          
          &:hover {
            background-color: var(--color-primary);
            color: var(--color-white);
            transform: translateY(-2px);
          }
        }
      }
    }
  }
  
  .contact-form {
    background-color: var(--color-white);
    padding: var(--spacing-2xl);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-md);
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--spacing-lg);
      margin-bottom: var(--spacing-lg);
    }
    
    .form-group {
      margin-bottom: var(--spacing-lg);
      
      &:last-child {
        margin-bottom: var(--spacing-2xl);
      }
    }
    
    .form-label {
      display: block;
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-medium);
      color: var(--color-text-primary);
      margin-bottom: var(--spacing-sm);
    }
    
    .form-input,
    .form-textarea {
      width: 100%;
      padding: var(--spacing-sm) var(--spacing-md);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      font-size: var(--font-size-base);
      color: var(--color-text-primary);
      background-color: var(--color-bg-primary);
      transition: all var(--transition-fast);
      
      &:focus {
        outline: none;
        border-color: var(--color-primary);
        box-shadow: 0 0 0 3px var(--color-primary-lighter);
      }
      
      &::placeholder {
        color: var(--color-text-tertiary);
      }
    }
    
    .form-textarea {
      resize: vertical;
    }
  }
}

// Map
.map-section {
  padding: var(--spacing-5xl) 0;
  background-color: var(--color-gray-50);
  
  .map-container {
    border-radius: var(--radius-2xl);
    overflow: hidden;
    box-shadow: var(--shadow-lg);
    
    .map-image {
      width: 100%;
      height: auto;
    }
  }
}

// 响应式设计
@media (max-width: 1024px) {
  .contact-info {
    .info-grid {
      grid-template-columns: 1fr;
    }
  }
  
  .contact-form-section {
    .form-content {
      grid-template-columns: 1fr;
    }
    
    .contact-form {
      .form-row {
        grid-template-columns: 1fr;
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
  
  .contact-info {
    .info-card {
      padding: var(--spacing-xl);
    }
  }
  
  .contact-form-section {
    .contact-form {
      padding: var(--spacing-xl);
    }
  }
}
</style>