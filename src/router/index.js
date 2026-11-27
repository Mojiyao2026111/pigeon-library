import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

/**
 * 路由表：网址 → 页面组件
 * 说明：用 createWebHistory，网址是 /breeds 这种干净形式（不带 #）。
 *      开发服务器已自动支持，刷新不会 404。
 */
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '鸽子资料汇集库 · 专业鸽子百科资料库' },
  },
  {
    path: '/breeds',
    name: 'breed-list',
    component: () => import('../views/BreedListView.vue'),
    meta: { title: '品种百科 · 鸽子资料汇集库' },
  },
  {
    path: '/breeds/:id',
    name: 'breed-detail',
    component: () => import('../views/BreedDetailView.vue'),
    // props: true 表示把网址里的 :id 直接当成组件的 id 参数传进去
    props: true,
    meta: { title: '品种详情 · 鸽子资料汇集库' },
  },
  {
    path: '/articles',
    name: 'article-list',
    component: () => import('../views/ArticleListView.vue'),
    meta: { title: '知识百科 · 鸽子资料汇集库' },
  },
  {
    path: '/articles/:id',
    name: 'article-detail',
    component: () => import('../views/ArticleDetailView.vue'),
    props: true,
    meta: { title: '文章详情 · 鸽子资料汇集库' },
  },
  {
    path: '/search',
    name: 'search',
    component: () => import('../views/SearchView.vue'),
    meta: { title: '全站搜索 · 鸽子资料汇集库' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: '页面不存在 · 鸽子资料汇集库' },
  },
]

const router = createRouter({
  /* base 取构建时注入的 BASE_URL：
     根路径部署（Cloudflare）为 '/'，子路径部署（GitHub Pages 的 /pigeon-library/）随之变化，
     否则路由会把 /pigeon-library/ 当成一个不存在的路径，全站落进 404 兜底。 */
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  /**
   * 切换页面后的滚动位置
   * 1) 浏览器前进/后退：回到原来的位置
   * 2) 网址带 #knowledge 这种锚点：先等页面渲染完，再滚到那个区块
   * 3) 普通跳转：回到顶部
   */
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition

    if (to.hash) {
      return new Promise((resolve) => {
        // 等 220 毫秒，确保目标区块已经出现在页面上
        setTimeout(() => {
          resolve({ el: to.hash, top: 84, behavior: 'smooth' })
        }, 220)
      })
    }

    return { top: 0 }
  },
})

/* 每次跳转后更新浏览器标签页标题 */
router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
