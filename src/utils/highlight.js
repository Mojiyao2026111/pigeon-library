/**
 * 关键词高亮工具
 * ------------------------------------------------------------
 * 把一段文字切成若干片段，标出哪些片段命中了关键词。
 * 不用 v-html 拼字符串，避免用户输入里的特殊字符被当成 HTML。
 */

/* 转义正则里的特殊字符，避免关键词里出现 ( ) . * 之类导致报错 */
export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * 切分文字
 * 返回 [{ text: '片段', hit: true/false }, ...]
 * 关键词为空或文字为空时，返回整段未命中的结果。
 */
export function splitHighlight(text, keyword) {
  const value = String(text ?? '')
  if (!value) return []

  const terms = String(keyword ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  if (!terms.length) return [{ text: value, hit: false }]

  /* 长词优先，避免「示例」把「示例品种」拆碎 */
  const pattern = terms
    .slice()
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join('|')

  const regex = new RegExp(pattern, 'gi')
  const parts = []
  let lastIndex = 0
  let match

  while ((match = regex.exec(value)) !== null) {
    if (match[0] === '') {
      regex.lastIndex += 1
      continue
    }
    if (match.index > lastIndex) {
      parts.push({ text: value.slice(lastIndex, match.index), hit: false })
    }
    parts.push({ text: match[0], hit: true })
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < value.length) {
    parts.push({ text: value.slice(lastIndex), hit: false })
  }

  return parts
}
