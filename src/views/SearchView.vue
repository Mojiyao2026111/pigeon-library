<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import Breadcrumb from '../components/Breadcrumb.vue'
import SearchBox from '../components/SearchBox.vue'
import BreedCard from '../components/BreedCard.vue'
import ArticleCard from '../components/ArticleCard.vue'
import AppIcon from '../components/AppIcon.vue'
import { searchAll } from '../utils/search'

/**
 * 全站搜索结果页（/search?q=关键词）
 * 关键词放在网址里，所以刷新、分享、浏览器后退都不会丢。
 * 页面只负责展示，匹配规则全部在 utils/search.js。
 */
const route = useRoute()
const router = useRouter()

/* 网址里的关键词，去掉首尾空格 */
const keyword = computed(() => String(route.query.q || '').trim())

/* 搜索结果：品种 + 文章 */
const result = computed(() => searchAll(keyword.value))

const breedCount = computed(() => result.value.breeds.length)
const articleCount = computed(() => result.value.articles.length)

/* 浏览器标签页标题跟着关键词变化 */
watchEffect(() => {
  document.title = keyword.value
    ? `搜索「${keyword.value}」 · 鸽子资料汇集库`
    : '全站搜索 · 鸽子资料汇集库'
})

function clearSearch() {
  router.replace('/search')
}
</script>

<template>
  <div class="search-page">
    <!-- 页头：标题 + 搜索框 + 当前关键词 -->
    <section class="page-head">
      <div class="container">
        <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '全站搜索' }]" />

        <h1 class="page-head__title">全站搜索</h1>
        <p class="page-head__desc">
          同时检索鸽子品种资料与知识文章。支持中文、英文与部分关键词，英文不区分大小写。
        </p>

        <div class="page-head__search">
          <SearchBox :initial-keyword="keyword" compact />
        </div>

        <div v-if="keyword" class="keyword-bar">
          <span class="keyword-bar__label">当前关键词</span>
          <strong class="keyword-bar__word">{{ keyword }}</strong>
          <button class="keyword-bar__clear" type="button" @click="clearSearch">
            清除
          </button>
        </div>
      </div>
    </section>

    <section class="container search-body">
      <!-- ① 没有关键词：不执行搜索，只给指引 -->
      <div v-if="!keyword" class="hint-panel">
        <span class="hint-panel__icon">
          <AppIcon name="search" :size="24" />
        </span>
        <p class="hint-panel__title">请输入关键词开始搜索</p>
        <p class="hint-panel__desc">
          可以输入品种名称（中英文均可）、品种分类，或知识文章的主题、标签。
          例如「信鸽」「观赏鸽」「饲养管理」。
        </p>
        <div class="hint-panel__links">
          <RouterLink class="btn btn--ghost" to="/breeds">浏览品种百科</RouterLink>
          <RouterLink class="btn btn--ghost" to="/articles">浏览知识百科</RouterLink>
        </div>
      </div>

      <!-- ② 搜了但一条都没有 -->
      <div v-else-if="result.total === 0" class="empty-state">
        <p class="empty-state__title">未找到与「{{ keyword }}」相关的内容</p>
        <p class="empty-state__desc">
          可以试试更短的关键词、换个说法，或检查有没有错别字。
        </p>
        <p class="empty-state__note">
          说明：本站资料分为「正式资料」「待核实」「演示资料」三种状态，请以结果中的状态标注为准。
          「演示资料」的名称是占位文本（如「示例品种 01」），因此搜不到对应的真实品种名。
        </p>
        <div class="empty-state__actions">
          <RouterLink class="btn btn--primary" to="/breeds">查看全部品种</RouterLink>
          <RouterLink class="btn btn--ghost" to="/articles">查看全部文章</RouterLink>
        </div>
      </div>

      <!-- ③ 有结果：品种 / 文章 两块分开显示 -->
      <template v-else>
        <p class="summary-line">
          共找到 <strong>{{ result.total }}</strong> 条与「{{ keyword }}」相关的结果：
          品种资料 <strong>{{ breedCount }}</strong> 条，知识文章 <strong>{{ articleCount }}</strong> 篇。
        </p>

        <!-- A. 品种资料 -->
        <section class="result-block">
          <header class="result-head">
            <h2 class="result-head__title">品种资料</h2>
            <span class="result-head__count">{{ breedCount }} 条</span>
          </header>

          <div v-if="breedCount" class="grid grid--breeds">
            <BreedCard
              v-for="row in result.breeds"
              :key="row.breed.id"
              :breed="row.breed"
              :keyword="keyword"
              :excerpt="row.excerpt"
            />
          </div>

          <p v-else class="block-empty">
            品种资料中没有匹配内容。可以
            <RouterLink to="/breeds">浏览全部品种</RouterLink>。
          </p>
        </section>

        <!-- B. 知识文章 -->
        <section class="result-block">
          <header class="result-head">
            <h2 class="result-head__title">知识文章</h2>
            <span class="result-head__count">{{ articleCount }} 篇</span>
          </header>

          <div v-if="articleCount" class="grid grid--articles">
            <ArticleCard
              v-for="row in result.articles"
              :key="row.article.id"
              :article="row.article"
              :keyword="keyword"
              :excerpt="row.excerpt"
            />
          </div>

          <p v-else class="block-empty">
            知识文章中没有匹配内容。可以
            <RouterLink to="/articles">浏览全部文章</RouterLink>。
          </p>
        </section>

        <p class="demo-note">
          说明：搜索结果显示的是资料的原始状态。标注为「演示资料」「待核实」的条目，
          其名称与内容均为占位文本，不能作为品种识别或饲养决策的依据。
        </p>
      </template>
    </section>
  </div>
</template>

<style scoped>
.search-page {
  padding-bottom: 64px;
}

.page-head {
  padding: 28px 0 24px;
  background: linear-gradient(180deg, #fbfdfe 0%, #ffffff 100%);
  border-bottom: 1px solid var(--line);
}

.page-head__title {
  margin-top: 14px;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--ink);
}

.page-head__desc {
  max-width: 680px;
  margin-top: 10px;
  font-size: 14.5px;
  line-height: 1.8;
  color: var(--ink-2);
}

.page-head__search {
  max-width: 660px;
  margin-top: 20px;
}

.keyword-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  font-size: 13.5px;
}

.keyword-bar__label {
  color: var(--ink-3);
}

.keyword-bar__word {
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--brand-soft);
  font-weight: 600;
  color: var(--brand);
  overflow-wrap: anywhere;
}

.keyword-bar__clear {
  padding: 2px 4px;
  border: 0;
  background: transparent;
  font-size: 13px;
  color: var(--ink-3);
  border-bottom: 1px dashed var(--line);
}

.keyword-bar__clear:hover {
  color: var(--brand);
  border-bottom-color: var(--brand-line);
}

.search-body {
  padding-top: 28px;
}

.summary-line {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
  font-size: 14px;
  color: var(--ink-2);
}

.summary-line strong {
  font-weight: 600;
  color: var(--brand);
}

.result-block {
  margin-top: 34px;
}

.result-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.result-head__title {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--ink);
}

.result-head__count {
  padding: 1px 9px;
  border-radius: 999px;
  background: var(--brand-soft);
  font-size: 12px;
  line-height: 1.9;
  color: var(--brand);
  font-variant-numeric: tabular-nums;
}

.grid {
  display: grid;
  gap: 20px;
}

/* 固定列数，避免最后一行只剩一张卡造成大片空白 */
.grid--breeds {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.grid--articles {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.block-empty {
  padding: 22px 20px;
  border: 1px dashed var(--line);
  border-radius: var(--radius);
  background: var(--bg-soft);
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--ink-2);
}

.block-empty a {
  color: var(--brand);
  border-bottom: 1px dashed var(--brand-line);
}

.block-empty a:hover {
  border-bottom-style: solid;
}

.hint-panel {
  padding: 54px 24px;
  border: 1px dashed var(--line);
  border-radius: var(--radius);
  background: var(--bg-soft);
  text-align: center;
}

.hint-panel__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #fff;
  border: 1px solid var(--line);
  color: var(--ink-3);
}

.hint-panel__title {
  margin-top: 16px;
  font-size: 16.5px;
  font-weight: 600;
  color: var(--ink);
}

.hint-panel__desc {
  max-width: 520px;
  margin: 10px auto 0;
  font-size: 13.5px;
  line-height: 1.85;
  color: var(--ink-2);
}

.hint-panel__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 22px;
}

.empty-state {
  padding: 52px 24px;
  border: 1px dashed var(--line);
  border-radius: var(--radius);
  background: var(--bg-soft);
  text-align: center;
}

.empty-state__title {
  font-size: 17px;
  font-weight: 600;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.empty-state__desc {
  margin-top: 8px;
  font-size: 13.5px;
  color: var(--ink-2);
}

.empty-state__note {
  max-width: 580px;
  margin: 16px auto 0;
  padding: 12px 16px;
  border-left: 3px solid #ecd9b8;
  background: #fdf9f0;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  font-size: 12.5px;
  line-height: 1.8;
  color: #6f5717;
  text-align: left;
}

.empty-state__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 22px;
}

.demo-note {
  margin-top: 36px;
  padding: 14px 18px;
  border-left: 3px solid #ecd9b8;
  background: #fdf9f0;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  font-size: 13px;
  line-height: 1.8;
  color: #6f5717;
}

@media (max-width: 1100px) {
  .grid--breeds {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .grid--articles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .grid--breeds {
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

  .grid--breeds,
  .grid--articles {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .result-block {
    margin-top: 28px;
  }

  .hint-panel,
  .empty-state {
    padding: 38px 18px;
  }
}
</style>
