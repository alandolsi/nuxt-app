<template>
  <!-- Features Section -->
  <section class="py-16 px-4">
    <div class="container mx-auto">
      <h2 class="text-4xl font-bold text-center mb-12 text-gray-700">Why Choose Us?</h2>
      <div class="grid md:grid-cols-3 gap-10">
        <FeatureCard
          v-for="feature in features"
          :key="feature.title"
          :image-src="feature.imageSrc"
          :alt-text="feature.altText"
          :title="feature.title"
          :description="feature.description"
          :border-color-class="feature.borderColorClass"
          :text-color-class="feature.textColorClass"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// FeatureCard will be auto-imported by Nuxt 3

const features = [
  {
    imageSrc: "https://picsum.photos/seed/featureA/100/100",
    altText: "Creative Solutions",
    title: "Creative Solutions",
    description: "We provide cutting-edge and creative solutions tailored to your unique needs, ensuring your project stands out.",
    borderColorClass: "border-blue-200",
    textColorClass: "text-blue-600"
  },
  {
    imageSrc: "https://picsum.photos/seed/featureB/100/100",
    altText: "Expert Team",
    title: "Expert Team",
    description: "Our team of experienced professionals is dedicated to delivering high-quality results and exceptional service.",
    borderColorClass: "border-green-200",
    textColorClass: "text-green-600"
  },
  {
    imageSrc: "https://picsum.photos/seed/featureC/100/100",
    altText: "Global Impact",
    title: "Global Impact",
    description: "Join a platform with a global reach, connecting you with opportunities and collaborators worldwide.",
    borderColorClass: "border-purple-200",
    textColorClass: "text-purple-600"
  }
];
</script>

<style scoped>
/* Scoped styles can be added here if needed */
</style>
