<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import SectionHeading from './SectionHeading.vue'
import StatusBadge from './StatusBadge.vue'
import { getAllArticles, getArticleCategoryName, formatDate } from '../utils/articles'
import { getFeaturedBreeds, getCategoryNames } from '../utils/breeds'

/**
 * 最新收录
 * 左侧取最近发布的 3 篇文章，右侧取最近整理的 3 条品种，
 * 都直接读同一份 JSON，所以点进去就是真实的详情页，不再是「待收录」占位。
 */
const columns = computed(() => {
  const articles = getAllArticles().slice(0, 3).map((item) => ({
    id: item.id,
    title: item.title,
    meta: `${formatDate(item.publishDate)} · ${getArticleCategoryName(item.category)}`,
    status: item.status,
    to: `/articles/${item.id}`,
  }))

  const breeds = getFeaturedBreeds(3).map((item) => ({
    id: item.id,
    title: item.nameCn,
    meta: getCategoryNames(item.categories).join('、') || '分类待补充',
    status: item.status,
    to: `/breeds/${item.id}`,
  }))

  return [
    {
      id: 'articles',
      title: '最新收录文章',
      hint: '知识类条目',
      items: articles,
      more: { label: '查看全部文章', to: '/articles' },
      empty: '暂无文章条目。',
    },
    {
      id: 'breeds',
      title: '最新收录品种',
      hint: '品种类条目',
      items: breeds,
      more: { label: '查看全部品种', to: '/breeds' },
      empty: '暂无品种条目。',
    },
  ]
})
</script>

<template>
  <section id="latest" class="section section--soft">
    <div class="container">
      <SectionHeading
        eyebrow="最新收录"
        title="最新收录"
        desc="按整理顺序展示最近入库的文章与品种资料。每条都标注资料状态，正式资料已核对来源。"
      />

      <div class="latest-grid">
        <div v-for="col in columns" :key="col.id" class="latest-panel">
          <header class="latest-panel__head">
            <h3 class="latest-panel__title">{{ col.title }}</h3>
            <span class="latest-panel__hint">{{ col.hint }}</span>
          </header>

          <ul v-if="col.items.length" class="latest-list">
            <li v-for="(item, index) in col.items" :key="item.id" class="latest-item">
              <span class="latest-item__index">{{ String(index + 1).padStart(2, '0') }}</span>
              <div class="latest-item__main">
                <RouterLink class="latest-item__title" :to="item.to">{{ item.title }}</RouterLink>
                <p class="latest-item__meta">{{ item.meta }}</p>
              </div>
              <StatusBadge :status="item.status" />
            </li>
          </ul>
          <p v-else class="latest-panel__empty">{{ col.empty }}</p>

          <div class="latest-panel__foot">
            <RouterLink class="latest-panel__more" :to="col.more.to">
              {{ col.more.label }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.latest-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.latest-panel {
  padding: 22px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-xs);
}

.latest-panel__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
}

.latest-panel__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
}

.latest-panel__hint {
  font-size: 12.5px;
  color: var(--ink-3);
}

.latest-list {
  display: flex;
  flex-direction: column;
}

.latest-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px dashed var(--line);
}

.latest-item__index {
  flex: none;
  width: 22px;
  margin-top: 2px;
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  color: var(--ink-3);
}

.latest-item__main {
  flex: 1;
  min-width: 0;
}

.latest-item__title {
  display: block;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--ink);
  overflow-wrap: anywhere;
  transition: color 0.18s ease;
}

.latest-item__title:hover {
  color: var(--brand);
}

.latest-item__meta {
  margin-top: 3px;
  font-size: 12px;
  color: var(--ink-3);
  overflow-wrap: anywhere;
}

.latest-panel__empty {
  padding: 20px 0;
  font-size: 13.5px;
  color: var(--ink-3);
}

.latest-panel__foot {
  margin-top: 14px;
}

.latest-panel__more {
  font-size: 13px;
  color: var(--brand);
  border-bottom: 1px dashed var(--brand-line);
}

.latest-panel__more:hover {
  border-bottom-style: solid;
}

@media (max-width: 820px) {
  .latest-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .latest-panel {
    padding: 18px;
  }
}

@media (max-width: 420px) {
  .latest-item {
    flex-wrap: wrap;
    gap: 6px 10px;
  }

  .latest-item__main {
    flex: 1 1 60%;
  }
}
</style>
