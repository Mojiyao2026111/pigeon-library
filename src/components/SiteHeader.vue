<script setup>
import { nextTick, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'

/**
 * 顶部导航栏
 * 「首页」「品种百科」「知识百科」都是真正的页面跳转（路由）；
 * 「网站介绍」目前还是首页内的区块，用 /#about 这种「首页 + 锚点」形式。
 * 右上角的搜索按钮会展开一条搜索栏，提交后进入 /search?q=关键词。
 */
const route = useRoute()
const router = useRouter()

const navItems = [
  {
    label: '首页',
    to: '/',
    match: (path, hash) => path === '/' && !hash,
  },
  {
    label: '品种百科',
    to: '/breeds',
    match: (path) => path === '/breeds' || path.startsWith('/breeds/'),
  },
  {
    label: '知识百科',
    to: '/articles',
    match: (path) => path === '/articles' || path.startsWith('/articles/'),
  },
  {
    label: '网站介绍',
    to: '/#about',
    match: (path, hash) => path === '/' && hash === '#about',
  },
]

const menuOpen = ref(false)

/* ---------- 导航栏搜索栏 ---------- */
const searchOpen = ref(false)
const searchKeyword = ref('')
const searchInput = ref(null)

async function toggleSearch() {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    menuOpen.value = false
    await nextTick()
    searchInput.value?.focus()
  }
}

function closeSearch() {
  searchOpen.value = false
}

function submitSearch() {
  const value = searchKeyword.value.trim()
  if (!value) {
    /* 空关键词不跳转，只把光标放回输入框 */
    searchInput.value?.focus()
    return
  }
  router.push({ path: '/search', query: { q: value } })
  searchOpen.value = false
}

function isActive(item) {
  return item.match(route.path, route.hash)
}

/* 手机端：跳转到新页面时收起菜单与搜索栏 */
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
    searchOpen.value = false
  }
)

/* 点击当前页对应的菜单项时网址不变、上面的 watch 不会触发，
 * 所以链接自身也要负责收起菜单，否则菜单会一直挡着页面。 */
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/">
        <span class="brand-mark" aria-hidden="true">鸽</span>
        <span class="brand-text">
          <strong>鸽子资料汇集库</strong>
          <small>专业鸽子百科资料库</small>
        </span>
      </RouterLink>

      <nav
        id="site-nav"
        class="nav"
        :class="{ 'is-open': menuOpen }"
        aria-label="主导航"
      >
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          class="nav-link"
          :class="{ active: isActive(item) }"
          :to="item.to"
          @click="menuOpen = false"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <button
          class="search-toggle"
          type="button"
          :class="{ active: searchOpen || route.path === '/search' }"
          :aria-expanded="searchOpen"
          aria-controls="header-search"
          aria-label="打开全站搜索"
          @click="toggleSearch"
        >
          <AppIcon name="search" :size="18" />
          <span class="search-toggle__text">搜索</span>
        </button>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="site-nav"
          aria-label="展开或收起导航菜单"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="22" />
        </button>
      </div>
    </div>

    <!-- 搜索栏：默认收起，点右上角「搜索」展开 -->
    <div v-if="searchOpen" id="header-search" class="header-search" role="search">
      <div class="container header-search__inner">
        <form class="header-search__form" @submit.prevent="submitSearch">
          <span class="header-search__icon">
            <AppIcon name="search" :size="18" />
          </span>
          <input
            ref="searchInput"
            v-model="searchKeyword"
            class="header-search__input"
            type="search"
            placeholder="搜索品种名称或知识文章"
            aria-label="全站搜索关键词"
            autocomplete="off"
            @keydown.esc="closeSearch"
          />
          <button class="btn btn--primary header-search__btn" type="submit">搜索</button>
          <button
            class="header-search__close"
            type="button"
            aria-label="关闭搜索栏"
            @click="closeSearch"
          >
            <AppIcon name="close" :size="18" />
          </button>
        </form>
        <p class="header-search__hint">同时检索品种资料与知识文章，支持中文、英文与部分关键词。</p>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid var(--line);
  backdrop-filter: saturate(180%) blur(10px);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: var(--header-h);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 9px;
  background: linear-gradient(150deg, #2a6f92, #17465f);
  box-shadow: 0 2px 6px rgba(23, 70, 95, 0.28);
  color: #fff;
  font-size: 20px;
  font-weight: 600;
  line-height: 1;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.brand-text strong {
  font-size: 16.5px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--ink);
}

.brand-text small {
  font-size: 11.5px;
  letter-spacing: 0.4px;
  color: var(--ink-3);
}

.nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link {
  padding: 8px 15px;
  border-radius: 8px;
  font-size: 15px;
  color: var(--ink-2);
  transition: color 0.18s ease, background-color 0.18s ease;
}

.nav-link:hover {
  color: var(--brand);
  background: var(--brand-soft);
}

.nav-link.active {
  color: var(--brand);
  font-weight: 600;
  background: var(--brand-soft);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 40px;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  font-size: 14px;
  color: var(--ink-2);
  transition: color 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;
}

.search-toggle:hover,
.search-toggle.active {
  color: var(--brand);
  border-color: var(--brand-line);
  background: var(--brand-soft);
}

.menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  color: var(--ink-2);
}

.menu-toggle:hover {
  color: var(--brand);
  border-color: var(--brand-line);
}

/* ---------- 展开的搜索栏 ---------- */
.header-search {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 60;
  background: #fff;
  border-bottom: 1px solid var(--line);
  box-shadow: var(--shadow-md);
}

.header-search__inner {
  padding-top: 14px;
  padding-bottom: 14px;
}

.header-search__form {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 720px;
  padding: 5px 6px 5px 14px;
  background: #fff;
  border: 1px solid var(--brand-line);
  border-radius: var(--radius);
}

.header-search__form:focus-within {
  border-color: var(--brand);
  box-shadow: 0 0 0 3px rgba(31, 90, 122, 0.1);
}

.header-search__icon {
  display: flex;
  color: var(--ink-3);
}

.header-search__input {
  flex: 1;
  min-width: 0;
  height: 38px;
  border: 0;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  color: var(--ink);
}

.header-search__input::placeholder {
  color: var(--ink-3);
}

.header-search__input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.header-search__btn {
  height: 36px;
  padding: 0 20px;
}

.header-search__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ink-3);
  transition: color 0.18s ease, background-color 0.18s ease;
}

.header-search__close:hover {
  color: var(--ink);
  background: var(--bg-band);
}

.header-search__hint {
  margin-top: 8px;
  font-size: 12.5px;
  color: var(--ink-3);
}

@media (max-width: 560px) {
  .search-toggle {
    width: 40px;
    padding: 0;
  }

  .search-toggle__text {
    display: none;
  }

  .header-search__hint {
    display: none;
  }
}

@media (max-width: 820px) {
  .header-inner {
    gap: 12px;
  }

  .brand-text small {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .nav {
    position: absolute;
    top: var(--header-h);
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 8px 18px 14px;
    background: #fff;
    border-bottom: 1px solid var(--line);
    box-shadow: var(--shadow-md);
  }

  .nav.is-open {
    display: flex;
  }

  .nav-link {
    padding: 12px 12px;
    font-size: 15.5px;
    border-radius: 8px;
  }
}
</style>
