/**
 * 全站搜索
 * ------------------------------------------------------------
 * 只做一件事：把「关键词」变成「品种结果 + 文章结果」。
 * 页面只管显示，不写任何匹配规则，以后要换数据源（接口/数据库）
 * 也只改这个文件。
 *
 * 匹配规则：
 * 1) 一律转小写比较，所以英文不区分大小写；
 * 2) 用「包含」判断，所以支持部分关键词（输入「示例」也能命中「示例品种 01」）；
 * 3) 关键词里有空格时拆成多个词，要求每个词都命中（更精确）；
 * 4) 关键词为空时直接返回空结果，不做无意义的匹配。
 */
import { getAllBreeds, getCategoryNames } from './breeds'
import { getAllArticles, getArticleCategoryName } from './articles'

/* 统一转小写，用于比较（不改动原文，原文还要拿去显示） */
export function normalizeText(value) {
  return String(value ?? '').toLowerCase()
}

/* 关键词拆词：按空白拆开，去掉空项 */
export function getSearchTerms(keyword) {
  return normalizeText(keyword)
    .split(/\s+/)
    .filter(Boolean)
}

/* 把字符串或字符串数组拼成一段纯文本 */
function toText(value) {
  if (Array.isArray(value)) {
    return value.map(toText).filter(Boolean).join(' ')
  }
  return String(value ?? '')
}

/* 一个可搜索字段：原文 text 用于显示，hay 是小写副本用于比较 */
function buildField(key, label, value, weight) {
  const text = toText(value).replace(/\s+/g, ' ').trim()
  if (!text) return null
  return { key, label, text, hay: normalizeText(text), weight }
}

/* 文章正文是「区块数组」，拼成一段可搜索的文字 */
function flattenContent(content) {
  if (!Array.isArray(content)) return ''
  return content
    .map((block) => {
      if (!block) return ''
      if (block.type === 'list') return (block.items || []).join(' ')
      if (block.type === 'image') return block.caption || ''
      return block.text || ''
    })
    .filter(Boolean)
    .join(' ')
}

/**
 * 品种的可搜索字段与权重
 * 权重只影响排序：名称命中排最前，正文命中排后面
 */
function breedFields(breed) {
  return [
    buildField('nameCn', '中文名称', breed.nameCn, 120),
    buildField('nameEn', '英文名称', breed.nameEn, 70),
    buildField('scientificName', '学名', breed.scientificName, 60),
    buildField('summary', '品种简介', breed.summary, 45),
    buildField('categories', '品种分类', getCategoryNames(breed.categories).join(' '), 30),
    buildField('origin', '起源与历史', [breed.origin, breed.history], 15),
    buildField('characteristics', '品种特点', breed.characteristics, 15),
    buildField('purpose', '主要用途', breed.purpose, 15),
    buildField('feeding', '饲养特点', breed.feeding, 12),
  ].filter(Boolean)
}

/**
 * 文章的可搜索字段与权重
 * 正文、摘要、标签都参与，不是只搜标题
 */
function articleFields(article) {
  return [
    buildField('title', '文章标题', article.title, 120),
    buildField('tags', '关键词', article.tags, 60),
    buildField('summary', '文章摘要', article.summary, 45),
    buildField('category', '所属分类', getArticleCategoryName(article.category), 30),
    buildField('content', '正文', flattenContent(article.content), 15),
  ].filter(Boolean)
}

/* 建立一次索引：数据是静态 JSON，算一次就够，不必每次搜索都重新拼接 */
const breedIndex = getAllBreeds().map((breed) => ({
  item: breed,
  fields: breedFields(breed),
}))

const articleIndex = getAllArticles().map((article) => ({
  item: article,
  fields: articleFields(article),
}))

/**
 * 判断一条记录是否命中，并算出分数
 * 每个词各自找「权重最高的命中字段」，有一个词完全找不到就算不命中
 */
function evaluate(fields, terms) {
  let score = 0
  const hits = []

  for (const term of terms) {
    let best = null
    for (const field of fields) {
      if (!field.hay.includes(term)) continue
      if (!best || field.weight > best.weight) best = field
    }
    if (!best) return null
    score += best.weight
    if (!hits.some((field) => field.key === best.key)) hits.push(best)
  }

  return { score, hits }
}

/* 卡片上已经显示了的字段，不需要再单独截一段出来 */
const NO_EXCERPT_FIELDS = new Set([
  'nameCn',
  'nameEn',
  'title',
  'summary',
  'tags',
  'categories',
  'category',
])

/* 在文本里截取关键词前后的一小段，让用户知道为什么这条会被搜到 */
function cutAround(text, terms, radius = 44) {
  const lower = normalizeText(text)
  let index = -1
  let hitTerm = ''

  for (const term of terms) {
    const found = lower.indexOf(term)
    if (found < 0) continue
    if (index < 0 || found < index) {
      index = found
      hitTerm = term
    }
  }
  if (index < 0) return ''

  const start = Math.max(0, index - radius)
  const end = Math.min(text.length, index + hitTerm.length + radius)
  let out = text.slice(start, end).replace(/\s+/g, ' ').trim()
  if (start > 0) out = '…' + out
  if (end < text.length) out = out + '…'
  return out
}

/* 命中字段不在卡片上时，给一句「学名：…」这样的说明 */
function makeExcerpt(hits, terms) {
  const target = hits.find((field) => !NO_EXCERPT_FIELDS.has(field.key))
  if (!target) return ''
  const snippet = cutAround(target.text, terms)
  if (!snippet) return ''
  return `${target.label}：${snippet}`
}

/* 排序：分数高的在前；分数相同按名称/标题排，保证结果顺序稳定 */
function rank(index, terms) {
  const rows = []

  for (const entry of index) {
    const result = evaluate(entry.fields, terms)
    if (!result) continue
    rows.push({ entry, score: result.score, hits: result.hits })
  }

  rows.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    const nameA = String(a.entry.item.nameCn || a.entry.item.title || '')
    const nameB = String(b.entry.item.nameCn || b.entry.item.title || '')
    return nameA.localeCompare(nameB, 'zh-Hans-CN')
  })

  return rows
}

/**
 * 全站搜索主函数
 * 返回：{ keyword, terms, breeds, articles, total }
 * breeds 每项：{ breed, score, excerpt }
 * articles 每项：{ article, score, excerpt }
 */
export function searchAll(keyword) {
  const raw = String(keyword ?? '').trim()
  const terms = getSearchTerms(raw)

  if (!terms.length) {
    return { keyword: '', terms: [], breeds: [], articles: [], total: 0 }
  }

  const breeds = rank(breedIndex, terms).map((row) => ({
    breed: row.entry.item,
    score: row.score,
    excerpt: makeExcerpt(row.hits, terms),
  }))

  const articles = rank(articleIndex, terms).map((row) => ({
    article: row.entry.item,
    score: row.score,
    excerpt: makeExcerpt(row.hits, terms),
  }))

  return {
    keyword: raw,
    terms,
    breeds,
    articles,
    total: breeds.length + articles.length,
  }
}

/* 首页「常见查询」用的推荐词：都能在现有数据里真实命中，不造假 */
export const HOT_KEYWORDS = ['信鸽', '观赏鸽', '饲养管理', '健康观察']
