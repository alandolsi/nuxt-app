<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold text-center mb-12 text-gray-800">Contact Us</h1>

    <div class="grid md:grid-cols-2 gap-12 items-start">
      <!-- Contact Form -->
      <div class="bg-white p-8 rounded-lg shadow-lg">
        <h2 class="text-2xl font-semibold mb-6 text-gray-700">Send us a Message</h2>
        <form @submit.prevent="submitForm">
          <div class="mb-6">
            <label for="name" class="block text-gray-700 font-medium mb-2">Full Name</label>
            <input type="text" id="name" name="name" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="John Doe" required>
          </div>
          <div class="mb-6">
            <label for="email" class="block text-gray-700 font-medium mb-2">Email Address</label>
            <input type="email" id="email" name="email" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="you@example.com" required>
          </div>
          <div class="mb-6">
            <label for="subject" class="block text-gray-700 font-medium mb-2">Subject</label>
            <input type="text" id="subject" name="subject" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="Question about services" required>
          </div>
          <div class="mb-6">
            <label for="message" class="block text-gray-700 font-medium mb-2">Message</label>
            <textarea id="message" name="message" rows="5" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="Your message..." required></textarea>
          </div>
          <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow transition duration-300">
            Send Message
          </button>
        </form>
      </div>

      <!-- Contact Information -->
      <div class="bg-gray-50 p-8 rounded-lg shadow-lg">
        <h2 class="text-2xl font-semibold mb-6 text-gray-700">Our Contact Details</h2>
        <div class="space-y-6">
          <div>
            <h3 class="text-lg font-medium text-gray-600">Email Us</h3>
            <p class="text-blue-600 hover:text-blue-700 transition duration-300"><a href="mailto:info@example.com">info@example.com</a></p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-600">Call Us</h3>
            <p class="text-gray-800">(123) 456-7890</p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-600">Our Office</h3>
            <p class="text-gray-800">123 Main Street<br>Anytown, USA 12345</p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-600">Office Hours</h3>
            <p class="text-gray-800">Monday - Friday: 9:00 AM - 5:00 PM</p>
            <p class="text-gray-800">Saturday - Sunday: Closed</p>
          </div>
        </div>
        <div class="mt-8">
          <h3 class="text-lg font-medium text-gray-600 mb-3">Find us on the Map</h3>
          <!-- Replace with an actual map embed or image -->
          <div class="bg-gray-200 w-full h-64 rounded-lg flex items-center justify-center">
            <p class="text-gray-500">Map Placeholder</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactPage',
  methods: {
    submitForm() {
      // Handle form submission logic here
      alert('Form submitted! (This is a placeholder)');
      // You would typically send data to a backend or use a service like Netlify Forms, Formspree, etc.
    }
  }
}
</script>

<style scoped>
/* You can add page-specific styles here if needed */
</style>
