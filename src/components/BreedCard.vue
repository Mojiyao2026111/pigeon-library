<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import BreedCover from './BreedCover.vue'
import StatusBadge from './StatusBadge.vue'
import AppIcon from './AppIcon.vue'
import HighlightText from './HighlightText.vue'
import { getCategoryNames } from '../utils/breeds'

/**
 * 品种卡片
 * 首页「推荐品种」、品种列表页、搜索结果页共用这一个组件，保证三处样式一致。
 * 整张卡片是一个链接，点击进入 /breeds/{id} 详情页。
 *
 * keyword / excerpt 是搜索结果页才传的可选参数：
 * 不传时就是普通卡片，原有页面完全不受影响。
 */
const props = defineProps({
  breed: { type: Object, required: true },
  keyword: { type: String, default: '' },
  excerpt: { type: String, default: '' },
})

const tags = computed(() => getCategoryNames(props.breed.categories))
</script>

<template>
  <RouterLink class="breed-card" :to="`/breeds/${breed.id}`">
    <div class="breed-card__cover">
      <BreedCover :src="breed.coverImage" :alt="breed.nameCn" ratio="16 / 10" :width="800" :height="500" />
      <StatusBadge class="breed-card__status" :status="breed.status" />
    </div>

    <div class="breed-card__body">
      <h3 class="breed-card__name">
        <HighlightText :text="breed.nameCn" :keyword="keyword" />
      </h3>
      <p class="breed-card__en">
        <HighlightText :text="breed.nameEn || '英文名待补充'" :keyword="keyword" />
      </p>
      <p class="breed-card__summary">
        <HighlightText :text="breed.summary" :keyword="keyword" />
      </p>

      <p v-if="excerpt" class="breed-card__excerpt">
        <HighlightText :text="excerpt" :keyword="keyword" />
      </p>

      <ul v-if="tags.length" class="breed-card__tags">
        <li v-for="tag in tags" :key="tag">
          <HighlightText :text="tag" :keyword="keyword" />
        </li>
      </ul>
    </div>

    <div class="breed-card__footer">
      <span>查看详情</span>
      <AppIcon name="arrow" :size="15" />
    </div>
  </RouterLink>
</template>

<style scoped>
.breed-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-xs);
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.breed-card:hover {
  border-color: var(--brand-line);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.breed-card__cover {
  position: relative;
}

.breed-card__status {
  position: absolute;
  top: 10px;
  right: 10px;
}

.breed-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 16px 18px 14px;
}

.breed-card__name {
  font-size: 16.5px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--ink);
  overflow-wrap: anywhere;
}

.breed-card__en {
  margin-top: 3px;
  font-size: 12.5px;
  letter-spacing: 0.2px;
  color: var(--ink-3);
  overflow-wrap: anywhere;
}

.breed-card__summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  margin-top: 10px;
  font-size: 13.5px;
  line-height: 1.72;
  color: var(--ink-2);
}

/* 搜索结果里的「命中说明」，只显示两行，避免卡片过高 */
.breed-card__excerpt {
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

.breed-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}

.breed-card__tags li {
  padding: 1px 8px;
  border-radius: 4px;
  background: var(--brand-soft);
  font-size: 11.5px;
  line-height: 1.8;
  color: var(--brand);
}

.breed-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 18px;
  border-top: 1px solid var(--line);
  background: var(--bg-soft);
  font-size: 12.5px;
  color: var(--ink-3);
}

.breed-card:hover .breed-card__footer {
  color: var(--brand);
}

.breed-card__footer :deep(svg) {
  opacity: 0.6;
}
</style>
