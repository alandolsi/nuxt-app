<template>
  <div class="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
    <div class="container mx-auto max-w-7xl space-y-16">
      <ContactHeaderCard />

      <div class="grid md:grid-cols-3 gap-10">
        <ContactFormCard />
        <ContactInfoCard />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Components are auto-imported in Nuxt 3
// No explicit imports needed for ContactHeaderCard.vue, ContactFormCard.vue and ContactInfoCard.vue
</script>

<style scoped>
/* Removed previous dark theme styles */
/* Page-specific styles can go here if needed */
</style>
