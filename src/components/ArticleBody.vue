<script setup>
import { reactive } from 'vue'
import AppIcon from './AppIcon.vue'

/**
 * 文章正文渲染器
 * ------------------------------------------------------------
 * 数据里的 content 是一个“区块数组”，每个区块用 type 声明自己是什么：
 *   heading   章节小标题
 *   paragraph 正文段落
 *   image     图片（没有图时显示占位块，不用随便找的图充数）
 *   list      列表（ordered: true 为有序列表）
 *   note      提示框（tone: info 蓝 / warn 黄）
 *
 * 好处：以后写文章只需要往 JSON 里加区块，不用改任何组件代码，
 *       也不会因为内容里出现奇怪字符而破坏页面结构。
 */
defineProps({
  blocks: { type: Array, default: () => [] },
})

/* 正文图片加载失败的 src 集合：失败的图退回虚线占位框，不显示破图图标 */
const failedImages = reactive(new Set())

/* 图片地址补上部署 base：
   数据里写的是 /images/... 这种站点根绝对路径，部署在子路径（GitHub Pages 的 /pigeon-library/）
   下会指到站点根而 404。BASE_URL 在根路径构建时是 '/'，去掉末尾斜杠后拼出来的结果与原路径一致，
   因此 Cloudflare 那套根路径部署的行为不变。 */
function resolveSrc(src) {
  if (!src || !src.startsWith('/')) return src
  return import.meta.env.BASE_URL.replace(/\/$/, '') + src
}
</script>

<template>
  <div class="article-body">
    <template v-for="(block, index) in blocks" :key="index">
      <h2 v-if="block.type === 'heading'" class="article-body__heading">
        {{ block.text }}
      </h2>

      <p v-else-if="block.type === 'paragraph'" class="article-body__p">
        {{ block.text }}
      </p>

      <figure v-else-if="block.type === 'image'" class="article-body__figure">
        <img
          v-if="block.src && !failedImages.has(block.src)"
          class="article-body__img"
          :src="resolveSrc(block.src)"
          :alt="block.caption || '文章配图'"
          width="1200"
          height="675"
          loading="lazy"
          @error="failedImages.add(block.src)"
        />
        <div v-else class="article-body__img-placeholder">
          <AppIcon name="feather" :size="22" />
          <span>{{ block.src ? '图片加载失败' : '图片位' }}</span>
        </div>
        <figcaption v-if="block.caption" class="article-body__caption">
          {{ block.caption }}
        </figcaption>
      </figure>

      <ol v-else-if="block.type === 'list' && block.ordered" class="article-body__list is-ordered">
        <li v-for="(item, i) in block.items" :key="i">
          <span class="article-body__marker">{{ i + 1 }}</span>
          <span class="article-body__text">{{ item }}</span>
        </li>
      </ol>

      <ul v-else-if="block.type === 'list'" class="article-body__list">
        <li v-for="(item, i) in block.items" :key="i">
          <span class="article-body__marker" aria-hidden="true"></span>
          <span class="article-body__text">{{ item }}</span>
        </li>
      </ul>

      <aside
        v-else-if="block.type === 'note'"
        class="article-body__note"
        :class="'is-' + (block.tone || 'info')"
      >
        <span class="article-body__note-tag">{{ block.tone === 'warn' ? '提示' : '说明' }}</span>
        <p class="article-body__note-text">{{ block.text }}</p>
      </aside>
    </template>
  </div>
</template>

<style scoped>
.article-body {
  padding-top: 6px;
}

.article-body__heading {
  margin-top: 32px;
  padding-left: 12px;
  border-left: 3px solid var(--brand-line);
  font-size: 19px;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.3px;
  color: var(--ink);
  scroll-margin-top: calc(var(--header-h) + 16px);
}

.article-body__heading:first-child {
  margin-top: 0;
}

.article-body__p {
  margin-top: 14px;
  font-size: 15.5px;
  line-height: 2;
  color: var(--ink-2);
  overflow-wrap: anywhere;
}

.article-body__figure {
  margin-top: 22px;
}

.article-body__img {
  width: 100%;
  /* 图片标签上写了 width/height，这里必须 height: auto，
     否则 height 属性会被当成固定高度，冲破 16:9 的比例 */
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

/* 没有配图时用紧凑的虚线框，明确表示“此处待补图”，不让占位块占掉大半屏 */
.article-body__img-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 132px;
  border: 1px dashed var(--brand-line);
  border-radius: var(--radius);
  background: var(--bg-soft);
  font-size: 12.5px;
  letter-spacing: 0.6px;
  color: var(--ink-3);
}

.article-body__img-placeholder :deep(svg) {
  opacity: 0.45;
}

.article-body__caption {
  margin-top: 8px;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--ink-3);
  text-align: center;
}

.article-body__list {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-top: 14px;
  padding-left: 2px;
}

.article-body__list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 15px;
  line-height: 1.9;
  color: var(--ink-2);
}

.article-body__marker {
  flex: none;
  margin-top: 11px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--brand-line);
}

.article-body__list.is-ordered .article-body__marker {
  margin-top: 3px;
  width: 20px;
  height: 20px;
  border: 1px solid var(--brand-line);
  border-radius: 50%;
  background: var(--brand-soft);
  font-size: 11.5px;
  line-height: 18px;
  text-align: center;
  font-variant-numeric: tabular-nums;
  color: var(--brand);
}

.article-body__text {
  min-width: 0;
  overflow-wrap: anywhere;
}

.article-body__note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 22px;
  padding: 13px 16px;
  border-radius: var(--radius-sm);
  font-size: 13.5px;
  line-height: 1.8;
}

.article-body__note.is-info {
  border: 1px solid var(--brand-line);
  border-left: 3px solid var(--brand);
  background: var(--brand-soft);
  color: #24556f;
}

.article-body__note.is-warn {
  border: 1px solid #ecd9b8;
  border-left: 3px solid #d8b169;
  background: #fdf9f0;
  color: #6f5717;
}

.article-body__note-tag {
  flex: none;
  padding: 0 7px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  line-height: 20px;
  font-weight: 600;
}

.article-body__note-text {
  min-width: 0;
  overflow-wrap: anywhere;
}

@media (max-width: 820px) {
  .article-body__heading {
    margin-top: 26px;
    font-size: 17.5px;
  }

  .article-body__p {
    font-size: 15px;
    line-height: 1.95;
  }

  .article-body__list li {
    font-size: 14.5px;
  }

  .article-body__note {
    font-size: 13px;
  }
}
</style>
