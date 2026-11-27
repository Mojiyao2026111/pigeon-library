/**
 * 知识文章的读取与整理工具
 * ------------------------------------------------------------
 * 页面不直接读 articles.json，而是通过这里的方法取数据。
 * 分类名称统一从 knowledge.json 读取，所以以后要改名、加分类，
 * 只要改那一个文件，列表页、详情页、首页会一起跟着变。
 */
import articles from '../data/articles.json'
import knowledge from '../data/knowledge.json'

/* 分类 id → 中文名，例如 nutrition → 营养与喂养 */
export const articleCategoryMap = Object.fromEntries(
  knowledge.map((item) => [item.id, item.name])
)

/* 分类列表（带图标与说明），筛选按钮和首页卡片共用 */
export const articleCategoryList = knowledge

export function getArticleCategoryName(id) {
  return articleCategoryMap[id] || id
}

/* 判断网址里传进来的分类是否真实存在（防止 ?category=abc 这类无效值显示给用户） */
export function isValidArticleCategory(id) {
  if (!id || id === 'all') return true
  return Object.prototype.hasOwnProperty.call(articleCategoryMap, id)
}

/* 全部文章，按发布日期从新到旧排好 */
const sortedArticles = [...articles].sort((a, b) =>
  String(b.publishDate || '').localeCompare(String(a.publishDate || ''))
)

export function getAllArticles() {
  return sortedArticles
}

/* 按 id 取单篇文章，找不到返回 undefined */
export function getArticleById(id) {
  return articles.find((item) => item.id === id)
}

/* 按分类筛选；categoryId 为空或 'all' 时返回全部 */
export function filterArticlesByCategory(list, categoryId) {
  if (!categoryId || categoryId === 'all') return list
  return list.filter((item) => item.category === categoryId)
}

/* 统计某个分类下的文章数量 */
export function countArticlesByCategory(list, categoryId) {
  return filterArticlesByCategory(list, categoryId).length
}

/**
 * 相关阅读：先取同分类的其它文章，不够再用最新文章补足
 * 这样即使某个分类只有一篇文章，也不会出现「相关阅读」空白
 */
export function getRelatedArticles(article, limit = 3) {
  if (!article) return []
  const others = sortedArticles.filter((item) => item.id !== article.id)
  const sameCategory = others.filter((item) => item.category === article.category)
  const rest = others.filter((item) => item.category !== article.category)
  return [...sameCategory, ...rest].slice(0, limit)
}

/* 2026-11-18 → 2026年11月18日（不经过 Date 对象，避免时区把日期减一天） */
export function formatDate(value) {
  if (!value) return ''
  const parts = String(value).split('-')
  if (parts.length !== 3) return String(value)
  return `${Number(parts[0])}年${Number(parts[1])}月${Number(parts[2])}日`
}
