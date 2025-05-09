<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold text-center mb-12">About Us</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-center">
      <div>
        <img src="https://picsum.photos/600/400?random=1" alt="Our Mission" class="rounded-lg shadow-lg">
      </div>
      <div>
        <h2 class="text-2xl font-semibold mb-4">Our Mission</h2>
        <p class="text-gray-700 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>
    </div>

    <div class="mb-12">
      <h2 class="text-3xl font-bold text-center mb-8">Meet the Team</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div class="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform duration-300 overflow-hidden">
          <img src="https://picsum.photos/150?random=2" alt="Team Member 1" class="w-32 h-32 rounded-full mx-auto mb-4">
          <h3 class="text-xl font-semibold mb-2">John Doe</h3>
          <p class="text-gray-600">CEO & Founder</p>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform duration-300 overflow-hidden">
          <img src="https://picsum.photos/150?random=3" alt="Team Member 2" class="w-32 h-32 rounded-full mx-auto mb-4">
          <h3 class="text-xl font-semibold mb-2">Jane Smith</h3>
          <p class="text-gray-600">CTO</p>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform duration-300 overflow-hidden">
          <img src="https://picsum.photos/150?random=4" alt="Team Member 3" class="w-32 h-32 rounded-full mx-auto mb-4">
          <h3 class="text-xl font-semibold mb-2">Mike Johnson</h3>
          <p class="text-gray-600">Lead Developer</p>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform duration-300 overflow-hidden">
          <img src="https://picsum.photos/150?random=5" alt="Team Member 4" class="w-32 h-32 rounded-full mx-auto mb-4">
          <h3 class="text-xl font-semibold mb-2">Sarah Williams</h3>
          <p class="text-gray-600">Marketing Director</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div class="md:order-2">
        <img src="https://picsum.photos/600/400?random=6" alt="Our Vision" class="rounded-lg shadow-lg">
      </div>
      <div class="md:order-1">
        <h2 class="text-2xl font-semibold mb-4">Our Vision</h2>
        <p class="text-gray-700 leading-relaxed">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
// You can add any specific logic for the about page here if needed
// For example, fetching data for team members, etc.
</script>

<style scoped>
/* You can add page-specific styles here if necessary */
</style>
