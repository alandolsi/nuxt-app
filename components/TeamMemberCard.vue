<template>
  <div class="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform duration-300 overflow-hidden">
    <img :src="imageSrc" :alt="altText" class="w-32 h-32 rounded-full mx-auto mb-4">
    <h3 class="text-xl font-semibold mb-2">{{ name }}</h3>
    <p class="text-gray-600">{{ role }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  imageSrc: string;
  altText: string;
  name: string;
  role: string;
}

defineProps<Props>();
</script>

<style scoped>
/* Scoped styles can be added here if needed */
</style>
