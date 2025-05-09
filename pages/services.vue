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
      <ServiceCard
        image-src="https://picsum.photos/seed/serv1/600/400"
        alt-text="Web Development Service"
        title="Web Development"
        description="Crafting beautiful, responsive, and high-performing websites tailored to your business needs. From e-commerce to portfolios."
        button-bg-class="bg-blue-600"
        button-hover-bg-class="hover:bg-blue-700"
      />
      <ServiceCard
        image-src="https://picsum.photos/seed/serv2/600/400"
        alt-text="Mobile App Development Service"
        title="Mobile App Development"
        description="Building intuitive and engaging mobile applications for iOS and Android platforms that captivate your users."
        button-bg-class="bg-green-500"
        button-hover-bg-class="hover:bg-green-600"
      />
      <ServiceCard
        image-src="https://picsum.photos/seed/serv3/600/400"
        alt-text="UI/UX Design Service"
        title="UI/UX Design"
        description="Creating user-centered designs that are both aesthetically pleasing and highly functional, ensuring a seamless user experience."
        button-bg-class="bg-purple-600"
        button-hover-bg-class="hover:bg-purple-700"
      />
      <ServiceCard
        image-src="https://picsum.photos/seed/serv4/600/400"
        alt-text="Digital Marketing Service"
        title="Digital Marketing"
        description="Boost your online presence with our comprehensive digital marketing strategies, including SEO, SMM, and content marketing."
        button-bg-class="bg-yellow-500"
        button-hover-bg-class="hover:bg-yellow-600"
      />
      <ServiceCard
        image-src="https://picsum.photos/seed/serv5/600/400"
        alt-text="Cloud Solutions Service"
        title="Cloud Solutions"
        description="Leverage the power of the cloud with our scalable and secure cloud computing services, including AWS, Azure, and Google Cloud."
        button-bg-class="bg-red-500"
        button-hover-bg-class="hover:bg-red-600"
      />
      <ServiceCard
        image-src="https://picsum.photos/seed/serv6/600/400"
        alt-text="IT Consulting Service"
        title="IT Consulting"
        description="Expert advice and strategic planning to optimize your IT infrastructure and drive business growth through technology."
        button-bg-class="bg-indigo-500"
        button-hover-bg-class="hover:bg-indigo-600"
      />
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

<script setup lang="ts">
// ServiceCard will be auto-imported by Nuxt
</script>

<style scoped>
/* Add any page-specific styles if needed */
</style>