<template>
  <div class="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
    <div class="container mx-auto max-w-7xl">
      <header class="text-center mb-16">
        <h1 class="text-5xl font-bold text-gray-800 mb-4">
          Contact <span class="text-blue-600">Us</span>
        </h1>
        <p class="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
          We're here to help and answer any question you might have. We look forward to hearing from you!
        </p>
      </header>

      <div class="grid md:grid-cols-3 gap-10">
        <ContactFormCard />
        <ContactInfoCard />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Components are auto-imported in Nuxt 3
// No explicit imports needed for ContactFormCard.vue and ContactInfoCard.vue
</script>

<style scoped>
/* Removed previous dark theme styles */
/* Page-specific styles can go here if needed */
</style>
