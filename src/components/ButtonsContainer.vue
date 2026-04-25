<script setup></script>

<template>
  <div class="buttons">
    <slot></slot>
  </div>
</template>

<style lang="scss" scoped>
.buttons {
  display: flex;
  align-items: center;
  gap: 5px;

  & > * {
    flex-grow: 1;
    flex-basis: 1px;
  }
}
</style>
