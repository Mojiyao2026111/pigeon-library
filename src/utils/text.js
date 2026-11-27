/**
 * 文本显示的小工具
 * ------------------------------------------------------------
 * JSON 数据里常用「—」「-」表示“这一项暂未填写”。
 * 如果直接渲染，页面上会留下一个孤零零的破折号，看起来像排版故障，
 * 所以统一在这里判断：只有横线的字符串视为“没有内容”。
 */
const ONLY_DASHES = /^[—–\-]+$/

export function cleanText(value) {
  const text = String(value ?? '').trim()
  if (!text) return ''
  return ONLY_DASHES.test(text) ? '' : text
}
