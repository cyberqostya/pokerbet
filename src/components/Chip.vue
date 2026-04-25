<script setup>
import ChipIcon from "@c/SVG/ChipIcon.vue";
import { useMainStore } from "@/stores/mainStore";
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  value: {
    type: Number,
  },
});

const mainStore = useMainStore();
const fontSize = ref(16);
const block = ref(null);
let observer;

onMounted(() => {
  const updateFontSize = () => {
    const width = block.value.getBoundingClientRect().width;
    fontSize.value = +props.value < 100 ? width / 2.2 : width / 2.8;
  };
  updateFontSize();

  observer = new ResizeObserver(updateFontSize);
  observer.observe(block.value);
});

onUnmounted(() => {
  if (observer && block.value) {
    observer.unobserve(block.value);
  }
});
</script>

<template>
  <div class="chip" role="button" ref="block" @click="mainStore.setBet(value)">
    <span class="chip__value" :style="{ color: mainStore.CHIPS_DENOMINATION[value], fontSize: fontSize + 'px' }">{{
      value }}</span>
    <ChipIcon :color="mainStore.CHIPS_DENOMINATION[value]" />
  </div>
</template>

<style lang="scss" scoped>
.chip {
  position: relative;
}

.chip__value {
  position: absolute;
  inset: 0;
  font-family: sign;
  letter-spacing: -0.1em;
  margin-left: -0.1em;

  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
