<script setup>
import { computed, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'

/**
 * 品种 / 文章封面图
 * 有图就显示图；没有图（coverImage 为空）或图片加载失败就显示同一个占位块，
 * 不会用随便找的图片冒充，也不会露出浏览器的破图图标。
 */
const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  ratio: { type: String, default: '16 / 10' },
  /* 图片文件的真实像素尺寸，只写给 <img> 的 width/height：
     让浏览器在图片下载完成前就知道尺寸，不改变显示大小与裁切方式 */
  width: { type: Number, default: 0 },
  height: { type: Number, default: 0 },
})

/* 图片地址补上部署 base：
   数据里写的是 /images/... 这种站点根绝对路径，部署在子路径（GitHub Pages 的 /pigeon-library/）
   下会指到站点根而 404。BASE_URL 在根路径构建时是 '/'，去掉末尾斜杠后拼出来的结果与原路径一致，
   因此 Cloudflare 那套根路径部署的行为不变。 */
const resolvedSrc = computed(() => {
  const s = props.src
  if (!s || !s.startsWith('/')) return s
  return import.meta.env.BASE_URL.replace(/\/$/, '') + s
})

/* 图片下载失败：退回占位块；换了一张图时重置，允许重新尝试 */
const failed = ref(false)
watch(
  () => props.src,
  () => {
    failed.value = false
  }
)
</script>

<template>
  <div class="cover" :style="{ aspectRatio: ratio }">
    <img
      v-if="src && !failed"
      class="cover__img"
      :src="resolvedSrc"
      :alt="alt"
      :width="width || undefined"
      :height="height || undefined"
      loading="lazy"
      @error="failed = true"
    />
    <div v-else class="cover__placeholder">
      <AppIcon name="feather" :size="32" />
      <span>{{ src && failed ? '图片加载失败' : '图片待补' }}</span>
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(135deg, #f4f8fb 0%, #e9f0f6 100%);
}

.cover__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover__placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--brand);
}

.cover__placeholder :deep(svg) {
  opacity: 0.42;
}

.cover__placeholder span {
  font-size: 12px;
  letter-spacing: 0.6px;
  color: var(--ink-3);
}
</style>
