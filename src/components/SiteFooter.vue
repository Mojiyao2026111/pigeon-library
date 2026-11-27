<script setup>
import { RouterLink } from 'vue-router'

/**
 * 网站底部：网站介绍 / 资料来源说明 / 版权说明
 * 这些内容属于「全站通用」，所以放在页脚组件里，而不是首页里。
 * 链接用 RouterLink（而不是 #锚点），这样在品种列表、详情页点页脚链接也能正确跳转。
 */
const year = new Date().getFullYear()

const siteLinks = [
  { label: '首页', to: '/' },
  { label: '品种百科', to: '/breeds' },
  { label: '知识百科', to: '/articles' },
  { label: '网站介绍', to: '/#about' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <RouterLink class="footer-brand__link" to="/">
          <span class="footer-brand__mark" aria-hidden="true">鸽</span>
          <span class="footer-brand__name">鸽子资料汇集库</span>
        </RouterLink>
        <p class="footer-brand__desc">面向鸽友开放的专业鸽子百科资料站。整理品种、饲养、育种、训练与健康资料，供鸽友免费查询参考。</p>
        <nav class="footer-links" aria-label="页脚导航">
          <RouterLink v-for="link in siteLinks" :key="link.to" class="footer-link" :to="link.to">
            {{ link.label }}
          </RouterLink>
        </nav>
      </div>

      <div class="footer-col">
        <h3 class="footer-col__title">资料来源说明</h3>
        <p class="footer-col__text">本站资料处于整理与校订过程中。正式条目会尽量标注出处与参考文献；标注为「演示数据」的内容仅用于页面版式展示，不代表真实品种或知识资料。</p>
        <p class="footer-col__text">如发现内容有误，欢迎通过后续开放的反馈渠道指出，我们会核对后修订。</p>
      </div>

      <div class="footer-col">
        <h3 class="footer-col__title">版权说明</h3>
        <p class="footer-col__text">本站原创整理的栏目结构、文字说明与页面设计，版权归本站所有。未经许可，请勿将本站整理内容用于商业用途。</p>
        <p class="footer-col__text">引用本站内容请注明来源「鸽子资料汇集库」。标注为转载的内容，版权归原作者所有。</p>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© {{ year }} 鸽子资料汇集库 · 专业鸽子百科资料库</p>
      <p>本站内容仅供学习与参考，不构成医疗、育种或竞翔决策依据。</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 0;
  padding: 52px 0 28px;
  background: var(--bg-band);
  border-top: 1px solid var(--line);
}

.footer-inner {
  display: grid;
  grid-template-columns: 1.15fr 1fr 1fr;
  gap: 44px;
}

.footer-brand__link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.footer-brand__mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(150deg, #2a6f92, #17465f);
  color: #fff;
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
}

.footer-brand__name {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--ink);
}

.footer-brand__desc {
  margin-top: 14px;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--ink-2);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  margin-top: 16px;
}

.footer-link {
  font-size: 13px;
  color: var(--ink-2);
  transition: color 0.18s ease;
}

.footer-link:hover {
  color: var(--brand);
}

.footer-col__title {
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--ink);
}

.footer-col__text {
  font-size: 13px;
  line-height: 1.85;
  color: var(--ink-2);
}

.footer-col__text + .footer-col__text {
  margin-top: 10px;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 20px;
  margin-top: 40px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
}

.footer-bottom p {
  font-size: 12.5px;
  color: var(--ink-3);
}

@media (max-width: 820px) {
  .site-footer {
    padding: 36px 0 22px;
  }

  .footer-inner {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .footer-bottom {
    margin-top: 26px;
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
