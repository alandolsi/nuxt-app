<template>
  <div class="bg-white p-8 rounded-xl shadow-2xl text-gray-700 transition-all duration-300 ease-in-out transform hover:scale-[1.02]">
    <h2 class="text-3xl font-semibold text-gray-800 mb-8">Our Contact Details</h2>
    <div class="space-y-8">
      <div class="flex items-start space-x-4">
        <div class="flex-shrink-0 pt-1">
          <svg class="h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
        </div>
        <div>
          <h3 class="text-xl font-semibold text-gray-800">Email Us</h3>
          <p class="text-blue-600 hover:text-blue-700 transition duration-300"><a href="mailto:info@example.com">info@example.com</a></p>
        </div>
      </div>
      <div class="flex items-start space-x-4">
        <div class="flex-shrink-0 pt-1">
          <svg class="h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498A1 1 0 0119.72 19h3.28a2 2 0 01-2 2c-9.632 0-16.991-7.359-16.991-16.991A2 2 0 013 5z" /></svg>
        </div>
        <div>
          <h3 class="text-xl font-semibold text-gray-800">Call Us</h3>
          <p class="text-gray-600">(123) 456-7890</p>
        </div>
      </div>
      <div class="flex items-start space-x-4">
        <div class="flex-shrink-0 pt-1">
          <svg class="h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        </div>
        <div>
          <h3 class="text-xl font-semibold text-gray-800">Our Office</h3>
          <p class="text-gray-600">123 Main Street<br>Anytown, USA 12345</p>
        </div>
      </div>
      <div class="flex items-start space-x-4">
        <div class="flex-shrink-0 pt-1">
          <svg class="h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <div>
          <h3 class="text-xl font-semibold text-gray-800">Office Hours</h3>
          <p class="text-gray-600">Monday - Friday: 9:00 AM - 5:00 PM</p>
          <p class="text-gray-600">Saturday - Sunday: Closed</p>
        </div>
      </div>
    </div>
    <div class="mt-10">
      <h3 class="text-xl font-semibold text-gray-800 mb-4">Find us on the Map</h3>
      <div class="bg-gray-200 w-full h-72 rounded-lg shadow-inner flex items-center justify-center">
        <p class="text-gray-500 text-lg">Map Placeholder</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// No script logic needed for this component as it's purely presentational.
</script>

<style scoped>
/* Component-specific styles can go here if needed */
</style>
