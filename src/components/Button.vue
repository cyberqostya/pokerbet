<script setup></script>

<template>
  <button class="button gray"><slot></slot></button>
</template>

<style lang="scss" scoped>
.button {
  padding: 10px;
  border-radius: 6px;
  font-size: 14px;
  flex-shrink: 0;
  touch-action: manipulation;
  box-sizing: border-box;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  font-weight: 900;
  letter-spacing: -0.05em;
  font-family: opensans;
}
._yellow {
  background-color: $color-gold;
  color: #fff;
  letter-spacing: -1px;
}
.gray {
  background-color: $color-gray-100;
  color: $color-black-100;
  -webkit-tap-highlight-color: $color-gray-100;
}
</style>
