<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Breadcrumb from '../components/Breadcrumb.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import BreedCard from '../components/BreedCard.vue'
import {
  getAllBreeds,
  filterBreedsByCategory,
  getCategoryName,
  isValidCategoryId,
  sortBreedsByStatus,
} from '../utils/breeds'

/**
 * 品种列表页（/breeds）
 * 分类筛选放在网址参数里（?category=racing），
 * 所以刷新页面、复制链接给别人，筛选结果都还在。
 */
const route = useRoute()

const allBreeds = getAllBreeds()

/* 网址里传进来的分类值。
   同一个参数重复出现时（?category=racing&category=meat），vue-router 会给出数组，
   这种地址不是正常入口，统一当作「没传分类」处理，避免把数组原文显示给用户 */
const queryCategory = computed(() => {
  const value = route.query.category
  return Array.isArray(value) ? '' : String(value ?? '')
})

/* 网址里传进来的原始分类值 */
const rawCategory = computed(() => queryCategory.value || 'all')

/* 分类是否存在：传了 ?category=abc 这种无效值时不能把 abc 直接显示给用户 */
const invalidCategory = computed(() => !isValidCategoryId(rawCategory.value))

/* 当前选中的分类，无效值回退为 all */
const activeCategory = computed(() => (invalidCategory.value ? 'all' : rawCategory.value))

/* 根据分类筛出要显示的品种；正式资料在前、待核实其次、演示垫底，空占位条目排最后 */
const list = computed(() => sortBreedsByStatus(filterBreedsByCategory(allBreeds, activeCategory.value)))

/* 当前分类的中文名，用于说明文字 */
const activeCategoryName = computed(() =>
  activeCategory.value === 'all' ? '全部品种' : getCategoryName(activeCategory.value)
)

/* 顶部的资料状态统计 */
const stats = computed(() => {
  const count = (status) => allBreeds.filter((item) => item.status === status).length
  return [
    { label: '条目总数', value: allBreeds.length },
    { label: '正式资料', value: count('verified') },
    { label: '演示资料', value: count('demo') },
    { label: '待核实', value: count('pending') },
  ]
})
</script>

<template>
  <div class="list-page">
    <!-- 页头 -->
    <section class="page-head">
      <div class="container">
        <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '品种百科' }]" />

        <h1 class="page-head__title">品种百科</h1>
        <p class="page-head__desc">按分类浏览已收录的鸽子品种资料。每条资料都会标注状态：只有经过来源核对的「正式资料」才适合作为参考引用。</p>

        <ul class="stat-row">
          <li v-for="item in stats" :key="item.label" class="stat">
            <strong class="stat__value">{{ item.value }}</strong>
            <span class="stat__label">{{ item.label }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- 筛选 + 列表 -->
    <section class="container list-body">
      <CategoryFilter :active="activeCategory" />

      <div class="result-bar">
        <p class="result-bar__info">
          共 <strong>{{ list.length }}</strong> 条 · 当前分类：{{ activeCategoryName }}
          <span v-if="invalidCategory" class="result-bar__warn">
            （网址中的分类「{{ rawCategory }}」不存在，已显示全部品种）
          </span>
        </p>
        <RouterLink
          v-if="activeCategory !== 'all' || invalidCategory"
          class="result-bar__clear"
          to="/breeds"
        >
          清除筛选
        </RouterLink>
      </div>

      <div v-if="list.length" class="breed-grid">
        <BreedCard v-for="breed in list" :key="breed.id" :breed="breed" />
      </div>

      <div v-else class="empty-state">
        <p class="empty-state__title">该分类下暂无品种条目</p>
        <p class="empty-state__desc">资料正在整理。可以先查看全部品种，或返回首页浏览其他板块。</p>
        <div class="empty-state__actions">
          <RouterLink class="btn btn--primary" to="/breeds">查看全部品种</RouterLink>
          <RouterLink class="btn btn--ghost" to="/">返回首页</RouterLink>
        </div>
      </div>

      <p class="list-note">说明：本页条目分为「正式资料」「待核实」「演示资料」三种状态，请以每条标注为准。「演示资料」的名称与正文均为占位文本，仅用于检查页面版式，不代表任何真实品种；「待核实」条目尚未完成来源核对，暂不宜作为参考。</p>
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

/* 固定列数，让每一行都排满：4 → 3 → 2 → 1 */
.breed-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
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

@media (max-width: 1100px) {
  .breed-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .breed-grid {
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

  .breed-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
</style>
