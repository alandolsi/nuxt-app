<script setup lang="ts">
// Components are auto-imported in Nuxt 3
</script>
<template>
  <div class="flex flex-col min-h-screen">
    <TheHeader />
    <main class="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <slot />
    </main>
    <TheFooter />
  </div>
</template>