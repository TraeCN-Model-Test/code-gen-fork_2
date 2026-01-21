// 滚动触发动画效果

export interface AnimationOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
}

export const animateOnScroll = (selector: string, options?: AnimationOptions) => {
  const elements = document.querySelectorAll(selector);
  
  if (!elements.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: options?.root || null,
    rootMargin: options?.rootMargin || '0px',
    threshold: options?.threshold || 0.1,
  });
  
  elements.forEach(element => {
    observer.observe(element);
  });
};

// 添加全局动画样式
const addAnimationStyles = () => {
  if (document.getElementById('scroll-animation-styles')) return;
  
  const style = document.createElement('style');
  style.id = 'scroll-animation-styles';
  style.textContent = `
    /* 滚动动画基础类 */
    .animate-on-scroll {
      opacity: 0;
      transition: all var(--transition-normal);
    }
    
    .animate-on-scroll.animate {
      opacity: 1;
    }
    
    /* 从下方滑入 */
    .animate-on-scroll.fade-in {
      transform: translateY(30px);
    }
    
    .animate-on-scroll.fade-in.animate {
      transform: translateY(0);
    }
    
    /* 从左侧滑入 */
    .animate-on-scroll.slide-in-left {
      transform: translateX(-30px);
    }
    
    .animate-on-scroll.slide-in-left.animate {
      transform: translateX(0);
    }
    
    /* 从右侧滑入 */
    .animate-on-scroll.slide-in-right {
      transform: translateX(30px);
    }
    
    .animate-on-scroll.slide-in-right.animate {
      transform: translateX(0);
    }
    
    /* 缩放动画 */
    .animate-on-scroll.scale-in {
      transform: scale(0.95);
    }
    
    .animate-on-scroll.scale-in.animate {
      transform: scale(1);
    }
    
    /* 交错动画延迟 */
    .animate-on-scroll:nth-child(1) { transition-delay: 0.1s; }
    .animate-on-scroll:nth-child(2) { transition-delay: 0.2s; }
    .animate-on-scroll:nth-child(3) { transition-delay: 0.3s; }
    .animate-on-scroll:nth-child(4) { transition-delay: 0.4s; }
    .animate-on-scroll:nth-child(5) { transition-delay: 0.5s; }
    .animate-on-scroll:nth-child(6) { transition-delay: 0.6s; }
  `;
  
  document.head.appendChild(style);
};

// 初始化滚动动画
export const initScrollAnimations = () => {
  addAnimationStyles();
  animateOnScroll('.animate-on-scroll');
};