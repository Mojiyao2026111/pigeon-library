<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Breadcrumb from '../components/Breadcrumb.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import ArticleCard from '../components/ArticleCard.vue'
import AppIcon from '../components/AppIcon.vue'
import {
  getAllArticles,
  filterArticlesByCategory,
  getArticleCategoryName,
  countArticlesByCategory,
  isValidArticleCategory,
  articleCategoryList,
} from '../utils/articles'

/**
 * 知识百科列表页（/articles）
 * 和品种列表页保持一致的做法：分类写在网址参数里（?category=health），
 * 刷新页面、复制链接给别人，筛选结果都不会丢。
 */
const route = useRoute()

const allArticles = getAllArticles()

/* 网址里的分类值。
   同一参数重复出现时（?category=health&category=basics），vue-router 会给出数组，
   这种地址不是正常入口，统一当作「没传分类」处理，避免把数组原文显示给用户 */
const queryCategory = computed(() => {
  const value = route.query.category
  return Array.isArray(value) ? '' : String(value ?? '')
})

/* 网址里的分类原值 */
const rawCategory = computed(() => queryCategory.value || 'all')

/* 无效分类（例如 ?category=abc）不能直接显示给用户 */
const invalidCategory = computed(() => !isValidArticleCategory(rawCategory.value))

const activeCategory = computed(() => (invalidCategory.value ? 'all' : rawCategory.value))

const list = computed(() => filterArticlesByCategory(allArticles, activeCategory.value))

const activeCategoryName = computed(() =>
  activeCategory.value === 'all' ? '全部文章' : getArticleCategoryName(activeCategory.value)
)

/* 筛选按钮：全部 + 六个分类，每个都带该分类下的文章数 */
const filterItems = computed(() => [
  { id: 'all', name: '全部文章', count: allArticles.length },
  ...articleCategoryList.map((item) => ({
    id: item.id,
    name: item.name,
    count: countArticlesByCategory(allArticles, item.id),
  })),
])

/* 顶部的资料状态统计，和品种列表页保持同一套口径 */
const stats = computed(() => {
  const count = (status) => allArticles.filter((item) => item.status === status).length
  return [
    { label: '文章总数', value: allArticles.length },
    { label: '正式资料', value: count('verified') },
    { label: '演示资料', value: count('demo') },
    { label: '待核实', value: count('pending') },
  ]
})
</script>

<template>
  <div class="list-page">
    <section class="page-head">
      <div class="container">
        <div class="page-head__topbar">
          <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '知识百科' }]" />
          <RouterLink class="back-link" to="/">
            <AppIcon name="arrow" :size="14" class="back-link__icon" />
            返回首页
          </RouterLink>
        </div>

        <h1 class="page-head__title">鸽子知识百科</h1>
        <p class="page-head__desc">按六个方向整理养鸽知识文章：先选分类，再读条目。每篇文章都会标注资料状态，只有经过来源核对的「正式资料」才适合作为参考引用。</p>

        <ul class="stat-row">
          <li v-for="item in stats" :key="item.label" class="stat">
            <strong class="stat__value">{{ item.value }}</strong>
            <span class="stat__label">{{ item.label }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="container list-body">
      <CategoryFilter
        :active="activeCategory"
        :items="filterItems"
        base-path="/articles"
        aria-label="按分类筛选知识文章"
      />

      <div class="result-bar">
        <p class="result-bar__info">
          共 <strong>{{ list.length }}</strong> 篇 · 当前分类：{{ activeCategoryName }}
          <span v-if="invalidCategory" class="result-bar__warn">
            （网址中的分类「{{ rawCategory }}」不存在，已显示全部文章）
          </span>
        </p>
        <RouterLink
          v-if="activeCategory !== 'all' || invalidCategory"
          class="result-bar__clear"
          to="/articles"
        >
          清除筛选
        </RouterLink>
      </div>

      <div v-if="list.length" class="article-grid">
        <ArticleCard v-for="article in list" :key="article.id" :article="article" />
      </div>

      <div v-else class="empty-state">
        <p class="empty-state__title">该分类下暂无文章</p>
        <p class="empty-state__desc">条目正在整理。可以先查看全部文章，或返回首页浏览其他板块。</p>
        <div class="empty-state__actions">
          <RouterLink class="btn btn--primary" to="/articles">查看全部文章</RouterLink>
          <RouterLink class="btn btn--ghost" to="/">返回首页</RouterLink>
        </div>
      </div>

      <p class="list-note">说明：本页条目分为「正式资料」「待核实」「演示资料」三种状态，请以每条标注为准。标注为「演示资料」的标题与正文均为占位文本，仅用于检查页面版式，不代表真实养鸽知识。健康类内容仅作科普参考，不提供诊断、用药剂量或治疗方案。</p>
    </section>
  </div>
</template>

<style scoped>
.list-page {
  padding-bottom: 64px;
}

.page-head {
  padding: 28px 0 26px;
  background: linear-gradient(180deg, #fbfdfe 0%, #ffffff 100%);
  border-bottom: 1px solid var(--line);
}

.page-head__topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: var(--ink-2);
  transition: color 0.18s ease;
}

.back-link:hover {
  color: var(--brand);
}

.back-link__icon {
  transform: rotate(180deg);
}

.page-head__title {
  margin-top: 14px;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--ink);
}

.page-head__desc {
  max-width: 700px;
  margin-top: 10px;
  font-size: 14.5px;
  line-height: 1.8;
  color: var(--ink-2);
}

.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 96px;
  padding: 10px 16px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: #fff;
}

.stat__value {
  font-size: 19px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--ink);
}

.stat__label {
  font-size: 12px;
  color: var(--ink-3);
}

.list-body {
  padding-top: 30px;
}

.result-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 24px 0 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
  font-size: 13.5px;
  color: var(--ink-2);
}

.result-bar__info strong {
  font-weight: 600;
  color: var(--brand);
}

.result-bar__warn {
  color: #8a6416;
}

.result-bar__clear {
  color: var(--brand);
  border-bottom: 1px dashed var(--brand-line);
}

.result-bar__clear:hover {
  border-bottom-style: solid;
}

/* 固定列数，每一行都排满：3 → 2 → 1 */
.article-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.empty-state {
  padding: 52px 24px;
  border: 1px dashed var(--line);
  border-radius: var(--radius);
  background: var(--bg-soft);
  text-align: center;
}

.empty-state__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
}

.empty-state__desc {
  margin-top: 8px;
  font-size: 13.5px;
  color: var(--ink-2);
}

.empty-state__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;
}

.list-note {
  margin-top: 34px;
  padding: 14px 18px;
  border-left: 3px solid #ecd9b8;
  background: #fdf9f0;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  font-size: 13px;
  line-height: 1.8;
  color: #6f5717;
}

@media (max-width: 1000px) {
  .article-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .page-head__title {
    font-size: 24px;
  }

  .page-head__desc {
    font-size: 13.5px;
  }

  .stat {
    flex: 1 1 calc(50% - 6px);
    min-width: 0;
  }

  .article-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
</style>
