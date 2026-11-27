<script setup>
/**
 * 区块标题（每个板块顶部那一组“小标题 + 大标题 + 说明”）
 * 抽出来是为了让所有板块的标题风格完全一致。
 */
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  desc: { type: String, default: '' },
})
</script>

<template>
  <header class="section-heading">
    <p v-if="eyebrow" class="section-heading__eyebrow">{{ eyebrow }}</p>
    <h2 class="section-heading__title">{{ title }}</h2>
    <p v-if="desc" class="section-heading__desc">{{ desc }}</p>
  </header>
</template>

<style scoped>
.section-heading {
  max-width: 720px;
  margin-bottom: 32px;
}

.section-heading__eyebrow {
  display: inline-block;
  margin-bottom: 10px;
  padding: 2px 10px;
  border: 1px solid var(--brand-line);
  border-radius: 999px;
  background: var(--brand-soft);
  font-size: 12.5px;
  letter-spacing: 0.6px;
  color: var(--brand);
}

.section-heading__title {
  font-size: 26px;
  line-height: 1.35;
  font-weight: 600;
  letter-spacing: 0.3px;
  color: var(--ink);
}

.section-heading__desc {
  margin-top: 10px;
  font-size: 15px;
  color: var(--ink-2);
}

@media (max-width: 820px) {
  .section-heading {
    margin-bottom: 24px;
  }

  .section-heading__title {
    font-size: 21px;
  }

  .section-heading__desc {
    font-size: 14.5px;
  }
}
</style>
