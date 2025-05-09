<template>
  <!-- Features Section -->
  <section class="py-16 px-4">
    <div class="container mx-auto">
      <h2 class="text-4xl font-bold text-center mb-12 text-gray-700">Why Choose Us?</h2>
      <div class="grid md:grid-cols-3 gap-10">
        <FeatureCard
          image-src="https://picsum.photos/seed/featureA/100/100"
          alt-text="Creative Solutions"
          title="Creative Solutions"
          description="We provide cutting-edge and creative solutions tailored to your unique needs, ensuring your project stands out."
          border-color-class="border-blue-200"
          text-color-class="text-blue-600"
        />
        <FeatureCard
          image-src="https://picsum.photos/seed/featureB/100/100"
          alt-text="Expert Team"
          title="Expert Team"
          description="Our team of experienced professionals is dedicated to delivering high-quality results and exceptional service."
          border-color-class="border-green-200"
          text-color-class="text-green-600"
        />
        <FeatureCard
          image-src="https://picsum.photos/seed/featureC/100/100"
          alt-text="Global Impact"
          title="Global Impact"
          description="Join a platform with a global reach, connecting you with opportunities and collaborators worldwide."
          border-color-class="border-purple-200"
          text-color-class="text-purple-600"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// FeatureCard will be auto-imported by Nuxt 3
// No specific script needed for this component
</script>

<style scoped>
/* Scoped styles can be added here if needed */
</style>
