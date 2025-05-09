<template>
  <div class="container mx-auto px-4 py-8">
    <header class="text-center mb-12">
      <h1 class="text-5xl font-bold text-gray-800">Our Products</h1>
      <p class="text-xl text-gray-600 mt-2">Discover our amazing collection</p>
    </header>

    <div v-if="pending" class="text-center text-gray-500 text-xl">
      Loading products...
    </div>
    <div v-else-if="error" class="text-center text-red-500 text-xl">
      Sorry, we couldn't load the products. Please try again later. <br>
      <pre class="text-sm mt-2">{{ error.message }}</pre>
    </div>
    <div v-else-if="products && products.length" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
    <div v-else class="text-center text-gray-500 text-xl">
      No products found.
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product';
// ProductCard component will be auto-imported by Nuxt 3

// Define a ref to store the products
const products = ref<Product[] | null>(null);

// Fetch products using useFetch
const { data, pending, error } = await useFetch<Product[]>('https://fakestoreapi.com/products', {
  // You can add options here, like `lazy: true` if you don't want to block navigation
  // or `transform` to modify the data before it's assigned
});

// Assign the fetched data to the products ref
// The data from useFetch is already a ref, so we can assign its .value
// or directly use data.value in the template.
// For clarity and potential further manipulation, assigning to a local ref is fine.
if (data.value) {
  products.value = data.value;
}

// You can also watch for changes in data if needed,
// but for a simple fetch, assigning once is usually enough.
// watch(data, (newData) => {
//   if (newData) {
//     products.value = newData;
//   }
// });

// Set page metadata (optional, but good for SEO)
useHead({
  title: 'Our Products',
  meta: [
    { name: 'description', content: 'Browse our wide selection of products.' }
  ]
});
</script>

<style scoped>
/* Add any page-specific styles here */
</style>
