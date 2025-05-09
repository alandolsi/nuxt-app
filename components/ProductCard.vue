<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ease-in-out transform hover:scale-[1.03] hover:shadow-xl">
    <div class="h-48 w-full overflow-hidden">
      <img :src="product.image" :alt="product.title" class="w-full h-full object-contain p-4" />
    </div>
    <div class="p-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-2 truncate" :title="product.title">{{ product.title }}</h3>
      <p class="text-2xl font-bold text-blue-600 mb-4">${{ product.price.toFixed(2) }}</p>
      <NuxtLink :to="`/products/${product.id}`" class="block w-full text-center bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors">
        View Details
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product';

interface Props {
  product: Product;
}

defineProps<Props>();
</script>

<style scoped>
/* Add any specific styles for your product card here */
</style>
