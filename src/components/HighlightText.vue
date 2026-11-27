<script setup>
import { computed } from 'vue'
import { splitHighlight } from '../utils/highlight'

/**
 * 带关键词高亮的文字
 * 用法：<HighlightText :text="名称" :keyword="搜索词" />
 * 没有关键词时就是普通文字，所以列表页、详情页可以照常用。
 */
const props = defineProps({
  text: { type: String, default: '' },
  keyword: { type: String, default: '' },
})

const parts = computed(() => splitHighlight(props.text, props.keyword))
</script>

<template>
  <span class="hl-text">
    <template v-for="(part, index) in parts" :key="index">
      <mark v-if="part.hit" class="hl-text__mark">{{ part.text }}</mark>
      <template v-else>{{ part.text }}</template>
    </template>
  </span>
</template>

<style scoped>
.hl-text {
  display: inline;
}

/* 用淡黄色底，不改变字色与字重，避免整段看起来像被强调过 */
.hl-text__mark {
  padding: 0 1px;
  background: #fff1b8;
  color: inherit;
  border-radius: 2px;
}
</style>
