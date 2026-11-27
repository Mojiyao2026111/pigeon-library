<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'
import categories from '../data/categories.json'
import { getAllBreeds, countByCategory } from '../utils/breeds'

/**
 * 鸽子品种分类
 * 每张卡片是一个链接，点进去就是筛选好该分类的品种列表页。
 * 数据来自 src/data/categories.json。
 */
const all = getAllBreeds()
</script>

<template>
  <section id="categories" class="section">
    <div class="container">
      <SectionHeading
        eyebrow="品种分类"
        title="鸽子品种分类"
        desc="按主要用途与形态特征划分的五类鸽子，点击任一分类可查看该分类下的品种条目。"
      />

      <ul class="category-grid">
        <li v-for="item in categories" :key="item.id">
          <RouterLink class="category-card" :to="{ path: '/breeds', query: { category: item.id } }">
            <span class="category-card__icon">
              <AppIcon :name="item.icon" :size="22" />
            </span>
            <h3 class="category-card__name">{{ item.name }}</h3>
            <p class="category-card__desc">{{ item.desc }}</p>
            <span class="category-card__meta">
              已收录 {{ countByCategory(all, item.id) }} 条
              <AppIcon name="arrow" :size="13" />
            </span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* 固定 5 列：五个分类正好排成一行，避免用 auto-fit 时出现「4+1」的孤行 */
.category-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
}

.category-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 24px 22px 20px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-xs);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.category-card:hover {
  border-color: var(--brand-line);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.category-card__icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 16px;
  border-radius: 10px;
  background: var(--brand-soft);
  color: var(--brand);
}

.category-card__name {
  font-size: 16.5px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--ink);
}

.category-card__desc {
  flex: 1;
  margin-top: 8px;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--ink-2);
}

.category-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
  font-size: 12.5px;
  color: var(--ink-3);
}

.category-card:hover .category-card__meta {
  color: var(--brand);
}

/* 列数按「整行排满」来定：5 → 3 → 2 → 1，避免最后一行只剩一张卡 */
@media (max-width: 1200px) {
  .category-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* 多列时给说明文字预留两行高度，保证上下两行卡片高度一致、底边对齐 */
@media (min-width: 561px) {
  .category-card__desc {
    min-height: calc(1.7em * 2);
  }
}

@media (max-width: 820px) {
  .category-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .category-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .category-card {
    padding: 18px 18px 16px;
  }
}
</style>
