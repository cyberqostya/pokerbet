<script setup>
import { useMainStore } from "@/stores/mainStore";
import Chip from "@c/Chip.vue";
import ButtonsContainer from "@c/ButtonsContainer.vue";
import Button from "@c/Button.vue";

const mainStore = useMainStore();
</script>

<template>
  <div class="chips__wrapper">
    <div class="chips">
      <Chip v-for="(i, ind) in mainStore.CHIPS_VALUES" :key="ind" :value="i"></Chip>
    </div>

    <ButtonsContainer>
      <Button @click="mainStore.endBet">Bet</Button>
      <Button>Call</Button>
      <Button>All In</Button>
      <Button @click="mainStore.resetBet">Reset</Button>
      <Button>Fold</Button>
    </ButtonsContainer>
  </div>
</template>

<style lang="scss" scoped>
.chips__wrapper {
  padding: 0 5px 5px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.chips {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
</style>
