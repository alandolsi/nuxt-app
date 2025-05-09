<template>
  <div class="container mx-auto px-4 py-8">
    <header class="text-center mb-16">
      <h1 class="text-5xl font-bold text-gray-800 mb-4">Our Services</h1>
      <p class="text-xl text-gray-600 max-w-2xl mx-auto">
        We offer a wide range of innovative and tailored services to help you achieve your goals. Explore our offerings below.
      </p>
    </header>

    <!-- Services Grid -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      <!-- Service 1: Web Development -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
        <img src="https://picsum.photos/seed/serv1/600/400" alt="Web Development Service" class="w-full h-56 object-cover">
        <div class="p-8">
          <h2 class="text-2xl font-semibold text-gray-800 mb-3">Web Development</h2>
          <p class="text-gray-600 mb-6">
            Crafting beautiful, responsive, and high-performing websites tailored to your business needs. From e-commerce to portfolios.
          </p>
          <a href="#" class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition duration-300">
            Learn More
          </a>
        </div>
      </div>

      <!-- Service 2: Mobile App Development -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
        <img src="https://picsum.photos/seed/serv2/600/400" alt="Mobile App Development Service" class="w-full h-56 object-cover">
        <div class="p-8">
          <h2 class="text-2xl font-semibold text-gray-800 mb-3">Mobile App Development</h2>
          <p class="text-gray-600 mb-6">
            Building intuitive and engaging mobile applications for iOS and Android platforms that captivate your users.
          </p>
          <a href="#" class="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow transition duration-300">
            Learn More
          </a>
        </div>
      </div>

      <!-- Service 3: UI/UX Design -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
        <img src="https://picsum.photos/seed/serv3/600/400" alt="UI/UX Design Service" class="w-full h-56 object-cover">
        <div class="p-8">
          <h2 class="text-2xl font-semibold text-gray-800 mb-3">UI/UX Design</h2>
          <p class="text-gray-600 mb-6">
            Creating user-centered designs that are both aesthetically pleasing and highly functional, ensuring a seamless user experience.
          </p>
          <a href="#" class="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition duration-300">
            Learn More
          </a>
        </div>
      </div>

      <!-- Service 4: Digital Marketing -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
        <img src="https://picsum.photos/seed/serv4/600/400" alt="Digital Marketing Service" class="w-full h-56 object-cover">
        <div class="p-8">
          <h2 class="text-2xl font-semibold text-gray-800 mb-3">Digital Marketing</h2>
          <p class="text-gray-600 mb-6">
            Boost your online presence with our comprehensive digital marketing strategies, including SEO, SMM, and content marketing.
          </p>
          <a href="#" class="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg shadow transition duration-300">
            Learn More
          </a>
        </div>
      </div>

      <!-- Service 5: Cloud Solutions -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
        <img src="https://picsum.photos/seed/serv5/600/400" alt="Cloud Solutions Service" class="w-full h-56 object-cover">
        <div class="p-8">
          <h2 class="text-2xl font-semibold text-gray-800 mb-3">Cloud Solutions</h2>
          <p class="text-gray-600 mb-6">
            Leverage the power of the cloud with our scalable and secure cloud computing services, including AWS, Azure, and Google Cloud.
          </p>
          <a href="#" class="inline-block bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg shadow transition duration-300">
            Learn More
          </a>
        </div>
      </div>

      <!-- Service 6: IT Consulting -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
        <img src="https://picsum.photos/seed/serv6/600/400" alt="IT Consulting Service" class="w-full h-56 object-cover">
        <div class="p-8">
          <h2 class="text-2xl font-semibold text-gray-800 mb-3">IT Consulting</h2>
          <p class="text-gray-600 mb-6">
            Expert advice and strategic planning to optimize your IT infrastructure and drive business growth through technology.
          </p>
          <a href="#" class="inline-block bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow transition duration-300">
            Learn More
          </a>
        </div>
      </div>
    </div>

    <!-- Call to Action Section -->
    <section class="mt-20 py-16 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-xl">
      <div class="container mx-auto text-center px-6">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
        <p class="text-lg md:text-xl mb-8 max-w-xl mx-auto">
          Let's discuss how our services can help you achieve your vision. Get in touch with us today for a free consultation.
        </p>
        <a href="/contact" class="bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-bold py-4 px-8 rounded-lg shadow-md text-lg transition duration-300">
          Contact Us Now
        </a>
      </div>
    </section>

  </div>
</template>

<script>
export default {
  name: 'ServicesPage'
}
</script>

<style scoped>
/* Add any page-specific styles if needed */
</style>