<script setup>
import Chips from "@c/Chips.vue";
import Players from "@c/Players.vue";
import Bank from "@c/Bank.vue";
import Settings from "@c/Settings.vue";

import { useMainStore } from "@/stores/mainStore";

const mainStore = useMainStore();
mainStore.init();
</script>

<template>
  <main>
    <Bank />
    <Players />
    <Chips />

    <!-- <Settings /> -->
  </main>
</template>

<style scoped></style>
