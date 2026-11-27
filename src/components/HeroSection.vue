<script setup>
import SearchBox from './SearchBox.vue'
</script>

<template>
  <section class="hero">
    <div class="container hero-inner">
      <p class="hero-eyebrow">专业鸽子百科资料库</p>

      <h1 class="hero-title">探索鸽子的世界</h1>

      <p class="hero-desc">汇集鸽子品种、饲养管理、营养喂养、繁殖育种、训练竞翔与疾病预防资料，为每一位鸽友提供可靠、可查的参考。</p>

      <SearchBox />

      <ul class="hero-points">
        <li>品种分类整理</li>
        <li>知识条目检索</li>
        <li>资料来源标注</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 72px 0 64px;
  background:
    radial-gradient(900px 320px at 50% -10%, #eef5fa 0%, rgba(238, 245, 250, 0) 70%),
    linear-gradient(180deg, #fbfdfe 0%, #ffffff 100%);
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}

/* 顶部一层极淡的网格纹理，让大面积留白不至于太空 */
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(23, 70, 95, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(23, 70, 95, 0.04) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(620px 300px at 50% 0%, #000 0%, transparent 75%);
  -webkit-mask-image: radial-gradient(620px 300px at 50% 0%, #000 0%, transparent 75%);
  pointer-events: none;
}

.hero-inner {
  position: relative;
  text-align: center;
}

.hero-eyebrow {
  display: inline-block;
  margin-bottom: 18px;
  padding: 4px 14px;
  border: 1px solid var(--brand-line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.8);
  font-size: 13px;
  letter-spacing: 1.2px;
  color: var(--brand);
}

.hero-title {
  font-size: 46px;
  line-height: 1.25;
  font-weight: 600;
  letter-spacing: 1.5px;
  color: var(--ink);
}

.hero-desc {
  max-width: 640px;
  margin: 18px auto 34px;
  font-size: 16px;
  line-height: 1.85;
  color: var(--ink-2);
}

.hero-points {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px 28px;
  margin-top: 34px;
  font-size: 13.5px;
  color: var(--ink-3);
}

.hero-points li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hero-points li::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--brand-line);
}

@media (max-width: 820px) {
  .hero {
    padding: 48px 0 44px;
  }

  .hero-title {
    font-size: 32px;
    letter-spacing: 1px;
  }

  .hero-desc {
    margin: 14px auto 26px;
    font-size: 15px;
    line-height: 1.8;
  }

  .hero-points {
    gap: 8px 18px;
    margin-top: 26px;
    font-size: 12.5px;
  }
}
</style>
