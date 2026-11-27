<script setup>
/**
 * 详情页里的一个正文章节
 * 统一处理「有内容」和「资料待补充」两种状态，
 * 避免为了凑版面去编造内容。
 */
defineProps({
  index: { type: String, default: '' },
  title: { type: String, required: true },
  paragraphs: { type: Array, default: () => [] },
  emptyText: { type: String, default: '该部分资料待补充。' },
})
</script>

<template>
  <section class="article-section">
    <header class="article-section__head">
      <span v-if="index" class="article-section__index">{{ index }}</span>
      <h2 class="article-section__title">{{ title }}</h2>
    </header>

    <div v-if="paragraphs.length" class="article-section__body">
      <p v-for="(text, i) in paragraphs" :key="i">{{ text }}</p>
    </div>
    <p v-else class="article-section__empty">{{ emptyText }}</p>
  </section>
</template>

<style scoped>
.article-section {
  padding: 26px 0;
  border-top: 1px solid var(--line);
}

.article-section__head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 12px;
}

.article-section__index {
  padding: 1px 7px;
  border: 1px solid var(--brand-line);
  border-radius: 4px;
  background: var(--brand-soft);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.6px;
  color: var(--brand);
}

.article-section__title {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 0.3px;
  color: var(--ink);
}

.article-section__body p {
  font-size: 15px;
  line-height: 1.95;
  color: var(--ink-2);
}

.article-section__body p + p {
  margin-top: 12px;
}

.article-section__empty {
  padding: 14px 16px;
  border: 1px dashed var(--line);
  border-radius: var(--radius-sm);
  background: var(--bg-soft);
  font-size: 13.5px;
  color: var(--ink-3);
}

@media (max-width: 820px) {
  .article-section {
    padding: 22px 0;
  }

  .article-section__title {
    font-size: 17.5px;
  }

  .article-section__body p {
    font-size: 14.5px;
    line-height: 1.9;
  }
}
</style>
