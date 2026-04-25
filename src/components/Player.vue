<script setup>
defineProps({
  player: {
    type: Object,
  },
});
</script>

<template>
  <input :class="player.isMove && '_isMove'" v-model="player.name" />
  <div>{{ player.bank }}</div>
  <div>{{ player.bet }}</div>
</template>

<style lang="scss" scoped>
._isMove {
  animation: mig 1s infinite linear;
}

@keyframes mig {
  50% {
    color: $color-unluck;
  }
}
</style>
