<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <!-- Footer Top -->
        <div class="footer-top">
          <div class="footer-section">
            <h3 class="footer-title">VueShowcase</h3>
            <p class="footer-text">
              专业的Vue展示平台，致力于打造高品质的用户体验和现代化的前端解决方案。
            </p>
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
          
          <div class="footer-section">
            <h4 class="footer-subtitle">快速链接</h4>
            <ul class="footer-links">
              <li><router-link to="/">首页</router-link></li>
              <li><router-link to="/about">关于我们</router-link></li>
              <li><router-link to="/products">产品服务</router-link></li>
              <li><router-link to="/cases">案例展示</router-link></li>
              <li><router-link to="/team">团队介绍</router-link></li>
              <li><router-link to="/contact">联系方式</router-link></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">产品服务</h4>
            <ul class="footer-links">
              <li><a href="#">前端开发</a></li>
              <li><a href="#">UI/UX设计</a></li>
              <li><a href="#">移动应用开发</a></li>
              <li><a href="#">网站建设</a></li>
              <li><a href="#">技术咨询</a></li>
              <li><a href="#">培训服务</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">联系方式</h4>
            <ul class="footer-contacts">
              <li class="contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="contact-icon">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>北京市朝阳区科技园区</span>
              </li>
              <li class="contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="contact-icon">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>+86 10 1234 5678</span>
              </li>
              <li class="contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="contact-icon">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>contact@vueshowcase.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <!-- Footer Bottom -->
        <div class="footer-bottom">
          <div class="footer-copyright">
            <p>&copy; {{ new Date().getFullYear() }} VueShowcase. All rights reserved.</p>
          </div>
          <div class="footer-legal">
            <a href="#">隐私政策</a>
            <a href="#">服务条款</a>
            <a href="#">网站地图</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.footer {
  background-color: var(--color-gray-900);
  color: var(--color-white);
  padding: var(--spacing-4xl) 0 var(--spacing-xl);
}

.footer-content {
  max-width: var(--container-width-xl);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}

.footer-top {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr;
  gap: var(--spacing-3xl);
  margin-bottom: var(--spacing-4xl);
}

.footer-section {
  &:first-child {
    .footer-title {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      margin-bottom: var(--spacing-md);
      color: var(--color-white);
    }
    
    .footer-text {
      color: var(--color-gray-300);
      margin-bottom: var(--spacing-lg);
      line-height: var(--line-height-relaxed);
    }
    
    .social-links {
      display: flex;
      gap: var(--spacing-md);
      
      .social-link {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: var(--radius-full);
        background-color: var(--color-gray-800);
        color: var(--color-gray-400);
        transition: all var(--transition-fast);
        
        &:hover {
          background-color: var(--color-primary);
          color: var(--color-white);
        }
      }
    }
  }
}

.footer-subtitle {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-lg);
  color: var(--color-white);
}

.footer-links {
  list-style: none;
  padding: 0;
  
  li {
    margin-bottom: var(--spacing-sm);
    
    a {
      color: var(--color-gray-300);
      transition: color var(--transition-fast);
      
      &:hover {
        color: var(--color-primary);
      }
    }
  }
}

.footer-contacts {
  list-style: none;
  padding: 0;
  
  .contact-item {
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-md);
    color: var(--color-gray-300);
    line-height: var(--line-height-relaxed);
    
    .contact-icon {
      margin-top: 2px;
      color: var(--color-primary);
      flex-shrink: 0;
    }
  }
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--spacing-xl);
  border-top: 1px solid var(--color-gray-700);
}

.footer-copyright {
  color: var(--color-gray-400);
  
  p {
    margin: 0;
  }
}

.footer-legal {
  display: flex;
  gap: var(--spacing-xl);
  
  a {
    color: var(--color-gray-400);
    font-size: var(--font-size-sm);
    transition: color var(--transition-fast);
    
    &:hover {
      color: var(--color-gray-200);
    }
  }
}

// 响应式设计
@media (max-width: 1024px) {
  .footer-top {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-2xl);
  }
}

@media (max-width: 768px) {
  .footer {
    padding: var(--spacing-2xl) 0 var(--spacing-lg);
  }
  
  .footer-top {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
    margin-bottom: var(--spacing-2xl);
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: var(--spacing-md);
    text-align: center;
  }
  
  .footer-legal {
    justify-content: center;
    gap: var(--spacing-lg);
  }
}
</style>