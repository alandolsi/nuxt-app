<script setup lang="ts">
const menuItems =  [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' }, // Added Products link
  { label: 'Contact', to: '/contact' },
];
</script>
<template>
  <header class="bg-gray-100">
    <nav>
      <ul class="justify-center flex gap-4 text-lime-600 text-lg py-4">
        <li v-for="item in menuItems" :key="item.label">
          <NuxtLink :to="item.to">{{ item.label }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>