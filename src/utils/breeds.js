/**
 * 品种资料的读取与整理工具
 * ------------------------------------------------------------
 * 页面不直接读 JSON，而是通过这里的方法取数据。
 * 好处：以后把数据换成接口（数据库）时，只改这个文件，页面不用动。
 */
import breeds from '../data/breeds.json'
import categories from '../data/categories.json'

/* 分类 id → 中文名，例如 racing → 信鸽及竞翔鸽 */
export const categoryMap = Object.fromEntries(
  categories.map((item) => [item.id, item.name])
)

/* 分类列表（带图标），列表页筛选按钮用 */
export const categoryList = categories

export function getCategoryName(id) {
  return categoryMap[id] || id
}

/* 判断网址里传进来的分类是否真实存在（防止 ?category=abc 这类无效值直接显示给用户） */
export function isValidCategoryId(id) {
  if (!id || id === 'all') return true
  return Object.prototype.hasOwnProperty.call(categoryMap, id)
}

/* 把 categories 数组翻译成中文名数组 */
export function getCategoryNames(ids = []) {
  return ids.map(getCategoryName)
}

/* 全部品种 */
export function getAllBreeds() {
  return breeds
}

/**
 * 资料状态排序权重：正式资料 → 待核实 → 演示资料
 * 全站只认这一份权重，列表页与首页都从这里取，避免两边不一致
 */
export const STATUS_ORDER = { verified: 0, pending: 1, demo: 2 }

/**
 * 判断一条品种资料是否有实际内容
 * 空占位条目（如只有一句 summary、各章节与来源全为空）不应出现在首页，
 * 列表里也要排到最后，否则读者点进去只会看到空页面
 */
export function hasBreedContent(breed) {
  if (!breed) return false
  const sections = [
    breed.history,
    breed.appearance,
    breed.characteristics,
    breed.purpose,
    breed.feeding,
  ]
  return sections.some(
    (arr) => Array.isArray(arr) && arr.some((text) => String(text || '').trim() !== '')
  )
}

/**
 * 品种资料排序
 * 第一层：有实际内容的排在空占位之前；
 * 第二层：正式资料 → 待核实 → 演示资料；
 * 同一状态内保持 JSON 里的原有顺序（Array.prototype.sort 是稳定排序）。
 */
export function sortBreedsByStatus(list = []) {
  return [...list].sort((a, b) => {
    const emptyA = hasBreedContent(a) ? 0 : 1
    const emptyB = hasBreedContent(b) ? 0 : 1
    if (emptyA !== emptyB) return emptyA - emptyB
    return (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9)
  })
}

/**
 * 首页「推荐品种」用的列表
 * 先剔除没有实际内容的空占位条目，再按 正式 → 待核实 → 演示 取前几条，
 * 所以真实资料录入后首页会自动更新，不必手动调整 JSON 顺序。
 */
export function getFeaturedBreeds(limit = 4) {
  return sortBreedsByStatus(breeds.filter(hasBreedContent)).slice(0, limit)
}

/* 按 id 取单个品种，找不到返回 undefined */
export function getBreedById(id) {
  return breeds.find((item) => item.id === id)
}

/**
 * 按分类筛选
 * categoryId 为空或 'all' 时返回全部
 */
export function filterBreedsByCategory(list, categoryId) {
  if (!categoryId || categoryId === 'all') return list
  return list.filter((item) => (item.categories || []).includes(categoryId))
}

/* 统计某个分类下的品种数量 */
export function countByCategory(list, categoryId) {
  return filterBreedsByCategory(list, categoryId).length
}

/* 资料状态 → 显示文字 + 配色 */
const STATUS_META = {
  verified: { label: '正式资料', tone: 'green', desc: '已核对来源并完成校订' },
  demo: { label: '演示资料', tone: 'amber', desc: '仅用于版式测试，非真实资料' },
  pending: { label: '待核实', tone: 'gray', desc: '内容尚未完成来源核对' },
}

export function getStatusInfo(status) {
  return STATUS_META[status] || STATUS_META.pending
}
