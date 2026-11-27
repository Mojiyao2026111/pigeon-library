<script setup>
import { RouterView } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div id="top" class="app-shell">
    <SiteHeader />

    <main class="app-main">
      <!-- 路由出口：首页 / 品种列表 / 品种详情 都显示在这里 -->
      <RouterView />
    </main>

    <SiteFooter />
  </div>
</template>
