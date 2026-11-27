<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'
import { HOT_KEYWORDS } from '../utils/search'

/**
 * 搜索框（首页 + 搜索结果页共用）
 * 提交后跳转到 /search?q=关键词
 * —— 关键词写在网址里，所以刷新、分享链接、浏览器后退都不会丢。
 */
const props = defineProps({
  /** 初始关键词，搜索结果页把网址里的关键词传进来 */
  initialKeyword: { type: String, default: '' },
  /** 紧凑模式：搜索结果页用，隐藏「常见查询」，减少重复元素 */
  compact: { type: Boolean, default: false },
})

const router = useRouter()
const route = useRoute()

const keyword = ref(props.initialKeyword)
const notice = ref('')

/* 网址里的关键词变了（比如点了浏览器后退），输入框跟着同步 */
watch(
  () => props.initialKeyword,
  (value) => {
    keyword.value = value || ''
    notice.value = ''
  }
)

function goSearch(value) {
  router.push({ path: '/search', query: { q: value } })
}

function submit() {
  const value = keyword.value.trim()
  if (!value) {
    notice.value = '请先输入品种名称或知识关键词。'
    return
  }
  notice.value = ''
  goSearch(value)
}

function useKeyword(word) {
  keyword.value = word
  notice.value = ''
  goSearch(word)
}

function clearKeyword() {
  keyword.value = ''
  notice.value = ''
  /* 已经在搜索结果页时，清除关键词就同时回到「未搜索」状态 */
  if (route.path === '/search') {
    router.replace('/search')
  }
}
</script>

<template>
  <div class="search-box" :class="{ 'search-box--compact': compact }">
    <form class="search-form" role="search" @submit.prevent="submit">
      <label class="sr-only" for="site-search">搜索鸽子品种或知识</label>
      <span class="search-form__icon">
        <AppIcon name="search" :size="19" />
      </span>
      <input
        id="site-search"
        v-model="keyword"
        class="search-form__input"
        type="search"
        placeholder="请输入鸽子品种或知识关键词"
        autocomplete="off"
      />
      <button
        v-if="keyword"
        class="search-form__clear"
        type="button"
        aria-label="清除搜索关键词"
        @click="clearKeyword"
      >
        <AppIcon name="close" :size="15" />
      </button>
      <button class="btn btn--primary search-form__btn" type="submit">搜索</button>
    </form>

    <div v-if="!compact" class="hot-keywords">
      <span class="hot-keywords__label">常见查询</span>
      <button
        v-for="word in HOT_KEYWORDS"
        :key="word"
        class="hot-keywords__item"
        type="button"
        @click="useKeyword(word)"
      >
        {{ word }}
      </button>
    </div>

    <p v-if="notice" class="search-notice" role="status">{{ notice }}</p>
  </div>
</template>

<style scoped>
.search-box {
  width: 100%;
  max-width: 660px;
  margin: 0 auto;
}

.search-box--compact {
  max-width: 100%;
}

.search-form {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 7px 7px 16px;
  background: #fff;
  border: 1px solid var(--brand-line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.search-form:focus-within {
  border-color: var(--brand);
  box-shadow: 0 0 0 3px rgba(31, 90, 122, 0.1), var(--shadow-md);
}

.search-form__icon {
  display: flex;
  color: var(--ink-3);
}

.search-form__input {
  flex: 1;
  min-width: 0;
  height: 44px;
  border: 0;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 15.5px;
  color: var(--ink);
}

.search-form__input::placeholder {
  color: var(--ink-3);
}

/* 去掉浏览器给搜索框加的清除按钮，避免和右侧搜索按钮挤在一起（我们自己画一个） */
.search-form__input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.search-form__clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 50%;
  background: var(--bg-band);
  color: var(--ink-3);
  transition: color 0.18s ease, background-color 0.18s ease;
}

.search-form__clear:hover {
  color: var(--ink);
  background: var(--line);
}

.search-form__btn {
  height: 42px;
  padding: 0 26px;
}

.hot-keywords {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;
  font-size: 13px;
}

.hot-keywords__label {
  color: var(--ink-3);
}

.hot-keywords__item {
  padding: 3px 11px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  color: var(--ink-2);
  transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease;
}

.hot-keywords__item:hover {
  color: var(--brand);
  border-color: var(--brand-line);
  background: var(--brand-soft);
}

.search-notice {
  margin-top: 14px;
  padding: 10px 14px;
  border: 1px solid var(--brand-line);
  border-radius: var(--radius-sm);
  background: var(--brand-soft);
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--brand-dark);
  text-align: left;
}

@media (max-width: 560px) {
  .search-form {
    flex-wrap: wrap;
    padding: 10px;
    gap: 10px;
  }

  .search-form__icon {
    display: none;
  }

  .search-form__input {
    flex: 1 1 calc(100% - 46px);
    height: 38px;
    padding: 0 4px;
  }

  .search-form__clear {
    flex: none;
  }

  .search-form__btn {
    flex: 1 1 100%;
    height: 42px;
  }
}
</style>
