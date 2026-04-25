<script setup>
import Player from "@c/Player.vue";
import Button from "@c/Button.vue";
import ButtonsContainer from "@c/ButtonsContainer.vue";
import { useMainStore } from "@/stores/mainStore";

const mainStore = useMainStore();
</script>

<template>
  <div class="players">
    <div class="players__scroll-container">
      <div class="players__list">
        <div>Name</div>
        <div>Bank</div>
        <div>Bet</div>

        <Player v-for="(player, ind) in mainStore.players" :key="ind" :player />
      </div>
    </div>

    <ButtonsContainer class="buttons-container" v-if="!mainStore.isRoundStarted">
      <Button @click="mainStore.addPlayer">Add player</Button>
    </ButtonsContainer>
  </div>
</template>

<style lang="scss" scoped>
.players {
  margin-block: auto;
}

.players__scroll-container {
  max-height: 50vh;
  overflow-y: scroll;
  overflow-x: hidden;
}

.players__list {
  font-family: sign;
  color: $color-gray-300;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1px;
  background: $color-gray-100;
  border-radius: 6px;

  &>* {
    padding: 5px;
    font-size: 18px;
    text-align: center;
    background-color: $color-back;
  }
}

.buttons-container {
  margin: 5px;
}
</style>
