<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import Breadcrumb from '../components/Breadcrumb.vue'
import StatusBadge from '../components/StatusBadge.vue'
import ArticleBody from '../components/ArticleBody.vue'
import BreedCover from '../components/BreedCover.vue'
import AppIcon from '../components/AppIcon.vue'
import { getStatusInfo } from '../utils/breeds'
import { cleanText } from '../utils/text'
import {
  getArticleById,
  getArticleCategoryName,
  getRelatedArticles,
  formatDate,
} from '../utils/articles'
import imageCredits from '../data/image-credits.json'

/**
 * 文章详情页（/articles/:id）
 * 展示顺序按需求排列：
 *   标题与分类 → 摘要 → 正文（含图片）→ 关键词 → 参考来源 → 发布日期
 *   → 相关阅读 → 返回文章列表
 */
const props = defineProps({
  id: { type: String, required: true },
})

const article = computed(() => getArticleById(props.id))
const categoryName = computed(() =>
  article.value ? getArticleCategoryName(article.value.category) : ''
)
const statusInfo = computed(() => getStatusInfo(article.value?.status))
const dateText = computed(() => formatDate(article.value?.publishDate))
const blocks = computed(() => article.value?.content || [])
const related = computed(() => getRelatedArticles(article.value, 3))

/* 封面图的版权署名信息：与品种详情页同一套规则，
   只在 image-credits.json 里登记过的条目才显示，未登记的不渲染署名区域 */
const coverCredit = computed(() => (article.value ? imageCredits[article.value.id] || null : null))

/* 健康类文章额外提示：仅作科普，不构成诊疗建议 */
const isHealth = computed(() => article.value?.category === 'health')

/* 浏览器标签页标题跟着文章标题变化 */
watchEffect(() => {
  document.title = article.value
    ? `${article.value.title} · 鸽子资料汇集库`
    : '未找到该文章 · 鸽子资料汇集库'
})
</script>

<template>
  <div v-if="article" class="article-page">
    <div class="container article-page__wrap">
      <!-- 面包屑 + 返回入口 -->
      <div class="article-page__topbar">
        <Breadcrumb
          :items="[
            { label: '首页', to: '/' },
            { label: '知识百科', to: '/articles' },
            { label: article.title },
          ]"
        />
        <div class="article-page__back">
          <RouterLink class="back-link" to="/articles">
            <AppIcon name="arrow" :size="14" class="back-link__icon" />
            返回文章列表
          </RouterLink>
          <RouterLink class="back-link" to="/">返回首页</RouterLink>
        </div>
      </div>

      <!-- 非正式资料的明确提示 -->
      <p v-if="article.status !== 'verified'" class="status-notice" :class="'status-notice--' + statusInfo.tone">
        <strong>{{ statusInfo.label }}</strong>
        {{ statusInfo.desc }}。本文内容不能作为饲养、育种或健康决策的依据。
      </p>

      <p v-if="isHealth" class="health-notice">
        健康类内容仅作科普参考，本站不提供诊断结论、药物名称、剂量或治疗方案。鸽子出现异常时，请及时咨询执业兽医。
      </p>

      <!-- ① 标题与分类 -->
      <header class="article-head">
        <div class="article-head__meta">
          <RouterLink class="article-head__cat" :to="{ path: '/articles', query: { category: article.category } }">
            {{ categoryName }}
          </RouterLink>
          <StatusBadge :status="article.status" />
        </div>

        <h1 class="article-head__title">{{ article.title }}</h1>

        <p class="article-head__date">
          <span>发布日期</span>
          <time v-if="dateText" :datetime="article.publishDate">{{ dateText }}</time>
          <span v-else>待补充</span>
        </p>

        <!-- ② 摘要（导语） -->
        <p class="article-head__summary">{{ article.summary }}</p>
      </header>

      <!-- 封面图（有图才显示，不用占位图撑高度） -->
      <figure v-if="article.coverImage" class="article-cover">
        <BreedCover :src="article.coverImage" :alt="article.title" ratio="16 / 9" :width="800" :height="450" />
        <!-- 封面版权署名：小号低调，作者与 Wikimedia Commons 指向原文件页，授权名指向协议条款 -->
        <figcaption v-if="coverCredit" class="cover-credit">
          图片：<a :href="coverCredit.sourceUrl" target="_blank" rel="noopener noreferrer">{{ coverCredit.author }}</a>
          · <a :href="coverCredit.licenseUrl" target="_blank" rel="noopener noreferrer">{{ coverCredit.license }}</a>
          · <a :href="coverCredit.sourceUrl" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> <span v-if="coverCredit.processing">· {{ coverCredit.processing }}</span>
        </figcaption>
      </figure>

      <!-- ③ 正文 -->
      <ArticleBody v-if="blocks.length" :blocks="blocks" />
      <p v-else class="article-empty">
        本文正文尚未编写完成，资料整理后会补充。可以先阅读同分类下的其他条目。
      </p>

      <!-- ④ 关键词 -->
      <section v-if="article.tags && article.tags.length" class="article-tags">
        <h2 class="article-block__title">关键词</h2>
        <ul class="article-tags__list">
          <li v-for="tag in article.tags" :key="tag">{{ tag }}</li>
        </ul>
      </section>

      <!-- ⑤ 参考资料来源 -->
      <section class="article-source">
        <h2 class="article-block__title">参考资料来源</h2>
        <ol v-if="article.sources && article.sources.length" class="source-list">
          <li v-for="(src, i) in article.sources" :key="i" class="source-item">
            <span class="source-item__index">[{{ i + 1 }}]</span>
            <div class="source-item__body">
              <p class="source-item__title">
                <a v-if="src.url" :href="src.url" target="_blank" rel="noopener noreferrer">{{ src.title }}</a>
                <span v-else>{{ src.title }}</span>
              </p>
              <p v-if="cleanText(src.publisher)" class="source-item__publisher">{{ src.publisher }}</p>
            </div>
          </li>
        </ol>
        <p v-else class="article-empty">
          暂无标注的参考来源。正式文章发布时会标注书籍、论文或行业协会出处。
        </p>
      </section>

      <!-- ⑥ 相关阅读 -->
      <section v-if="related.length" class="article-related">
        <h2 class="article-block__title">相关阅读</h2>
        <ul class="related-list">
          <li v-for="item in related" :key="item.id" class="related-item">
            <RouterLink class="related-link" :to="`/articles/${item.id}`">
              <span class="related-link__cat">{{ getArticleCategoryName(item.category) }}</span>
              <span class="related-link__title">{{ item.title }}</span>
              <span class="related-link__date">{{ formatDate(item.publishDate) }}</span>
            </RouterLink>
          </li>
        </ul>
      </section>

      <!-- ⑦ 返回导航 -->
      <div class="article-foot">
        <RouterLink class="btn btn--primary" to="/articles">返回文章列表</RouterLink>
        <RouterLink class="btn btn--ghost" to="/">返回首页</RouterLink>
      </div>
    </div>
  </div>

  <!-- 找不到这篇文章 -->
  <div v-else class="container not-found">
    <p class="not-found__code">404</p>
    <h1 class="not-found__title">未找到该文章</h1>
    <p class="not-found__desc">
      网址里的文章编号 <code>{{ id }}</code> 不存在，可能链接有误，或该条目尚未收录。
    </p>
    <div class="not-found__actions">
      <RouterLink class="btn btn--primary" to="/articles">返回文章列表</RouterLink>
      <RouterLink class="btn btn--ghost" to="/">返回首页</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.article-page {
  padding: 26px 0 68px;
}

/* 正文版心与品种详情页保持一致：900px 居中，长文阅读更舒服 */
.article-page__wrap.container {
  max-width: 900px;
}

.article-page__topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.article-page__back {
  display: flex;
  align-items: center;
  gap: 18px;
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

.status-notice {
  margin-top: 18px;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  font-size: 13.5px;
  line-height: 1.75;
}

.status-notice--amber {
  border: 1px solid #ecd9b8;
  background: #fdf9f0;
  color: #6f5717;
}

.status-notice--gray {
  border: 1px solid var(--line);
  background: var(--bg-soft);
  color: var(--ink-2);
}

.status-notice--green {
  border: 1px solid #c6e2d0;
  background: #eef8f1;
  color: #2f7a4d;
}

.status-notice strong {
  margin-right: 4px;
  font-weight: 600;
}

.health-notice {
  margin-top: 10px;
  padding: 12px 16px;
  border: 1px solid var(--brand-line);
  border-left: 3px solid var(--brand);
  border-radius: var(--radius-sm);
  background: var(--brand-soft);
  font-size: 13px;
  line-height: 1.75;
  color: #24556f;
}

/* 标题区 */
.article-head {
  margin-top: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--line);
}

.article-head__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.article-head__cat {
  padding: 2px 10px;
  border: 1px solid var(--brand-line);
  border-radius: 999px;
  background: var(--brand-soft);
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--brand);
  transition: background 0.18s ease, color 0.18s ease;
}

.article-head__cat:hover {
  background: var(--brand);
  border-color: var(--brand);
  color: #fff;
}

.article-head__title {
  margin-top: 14px;
  font-size: 30px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.8px;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.article-head__date {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  font-size: 12.5px;
  color: var(--ink-3);
}

.article-head__date span:first-child {
  padding: 0 6px;
  border: 1px solid var(--line);
  border-radius: 4px;
  background: var(--bg-soft);
  font-size: 11.5px;
  line-height: 18px;
}

.article-head__summary {
  margin-top: 16px;
  padding: 14px 16px;
  border-left: 3px solid var(--brand-line);
  background: var(--bg-soft);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  font-size: 14.5px;
  line-height: 1.9;
  color: var(--ink-2);
  overflow-wrap: anywhere;
}

.article-cover {
  margin-top: 24px;
}

.article-cover :deep(.cover) {
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

/* 版权署名保持低视觉干扰：小号、次要灰、极轻下划线（与品种详情页同一套观感）；
   下方留 12px，避免小字紧贴正文标题 */
.cover-credit {
  margin: 8px 0 12px;
  font-size: 11.5px;
  line-height: 1.65;
  color: var(--ink-3);
  overflow-wrap: anywhere;
}

.cover-credit a {
  color: var(--ink-2);
  border-bottom: 1px solid var(--line);
  transition: color 0.18s ease, border-color 0.18s ease;
}

.cover-credit a:hover {
  color: var(--brand);
  border-bottom-color: var(--brand-line);
}

/* 下方各区块 */
.article-tags,
.article-source,
.article-related {
  margin-top: 30px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.article-block__title {
  margin-bottom: 14px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.3px;
  color: var(--ink);
}

.article-tags__list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.article-tags__list li {
  padding: 3px 11px;
  border: 1px solid var(--brand-line);
  border-radius: 999px;
  background: var(--brand-soft);
  font-size: 12.5px;
  color: var(--brand);
}

.source-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.source-item {
  display: flex;
  gap: 10px;
  font-size: 13.5px;
}

.source-item__index {
  flex: none;
  font-variant-numeric: tabular-nums;
  color: var(--ink-3);
}

.source-item__title {
  line-height: 1.7;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.source-item__title a {
  color: var(--brand);
  border-bottom: 1px solid var(--brand-line);
}

.source-item__publisher {
  margin-top: 2px;
  font-size: 12.5px;
  color: var(--ink-3);
}

.article-empty {
  margin-top: 14px;
  padding: 14px 16px;
  border: 1px dashed var(--line);
  border-radius: var(--radius-sm);
  background: var(--bg-soft);
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--ink-3);
}

.related-list {
  display: flex;
  flex-direction: column;
}

.related-item + .related-item {
  border-top: 1px dashed var(--line);
}

.related-link {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 12px;
  padding: 13px 2px;
  transition: background 0.18s ease;
}

.related-item:first-child .related-link {
  padding-top: 4px;
}

.related-link:hover .related-link__title {
  color: var(--brand);
}

.related-link__cat {
  flex: none;
  padding: 0 7px;
  border-radius: 4px;
  background: var(--brand-soft);
  font-size: 11.5px;
  line-height: 19px;
  color: var(--brand);
}

.related-link__title {
  flex: 1;
  min-width: 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.related-link__date {
  flex: none;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--ink-3);
}

.article-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}

/* 找不到文章 */
.not-found {
  padding: 72px 24px 96px;
  text-align: center;
}

.not-found__code {
  font-size: 13px;
  letter-spacing: 3px;
  color: var(--brand);
}

.not-found__title {
  margin-top: 10px;
  font-size: 26px;
  font-weight: 600;
  color: var(--ink);
}

.not-found__desc {
  max-width: 520px;
  margin: 12px auto 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink-2);
}

.not-found__desc code {
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--bg-band);
  font-size: 13px;
}

.not-found__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 26px;
}

@media (max-width: 820px) {
  .article-page {
    padding: 20px 0 48px;
  }

  .article-page__back {
    gap: 14px;
  }

  .article-head__title {
    font-size: 23px;
  }

  .article-head__summary {
    font-size: 14px;
    padding: 12px 14px;
  }

  .article-block__title {
    font-size: 16px;
  }

  .related-link__date {
    width: 100%;
  }

  .article-foot .btn {
    flex: 1 1 100%;
  }
}
</style>
