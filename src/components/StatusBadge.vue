<script setup>
import { computed } from 'vue'
import { getStatusInfo } from '../utils/breeds'

/**
 * 资料状态标签：正式资料 / 演示资料 / 待核实
 * 这个标签很重要——它让读者一眼知道这条资料能不能当参考。
 */
const props = defineProps({
  status: { type: String, default: 'pending' },
})

const info = computed(() => getStatusInfo(props.status))
</script>

<template>
  <span class="status" :class="'status--' + info.tone" :title="info.desc">
    {{ info.label }}
  </span>
</template>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 11.5px;
  line-height: 1.7;
  white-space: nowrap;
}

.status::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.status--amber {
  border-color: #ecd9b8;
  background: #fdf6e8;
  color: #8a6416;
}

.status--gray {
  border-color: var(--line);
  background: var(--bg-band);
  color: var(--ink-3);
}

.status--green {
  border-color: #c6e2d0;
  background: #eef8f1;
  color: #2f7a4d;
}
</style>
