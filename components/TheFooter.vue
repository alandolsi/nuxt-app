<script setup lang="ts">
import { computed } from 'vue';
const copyrightYear = computed(() => new Date().getFullYear());
</script>
<template>
  <footer class="bg-gray-100 py-4 text-center">
    <p class="text-lime-600 text-sm">© {{ copyrightYear }} Your Company Name. All rights reserved.</p>
  </footer>
</template>