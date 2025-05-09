<template>
  <div class="bg-white p-8 rounded-xl shadow-2xl md:col-span-2 transition-all duration-300 ease-in-out transform hover:scale-[1.02]">
    <h2 class="text-3xl font-semibold text-gray-800 mb-8">Send us a Message</h2>
    <form class="space-y-6" @submit.prevent="submitForm">
      <div>
        <label for="contact-form-name" class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input type="text" id="contact-form-name" name="name" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400" placeholder="John Doe" required>
      </div>
      <div>
        <label for="contact-form-email" class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
        <input type="email" id="contact-form-email" name="email" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400" placeholder="you@example.com" required>
      </div>
      <div>
        <label for="contact-form-subject" class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
        <input type="text" id="contact-form-subject" name="subject" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400" placeholder="Question about services" required>
      </div>
      <div>
        <label for="contact-form-message" class="block text-sm font-medium text-gray-700 mb-1">Message</label>
        <textarea id="contact-form-message" name="message" rows="5" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400" placeholder="Your message..." required></textarea>
      </div>
      <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:scale-105">
        Send Message
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
const submitForm = () => {
  // Handle form submission logic here
  alert('Form submitted! (This is a placeholder)');
  // You would typically send data to a backend or use a service like Netlify Forms, Formspree, etc.
};
</script>

<style scoped>
/* Component-specific styles can go here if needed */
</style>
