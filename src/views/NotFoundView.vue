<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="container nf">
    <p class="nf__code">404</p>
    <h1 class="nf__title">页面不存在</h1>
    <p class="nf__desc">
      你访问的网址没有对应的页面。可能是链接输入有误，或该内容尚未上线。
    </p>
    <div class="nf__actions">
      <RouterLink class="btn btn--primary" to="/breeds">去看看品种百科</RouterLink>
      <RouterLink class="btn btn--ghost" to="/">返回首页</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.nf {
  padding: 88px 24px 110px;
  text-align: center;
}

.nf__code {
  font-size: 13px;
  letter-spacing: 3px;
  color: var(--brand);
}

.nf__title {
  margin-top: 10px;
  font-size: 26px;
  font-weight: 600;
  color: var(--ink);
}

.nf__desc {
  max-width: 480px;
  margin: 12px auto 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink-2);
}

.nf__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 26px;
}
</style>
