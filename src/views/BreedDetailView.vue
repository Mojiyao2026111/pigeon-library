<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import Breadcrumb from '../components/Breadcrumb.vue'
import BreedCover from '../components/BreedCover.vue'
import StatusBadge from '../components/StatusBadge.vue'
import BreedArticleSection from '../components/BreedArticleSection.vue'
import AppIcon from '../components/AppIcon.vue'
import { getBreedById, getCategoryNames, getStatusInfo } from '../utils/breeds'
import { cleanText } from '../utils/text'
import imageCredits from '../data/image-credits.json'

/**
 * 品种详情页（/breeds/:id）
 * 章节顺序固定为：名称与图片 → 基本信息 → 起源与历史 → 外观特征
 *                → 品种特点 → 主要用途 → 饲养特点 → 参考资料来源
 */
const props = defineProps({
  id: { type: String, required: true },
})

const breed = computed(() => getBreedById(props.id))
const tags = computed(() => (breed.value ? getCategoryNames(breed.value.categories) : []))
const statusInfo = computed(() => getStatusInfo(breed.value?.status))

/* 封面图的版权署名信息：只对已登记来源的品种显示，未登记的品种不显示 */
const coverCredit = computed(() => (breed.value ? imageCredits[breed.value.id] || null : null))

const infoRows = computed(() => {
  const b = breed.value
  if (!b) return []
  return [
    { label: '中文名称', value: b.nameCn },
    { label: '英文名称', value: b.nameEn },
    { label: '学名', value: b.scientificName },
    { label: '品种分类', value: tags.value.join('、') },
    { label: '资料状态', value: statusInfo.value.label },
  ]
})

const sections = computed(() => {
  const b = breed.value
  if (!b) return []
  return [
    {
      id: 'origin',
      index: '02',
      title: '起源与历史',
      // 数据里 origin（原产地）与 history（选育历程）是两个字段，合并到同一章节展示
      paragraphs: [...(b.origin || []), ...(b.history || [])],
    },
    { id: 'appearance', index: '03', title: '外观特征', paragraphs: b.appearance },
    { id: 'characteristics', index: '04', title: '品种特点', paragraphs: b.characteristics },
    { id: 'purpose', index: '05', title: '主要用途', paragraphs: b.purpose },
    { id: 'feeding', index: '06', title: '饲养特点', paragraphs: b.feeding },
  ]
})

/* 浏览器标签页标题跟着品种名变化；找不到品种时也给出对应标题 */
watchEffect(() => {
  document.title = breed.value
    ? `${breed.value.nameCn} · 鸽子资料汇集库`
    : '未找到该品种 · 鸽子资料汇集库'
})
</script>

<template>
  <div v-if="breed" class="detail">
    <div class="container detail__wrap">
      <!-- 面包屑 + 快捷返回 -->
      <div class="detail__topbar">
        <Breadcrumb
          :items="[
            { label: '首页', to: '/' },
            { label: '品种百科', to: '/breeds' },
            { label: breed.nameCn },
          ]"
        />
        <div class="detail__back">
          <RouterLink class="back-link" to="/breeds">
            <AppIcon name="arrow" :size="14" class="back-link__icon" />
            返回品种列表
          </RouterLink>
          <RouterLink class="back-link" to="/">返回首页</RouterLink>
        </div>
      </div>

      <!-- 状态提示：非正式资料时明确告知 -->
      <p v-if="breed.status !== 'verified'" class="status-notice" :class="'status-notice--' + statusInfo.tone">
        <strong>{{ statusInfo.label }}</strong>
        {{ statusInfo.desc }}。本页内容不能作为品种识别或饲养决策的依据。
      </p>

      <!-- ① 名称与图片 -->
      <header class="detail-head">
        <div class="detail-head__cover-wrap">
          <div class="detail-head__cover">
            <BreedCover
              :src="breed.coverImage"
              :alt="breed.nameCn"
              ratio="4 / 3"
              :width="800"
              :height="500"
            />
          </div>
          <!-- 封面图版权署名：小号低调，三个链接分别指向原文件页与授权条款 -->
          <p v-if="breed.coverImage && coverCredit" class="cover-credit">
            图片：<a :href="coverCredit.sourceUrl" target="_blank" rel="noopener noreferrer">{{ coverCredit.author }}</a>
            · <a :href="coverCredit.licenseUrl" target="_blank" rel="noopener noreferrer">{{ coverCredit.license }}</a>
            · <a :href="coverCredit.sourceUrl" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>
            <span v-if="coverCredit.modified">· 已裁剪缩放并转为 WebP</span>
          </p>
        </div>

        <div class="detail-head__intro">
          <StatusBadge :status="breed.status" />
          <h1 class="detail-head__name">{{ breed.nameCn }}</h1>
          <p class="detail-head__en">{{ breed.nameEn || '英文名称待补充' }}</p>
          <p class="detail-head__summary">{{ breed.summary }}</p>

          <ul v-if="tags.length" class="detail-head__tags">
            <li v-for="tag in tags" :key="tag">{{ tag }}</li>
          </ul>
        </div>
      </header>

      <div class="detail-body">
        <!-- ② 基本信息 -->
        <section class="info-card">
          <header class="info-card__head">
            <span class="info-card__index">01</span>
            <h2 class="info-card__title">基本信息</h2>
          </header>
          <dl class="info-list">
            <div v-for="row in infoRows" :key="row.label" class="info-list__row">
              <dt class="info-list__label">{{ row.label }}</dt>
              <dd class="info-list__value" :class="{ 'is-empty': !row.value }">
                {{ row.value || '待补充' }}
              </dd>
            </div>
          </dl>
        </section>

        <!-- ③ ~ ⑦ 正文各章节 -->
        <BreedArticleSection
          v-for="section in sections"
          :key="section.id"
          :index="section.index"
          :title="section.title"
          :paragraphs="section.paragraphs"
        />

        <!-- ⑧ 参考资料来源 -->
        <section class="source-section">
          <header class="source-section__head">
            <span class="info-card__index">07</span>
            <h2 class="info-card__title">参考资料来源</h2>
          </header>

          <ol v-if="breed.sources && breed.sources.length" class="source-list">
            <li v-for="(src, i) in breed.sources" :key="i" class="source-item">
              <span class="source-item__index">[{{ i + 1 }}]</span>
              <div class="source-item__body">
                <p class="source-item__title">
                  <a v-if="src.url" :href="src.url" target="_blank" rel="noopener noreferrer">
                    {{ src.title }}
                  </a>
                  <span v-else>{{ src.title }}</span>
                </p>
                <p v-if="cleanText(src.publisher)" class="source-item__publisher">{{ src.publisher }}</p>
              </div>
            </li>
          </ol>
          <p v-else class="article-empty">暂无标注的参考来源。正式资料发布时会标注书籍、论文或行业协会出处。</p>
        </section>

        <!-- 底部再次提供返回入口 -->
        <div class="detail-foot">
          <RouterLink class="btn btn--primary" to="/breeds">返回品种列表</RouterLink>
          <RouterLink class="btn btn--ghost" to="/">返回首页</RouterLink>
        </div>
      </div>
    </div>
  </div>

  <!-- 找不到这个品种时 -->
  <div v-else class="container not-found">
    <p class="not-found__code">404</p>
    <h1 class="not-found__title">未找到该品种</h1>
    <p class="not-found__desc">
      网址里的品种编号 <code>{{ id }}</code> 不存在，可能链接有误，或该条目尚未收录。
    </p>
    <div class="not-found__actions">
      <RouterLink class="btn btn--primary" to="/breeds">返回品种列表</RouterLink>
      <RouterLink class="btn btn--ghost" to="/">返回首页</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.detail {
  padding: 26px 0 68px;
}

/* 详情页版心收窄到 900px 并居中：
   正文行长更舒服，也不会在大屏上出现「左侧满、右侧空一大片」的不平衡 */
.detail__wrap.container {
  max-width: 900px;
}

.detail__topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.detail__back {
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
  font-weight: 600;
  margin-right: 4px;
}

/* ① 名称与图片 */
.detail-head {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  gap: 30px;
  align-items: start;
  margin-top: 24px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--line);
}

.detail-head__cover {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

/* 封面 + 署名：作为同一个栅格单元，避免署名单独占一列 */
.detail-head__cover-wrap {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

/* 版权署名保持低视觉干扰：小号、次要灰、下划线极轻 */
.cover-credit {
  margin-top: 8px;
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

.detail-head__intro {
  padding-top: 4px;
}

.detail-head__name {
  margin-top: 12px;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: 1px;
  line-height: 1.35;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.detail-head__en {
  margin-top: 4px;
  font-size: 14px;
  letter-spacing: 0.4px;
  color: var(--ink-3);
  overflow-wrap: anywhere;
}

.detail-head__summary {
  max-width: 620px;
  margin-top: 16px;
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--ink-2);
}

.detail-head__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.detail-head__tags li {
  padding: 3px 11px;
  border: 1px solid var(--brand-line);
  border-radius: 999px;
  background: var(--brand-soft);
  font-size: 12.5px;
  color: var(--brand);
}

/* 正文区 */
.detail-body {
  max-width: 100%;
}

/* 基本信息：不加下边框，否则会和下一节的 border-top 叠成 2px 粗线 */
.info-card {
  padding: 26px 0;
}

.info-card__head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 14px;
}

.info-card__index {
  padding: 1px 7px;
  border: 1px solid var(--brand-line);
  border-radius: 4px;
  background: var(--brand-soft);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.6px;
  color: var(--brand);
}

.info-card__title {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 0.3px;
  color: var(--ink);
}

.info-list {
  display: grid;
  gap: 1px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--line);
  overflow: hidden;
}

.info-list__row {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 14px;
  padding: 11px 16px;
  background: #fff;
}

.info-list__label {
  font-size: 13.5px;
  color: var(--ink-3);
}

.info-list__value {
  font-size: 14px;
  color: var(--ink);
  margin: 0;
  overflow-wrap: anywhere;
}

.info-list__value.is-empty {
  color: var(--ink-3);
}

/* 与上一节之间补一条分隔线，保持 02~07 每一节的分隔节奏一致 */
.source-section {
  padding: 26px 0;
  border-top: 1px solid var(--line);
}

.source-section__head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 14px;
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
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}

.source-item__title {
  color: var(--ink);
  line-height: 1.7;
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
  padding: 14px 16px;
  border: 1px dashed var(--line);
  border-radius: var(--radius-sm);
  background: var(--bg-soft);
  font-size: 13.5px;
  color: var(--ink-3);
}

.detail-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}

/* 找不到品种 */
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
  margin: 12px auto 0;
  max-width: 520px;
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
  .detail {
    padding: 20px 0 48px;
  }

  .detail-head {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 18px;
  }

  .detail-head__name {
    font-size: 24px;
  }

  .detail-head__summary {
    font-size: 14px;
  }

  .info-card__title {
    font-size: 17.5px;
  }

  .info-list__row {
    grid-template-columns: 88px minmax(0, 1fr);
    gap: 10px;
    padding: 10px 14px;
  }

  .detail-foot .btn {
    flex: 1 1 100%;
  }
}
</style>
