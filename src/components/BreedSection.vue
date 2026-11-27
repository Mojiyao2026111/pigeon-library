<script setup>
import BreedCard from './BreedCard.vue'
import SectionHeading from './SectionHeading.vue'
import { getFeaturedBreeds } from '../utils/breeds'

/**
 * 推荐品种
 * 现在直接读 breeds.json，和品种列表页是同一份数据，
 * 所以首页卡片点进去就是真实的详情页，不会再出现「首页有卡片、点不进去」的情况。
 * 取数时优先正式资料，演示条目只用来补足版面。
 */
const recommended = getFeaturedBreeds(4)
const hasDemo = recommended.some((item) => item.status === 'demo')
</script>

<template>
  <section id="breeds" class="section section--soft">
    <div class="container">
      <SectionHeading
        eyebrow="推荐品种"
        title="推荐鸽子品种"
        desc="从已收录条目中选取的代表品种，点击卡片可进入品种详情页。"
      />

      <p v-if="hasDemo" class="demo-note">
        <span class="demo-note__tag">状态说明</span>
        <span class="demo-note__text">标注为「演示资料」的卡片是版式测试内容，名称与正文均为占位文本，<strong>不是真实品种资料</strong>；标注为「待核实」的卡片已列出参考来源，但尚未完成来源核对，暂不宜作为识别或饲养的依据。</span>
      </p>

      <div class="breed-grid">
        <BreedCard v-for="breed in recommended" :key="breed.id" :breed="breed" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.demo-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 22px;
  padding: 13px 16px;
  border: 1px solid #ecd9b8;
  border-radius: var(--radius-sm);
  background: #fdf9f0;
  font-size: 13.5px;
  line-height: 1.7;
  color: #6f5717;
}

.demo-note__tag {
  flex: none;
  padding: 1px 8px;
  border-radius: 4px;
  background: #f6e7c8;
  font-size: 12px;
  color: #7a5c14;
}

.demo-note__text {
  min-width: 0;
  overflow-wrap: anywhere;
}

.demo-note strong {
  font-weight: 600;
}

/* 四张卡片固定 4 列，窄屏直接降到 2 列，避免出现「3+1」的孤行 */
.breed-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 1100px) {
  .breed-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .breed-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .demo-note {
    flex-direction: column;
    gap: 8px;
    font-size: 13px;
  }
}
</style>
