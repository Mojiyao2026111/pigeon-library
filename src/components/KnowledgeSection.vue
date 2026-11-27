<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'
import { getAllArticles, countArticlesByCategory, articleCategoryList } from '../utils/articles'

/**
 * 知识百科
 * 六个方向来自 src/data/knowledge.json（全站唯一的分类来源），
 * 每个方向下面显示该分类已收录的文章数量，点击直接进入筛选后的文章列表。
 */
const allArticles = getAllArticles()

const categories = computed(() =>
  articleCategoryList.map((item) => ({
    ...item,
    count: countArticlesByCategory(allArticles, item.id),
  }))
)
</script>

<template>
  <section id="knowledge" class="section">
    <div class="container">
      <SectionHeading
        eyebrow="知识百科"
        title="养鸽知识体系"
        desc="从入门常识到日常管理，按六个方向整理鸽子饲养与竞翔相关知识。点击任一方向可查看该分类下的文章。"
      />

      <ul class="knowledge-grid">
        <li v-for="item in categories" :key="item.id">
          <RouterLink class="knowledge-card" :to="{ path: '/articles', query: { category: item.id } }">
            <div class="knowledge-card__head">
              <span class="knowledge-card__icon">
                <AppIcon :name="item.icon" :size="20" />
              </span>
              <h3 class="knowledge-card__name">{{ item.name }}</h3>
            </div>
            <p class="knowledge-card__desc">{{ item.desc }}</p>
            <div class="knowledge-card__meta">
              <span>已收录 {{ item.count }} 篇</span>
              <AppIcon name="arrow" :size="15" class="knowledge-card__arrow" />
            </div>
          </RouterLink>
        </li>
      </ul>

      <div class="knowledge-foot">
        <RouterLink class="knowledge-more" to="/articles">
          浏览全部知识文章
          <AppIcon name="arrow" :size="15" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* 固定 3 列，六个方向正好排成两行，视觉上更整齐 */
.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.knowledge-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 22px 22px 18px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-xs);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.knowledge-card:hover {
  border-color: var(--brand-line);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.knowledge-card__head {
  display: flex;
  align-items: center;
  gap: 11px;
}

.knowledge-card__icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex: none;
  border-radius: 8px;
  background: var(--brand-soft);
  color: var(--brand);
}

.knowledge-card__name {
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
}

.knowledge-card__desc {
  flex: 1;
  margin-top: 12px;
  font-size: 13.5px;
  line-height: 1.72;
  color: var(--ink-2);
}

.knowledge-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 16px;
  padding-top: 11px;
  border-top: 1px dashed var(--line);
  font-size: 12.5px;
  color: var(--ink-3);
}

.knowledge-card__arrow {
  opacity: 0.55;
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.knowledge-card:hover .knowledge-card__meta {
  color: var(--brand);
}

.knowledge-card:hover .knowledge-card__arrow {
  opacity: 1;
  transform: translateX(2px);
}

.knowledge-foot {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

.knowledge-more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 18px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  font-size: 14px;
  color: var(--ink-2);
  transition: border-color 0.18s ease, color 0.18s ease, background 0.18s ease;
}

.knowledge-more:hover {
  border-color: var(--brand-line);
  background: var(--brand-soft);
  color: var(--brand);
}

@media (max-width: 900px) {
  .knowledge-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .knowledge-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .knowledge-card {
    padding: 18px 18px 15px;
  }
}
</style>
