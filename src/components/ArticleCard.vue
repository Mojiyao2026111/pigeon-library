<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import BreedCover from './BreedCover.vue'
import StatusBadge from './StatusBadge.vue'
import AppIcon from './AppIcon.vue'
import HighlightText from './HighlightText.vue'
import { getArticleCategoryName, formatDate } from '../utils/articles'

/**
 * 知识文章卡片
 * 列表页、「相关阅读」、搜索结果页共用。
 * 卡片上按需求显示：封面图、资料状态、分类、发布日期、标题、摘要。
 *
 * keyword / excerpt 是搜索结果页才传的可选参数，不传时行为和以前一致。
 */
const props = defineProps({
  article: { type: Object, required: true },
  keyword: { type: String, default: '' },
  excerpt: { type: String, default: '' },
})

const categoryName = computed(() => getArticleCategoryName(props.article.category))
const dateText = computed(() => formatDate(props.article.publishDate))
</script>

<template>
  <RouterLink class="article-card" :to="`/articles/${article.id}`">
    <div class="article-card__cover">
      <BreedCover :src="article.coverImage" :alt="article.title" ratio="16 / 9" :width="800" :height="450" />
      <StatusBadge class="article-card__status" :status="article.status" />
    </div>

    <div class="article-card__body">
      <div class="article-card__meta">
        <span class="article-card__cat">
          <HighlightText :text="categoryName" :keyword="keyword" />
        </span>
        <time v-if="dateText" class="article-card__date" :datetime="article.publishDate">{{ dateText }}</time>
      </div>

      <h3 class="article-card__title">
        <HighlightText :text="article.title" :keyword="keyword" />
      </h3>
      <p class="article-card__summary">
        <HighlightText :text="article.summary" :keyword="keyword" />
      </p>

      <p v-if="excerpt" class="article-card__excerpt">
        <HighlightText :text="excerpt" :keyword="keyword" />
      </p>
    </div>

    <div class="article-card__footer">
      <span>阅读全文</span>
      <AppIcon name="arrow" :size="15" />
    </div>
  </RouterLink>
</template>

<style scoped>
.article-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-xs);
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.article-card:hover {
  border-color: var(--brand-line);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.article-card__cover {
  position: relative;
}

.article-card__status {
  position: absolute;
  top: 10px;
  right: 10px;
}

.article-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 15px 18px 14px;
}

.article-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-bottom: 9px;
  font-size: 12px;
  color: var(--ink-3);
}

.article-card__cat {
  padding: 1px 8px;
  border-radius: 4px;
  background: var(--brand-soft);
  font-size: 11.5px;
  line-height: 1.8;
  color: var(--brand);
}

.article-card__date {
  font-variant-numeric: tabular-nums;
}

.article-card__title {
  font-size: 16.5px;
  font-weight: 600;
  line-height: 1.55;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.article-card__summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  margin-top: 8px;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--ink-2);
}

/* 搜索结果里的「命中说明」，只显示两行，避免卡片过高 */
.article-card__excerpt {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px dashed var(--line);
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--ink-3);
  overflow-wrap: anywhere;
}

.article-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 18px;
  border-top: 1px solid var(--line);
  background: var(--bg-soft);
  font-size: 12.5px;
  color: var(--ink-3);
}

.article-card:hover .article-card__footer {
  color: var(--brand);
}

.article-card__footer :deep(svg) {
  opacity: 0.6;
}
</style>
