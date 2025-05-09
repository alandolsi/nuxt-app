<template>
  <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
    <img :src="imageSrc" :alt="altText" class="w-20 h-20 rounded-full mx-auto mb-6 border-4" :class="borderColorClass">
    <h3 class="text-2xl font-semibold mb-3 text-center" :class="textColorClass">{{ title }}</h3>
    <p class="text-gray-600 leading-relaxed text-center">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  imageSrc: string;
  altText: string;
  title: string;
  description: string;
  borderColorClass: string;
  textColorClass: string;
}

defineProps<Props>();
</script>

<style scoped>
/* Scoped styles can be added here if needed */
</style>
