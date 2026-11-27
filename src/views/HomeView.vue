<script setup>
import HeroSection from '../components/HeroSection.vue'
import CategorySection from '../components/CategorySection.vue'
import BreedSection from '../components/BreedSection.vue'
import KnowledgeSection from '../components/KnowledgeSection.vue'
import LatestSection from '../components/LatestSection.vue'
import AboutSection from '../components/AboutSection.vue'

/**
 * 首页
 * 这个文件只负责“把各个板块按顺序拼起来”，不放具体内容。
 * 以后想调整首页板块顺序，改这里的标签顺序就行。
 */
</script>

<template>
  <HeroSection />
  <CategorySection />
  <BreedSection />
  <KnowledgeSection />
  <LatestSection />
  <AboutSection />
</template>
