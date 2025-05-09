<template>
  <div class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
    <img :src="imageSrc" :alt="altText" class="w-full h-56 object-cover">
    <div class="p-8">
      <h2 class="text-2xl font-semibold text-gray-800 mb-3">{{ title }}</h2>
      <p class="text-gray-600 mb-6">
        {{ description }}
      </p>
      <a :href="learnMoreLink" class="inline-block text-white font-semibold py-3 px-6 rounded-lg shadow transition duration-300" :class="[buttonBgClass, buttonHoverBgClass]">
        Learn More
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  imageSrc: string;
  altText: string;
  title: string;
  description: string;
  learnMoreLink?: string;
  buttonBgClass: string;
  buttonHoverBgClass: string;
}

withDefaults(defineProps<Props>(), {
  learnMoreLink: '#'
});
</script>

<style scoped>
/* Scoped styles can be added here if needed */
</style>
