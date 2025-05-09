<template>
  <div class="bg-gray-50 text-gray-800">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20 px-4 shadow-lg">
      <div class="container mx-auto text-center">
        <h1 class="text-5xl font-bold mb-6 leading-tight">
          Welcome to Our Awesome Platform!
        </h1>
        <p class="text-xl mb-10 max-w-2xl mx-auto">
          Discover innovative solutions, connect with a vibrant community, and take your projects to the next level. We are here to help you succeed.
        </p>
        <button class="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg shadow-md transition duration-300 transform hover:scale-105">
          Get Started Today
        </button>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 px-4">
      <div class="container mx-auto">
        <h2 class="text-4xl font-bold text-center mb-12 text-gray-700">Why Choose Us?</h2>
        <div class="grid md:grid-cols-3 gap-10">
          <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <img src="https://picsum.photos/seed/featureA/100/100" alt="Creative Solutions" class="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-blue-200">
            <h3 class="text-2xl font-semibold mb-3 text-center text-blue-600">Creative Solutions</h3>
            <p class="text-gray-600 leading-relaxed text-center">
              We provide cutting-edge and creative solutions tailored to your unique needs, ensuring your project stands out.
            </p>
          </div>
          <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <img src="https://picsum.photos/seed/featureB/100/100" alt="Expert Team" class="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-green-200">
            <h3 class="text-2xl font-semibold mb-3 text-center text-green-600">Expert Team</h3>
            <p class="text-gray-600 leading-relaxed text-center">
              Our team of experienced professionals is dedicated to delivering high-quality results and exceptional service.
            </p>
          </div>
          <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <img src="https://picsum.photos/seed/featureC/100/100" alt="Global Impact" class="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-purple-200">
            <h3 class="text-2xl font-semibold mb-3 text-center text-purple-600">Global Impact</h3>
            <p class="text-gray-600 leading-relaxed text-center">
              Join a platform with a global reach, connecting you with opportunities and collaborators worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Detailed Content Section -->
    <section class="py-16 px-4 bg-gray-100">
      <div class="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div class="order-2 md:order-1">
          <h2 class="text-3xl font-bold mb-6 text-gray-700">Unlock Your Potential</h2>
          <p class="text-gray-600 leading-relaxed mb-4">
            Our platform offers a comprehensive suite of tools and resources designed to empower you. Whether you're a startup, an established business, or an individual creator, we have something for you.
          </p>
          <ul class="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Access to exclusive content and tutorials.</li>
            <li>Collaboration tools to work with your team seamlessly.</li>
            <li>Advanced analytics to track your progress.</li>
            <li>Dedicated support to assist you every step of the way.</li>
          </ul>
          <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 transform hover:scale-105">
            Learn More
          </button>
        </div>
        <div class="order-1 md:order-2">
          <img src="https://picsum.photos/seed/detailedContent/600/450" alt="Unlock Potential" class="rounded-xl shadow-2xl w-full h-auto object-cover">
        </div>
      </div>
    </section>

    <!-- Call to Action Section -->
    <section class="py-20 px-4 bg-blue-500 text-white">
      <div class="container mx-auto text-center">
        <h2 class="text-4xl font-bold mb-6">Ready to Get Started?</h2>
        <p class="text-xl mb-10 max-w-xl mx-auto">
          Join thousands of satisfied users and begin your journey with us today. It's quick and easy to sign up!
        </p>
        <button class="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-10 rounded-lg text-xl shadow-lg transition duration-300 transform hover:scale-105">
          Sign Up Now
        </button>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
// No specific script needed for this improved static homepage design
// You can add data fetching or methods if this page becomes dynamic
</script>

<style scoped>
/* Scoped styles can be added here if needed, but Tailwind should cover most cases */
/* Example:
.hero-bg-custom {
  background-image: url('your-custom-image.jpg');
}
*/
</style>
