<script setup>
import ButtonsContainer from '@c/ButtonsContainer.vue';
import Button from '@c/Button.vue';
import { useMainStore } from "@/stores/mainStore";

const mainStore = useMainStore();
</script>

<template>
  <div class="bank">
    <p class="bank__value">${{ mainStore.bank }}</p>
    <div class="info">
      <p>rounds: {{ mainStore.rounds }}</p>
      <p>stage: {{ mainStore.getPokerStage() }}</p>
    </div>

    <ButtonsContainer class="buttons-container" v-if="!mainStore.isRoundStarted">
      <Button @click="mainStore.startRound">End game</Button>
      <Button @click="mainStore.startRound">Start round</Button>
    </ButtonsContainer>
  </div>
</template>

<style lang="scss" scoped>
.bank {
  padding: 5px;
  margin-top: auto;
}

.bank__value {
  font-family: sign;
  font-size: 20vw;
  text-align: center;
  color: $color-gray-300;
}

.info {
  font-size: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1em;
  margin-block: -1.2em 0.4em;
}
</style>
