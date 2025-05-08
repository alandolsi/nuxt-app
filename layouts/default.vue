<script setup lang="ts">
import { computed } from 'vue';
import type { NavigationMenuItem } from '@nuxt/ui'
const copyrightYear = computed(() => new Date().getFullYear());

const menuItems = ref<NavigationMenuItem[]>([
  { text: 'Home', href: '/' },
  { text: 'About', href: '/about' },
  { text: 'Contact', href: '/contact' },
]);
const additionalInfo = computed(() => 'Welcome to our website!');

</script>
<template>
  <div>
    <header>
      <UiNavigationMenu :items="menuItems" class="w-full justify-center" />
      <h1 class="text-center text-2xl font-bold">My Nuxt 3 App</h1>
    </header>
    <NuxtPage />
    <footer>
      <p>{{ copyrightYear }} Your Company Name. All rights reserved.</p>
    </footer>
  </div>
</template>