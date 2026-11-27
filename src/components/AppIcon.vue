<script setup>
/**
 * 通用图标组件
 * 用法：<AppIcon name="search" :size="20" />
 * 图标用 SVG 线条画成，自带跟随文字颜色的特性（currentColor）。
 */
defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 20 },
})

/* 每个图标只画“轮廓线”，统一 24×24 的画布 */
const ICONS = {
  search: '<circle cx="11" cy="11" r="7" /><path d="M20.4 20.4 16.2 16.2" />',
  feather:
    '<path d="M20.2 12.2a6 6 0 0 0-8.4-8.4L5 10.5V19h8.5z" /><path d="M16 8 2 22" /><path d="M17.5 15H9" />',
  star: '<path d="m12 2.5 2.9 6.1 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z" />',
  refresh:
    '<path d="M21 4v5h-5" /><path d="M3 20v-5h5" /><path d="M20.4 9a8.5 8.5 0 0 0-14.2-3.1L3 9" /><path d="M3.6 15a8.5 8.5 0 0 0 14.2 3.1L21 15" />',
  layers:
    '<path d="m12 2.5 9.5 4.8L12 12.1 2.5 7.3z" /><path d="m2.5 12.1 9.5 4.8 9.5-4.8" /><path d="m2.5 16.8 9.5 4.8 9.5-4.8" />',
  grid:
    '<rect x="3.5" y="3.5" width="7" height="7" rx="1.4" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.4" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.4" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.4" />',
  book:
    '<path d="M3 4.5h5.5A3.5 3.5 0 0 1 12 8v12a3 3 0 0 0-3-3H3z" /><path d="M21 4.5h-5.5A3.5 3.5 0 0 0 12 8v12a3 3 0 0 1 3-3h6z" />',
  clipboard:
    '<path d="M15.5 4H17a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1.5" /><rect x="8.5" y="2.5" width="7" height="3.5" rx="1.2" /><path d="M8.5 11h7" /><path d="M8.5 15h5" />',
  droplet: '<path d="M12 3.2 6.9 9.6a7.2 7.2 0 1 0 10.2 0z" />',
  sprout:
    '<path d="M12 21V11" /><path d="M7 21h10" /><path d="M12 11C12 7 9 5 4.5 5c0 4 3 6 7.5 6z" /><path d="M12 13c0-3.2 2.2-5.2 6-5.2 0 3.2-2.2 5.2-6 5.2z" />',
  flag:
    '<path d="M4.5 21V4" /><path d="M4.5 4.8c1.2-1 2.6-1.3 4.2-.9 2 .5 3.6 1.4 5.6 1.4 1.4 0 2.6-.4 3.7-1.1v8.6c-1.1.7-2.3 1.1-3.7 1.1-2 0-3.6-.9-5.6-1.4-1.6-.4-3-.1-4.2.9z" />',
  shield:
    '<path d="M12 21.5s7.5-3.6 7.5-9.5V5.4L12 2.5 4.5 5.4v6.6c0 5.9 7.5 9.5 7.5 9.5z" /><path d="m9 11.8 2.2 2.2 4-4.2" />',
  arrow: '<path d="M4.5 12h14" /><path d="m12.5 6 6 6-6 6" />',
  menu: '<path d="M3.5 7h17" /><path d="M3.5 12h17" /><path d="M3.5 17h17" />',
  close: '<path d="m6 6 12 12" /><path d="m18 6-12 12" />',
}
</script>

<template>
  <svg
    class="app-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    v-html="ICONS[name] || ''"
  />
</template>

<style scoped>
.app-icon {
  flex: none;
}
</style>
