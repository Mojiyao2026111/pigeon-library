<script setup>
import { RouterLink } from 'vue-router'

/**
 * 面包屑导航
 * items 格式：[{ label: '首页', to: '/' }, { label: '当前页（无 to 表示不可点）' }]
 */
defineProps({
  items: { type: Array, required: true },
})
</script>

<template>
  <nav class="crumb" aria-label="面包屑导航">
    <template v-for="(item, index) in items" :key="index">
      <RouterLink v-if="item.to" class="crumb__link" :to="item.to">
        {{ item.label }}
      </RouterLink>
      <span v-else class="crumb__current">{{ item.label }}</span>
      <span v-if="index < items.length - 1" class="crumb__sep">/</span>
    </template>
  </nav>
</template>

<style scoped>
.crumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ink-3);
}

.crumb__link {
  color: var(--ink-3);
  transition: color 0.18s ease;
}

.crumb__link:hover {
  color: var(--brand);
}

.crumb__current {
  color: var(--ink-2);
}

.crumb__sep {
  color: var(--line);
}
</style>
