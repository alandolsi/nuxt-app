<template>
  <div class="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
    <div class="container mx-auto">
      <header class="text-center mb-16">
        <h1 class="text-5xl font-bold text-gray-800 mb-4">
          Contact <span class="text-blue-600">Us</span>
        </h1>
        <p class="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
          We're here to help and answer any question you might have. We look forward to hearing from you!
        </p>
      </header>

      <div class="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        <!-- Contact Form Card -->
        <div class="bg-white p-8 rounded-xl shadow-2xl">
          <h2 class="text-3xl font-semibold text-gray-800 mb-8">Send us a Message</h2>
          <form class="space-y-6" @submit.prevent="submitForm">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" id="name" name="name" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400" placeholder="John Doe" required>
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" id="email" name="email" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400" placeholder="you@example.com" required>
            </div>
            <div>
              <label for="subject" class="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input type="text" id="subject" name="subject" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400" placeholder="Question about services" required>
            </div>
            <div>
              <label for="message" class="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea id="message" name="message" rows="5" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400" placeholder="Your message..." required></textarea>
            </div>
            <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:scale-105">
              Send Message
            </button>
          </form>
        </div>

        <!-- Contact Information Card -->
        <div class="bg-white p-8 rounded-xl shadow-2xl text-gray-700">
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
/* Removed previous dark theme styles */
</style>
