<script setup>
import SectionHeading from './SectionHeading.vue'

/**
 * 网站介绍（首页内的一个区段，导航栏“网站介绍”会跳到这里）
 * 内容都是对网站定位的客观说明，不写夸张的宣传语。
 */
const principles = [
  {
    title: '面向鸽友开放',
    desc: '不设门槛，任何人打开网页即可查询品种与知识资料。',
  },
  {
    title: '资料来源标注',
    desc: '正式条目会尽量标注出处，便于读者核对与追溯。',
  },
  {
    title: '持续整理校订',
    desc: '资料分批录入，已发布内容会随校订结果修订。',
  },
]
</script>

<template>
  <section id="about" class="section about">
    <div class="container">
      <SectionHeading
        eyebrow="网站介绍"
        title="关于鸽子资料汇集库"
        desc="一个专门整理鸽子相关资料的百科型网站。"
      />

      <div class="about-body">
        <div class="about-text">
          <p>鸽子资料汇集库是一个面向所有鸽友开放的专业鸽子百科资料站。网站以「查得到、看得懂」为目标，把散落在各处、口径不一的鸽子知识整理成结构清晰的条目：先按品种分类，再按基础知识、饲养管理、营养喂养、繁殖育种、训练竞翔、健康防病六个方向编排。</p>
          <p>当前版本处于资料筹备阶段：页面框架已搭建完成，品种与知识条目正在分批整理录入。已完成校订的内容才会正式发布，未完成的部分会明确标注为「整理中」，不会用未经核实的内容充数。</p>
        </div>

        <ul class="about-principles">
          <li v-for="item in principles" :key="item.title" class="about-principle">
            <h3 class="about-principle__title">{{ item.title }}</h3>
            <p class="about-principle__desc">{{ item.desc }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: #fff;
}

.about-body {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 44px;
  align-items: start;
}

.about-text p {
  font-size: 15px;
  line-height: 1.95;
  color: var(--ink-2);
}

.about-text p + p {
  margin-top: 16px;
}

.about-principles {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.about-principle {
  padding: 16px 18px;
  border-left: 3px solid var(--brand-line);
  background: var(--bg-soft);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.about-principle__title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ink);
}

.about-principle__desc {
  margin-top: 5px;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--ink-2);
}

@media (max-width: 820px) {
  .about-body {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .about-text p {
    font-size: 14.5px;
    line-height: 1.9;
  }
}
</style>
