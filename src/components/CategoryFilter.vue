<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { categoryList, getAllBreeds, countByCategory } from '../utils/breeds'

/**
 * 分类筛选条
 * 每个按钮其实是一个链接：/breeds?category=racing
 * 用链接而不是按钮，好处是网址里带着分类，刷新、分享都不会丢筛选状态。
 *
 * 品种百科和知识百科共用这一个组件：
 * 不传 items 时自动使用品种分类；知识百科把文章筛选项从外部传进来。
 * 这样两处的按钮样式、悬停效果完全一致。
 */
const props = defineProps({
  active: { type: String, default: 'all' },
  /* 外部传入的筛选项：[{ id, name, count }]，id 为 'all' 表示全部 */
  items: { type: Array, default: null },
  /* 点击后跳转到哪个页面 */
  basePath: { type: String, default: '/breeds' },
  /* 读屏软件用的说明文字 */
  ariaLabel: { type: String, default: '按分类筛选品种' },
})

/* 没传 items 时，按品种分类自动生成 */
const breedItems = computed(() => {
  const all = getAllBreeds()
  return [
    { id: 'all', name: '全部品种', count: all.length },
    ...categoryList.map((item) => ({
      id: item.id,
      name: item.name,
      count: countByCategory(all, item.id),
    })),
  ]
})

const list = computed(() => props.items || breedItems.value)

function toOf(id) {
  return id === 'all' ? props.basePath : { path: props.basePath, query: { category: id } }
}
</script>

<template>
  <div class="filter" role="group" :aria-label="ariaLabel">
    <RouterLink
      v-for="item in list"
      :key="item.id"
      class="filter__chip"
      :class="{ 'is-active': active === item.id }"
      :to="toOf(item.id)"
    >
      {{ item.name }}
      <span class="filter__count">{{ item.count }}</span>
    </RouterLink>
  </div>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filter__chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 15px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  font-size: 14px;
  color: var(--ink-2);
  transition: border-color 0.18s ease, color 0.18s ease, background 0.18s ease;
}

.filter__chip:hover {
  border-color: var(--brand-line);
  color: var(--brand);
  background: var(--brand-soft);
}

.filter__chip.is-active {
  border-color: var(--brand);
  background: var(--brand);
  color: #fff;
}

.filter__count {
  min-width: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--bg-band);
  font-size: 11.5px;
  line-height: 17px;
  text-align: center;
  color: var(--ink-3);
}

.filter__chip.is-active .filter__count {
  background: rgba(255, 255, 255, 0.22);
  color: #fff;
}

@media (max-width: 560px) {
  .filter {
    gap: 8px;
  }

  .filter__chip {
    padding: 6px 12px;
    font-size: 13px;
  }
}
</style>
