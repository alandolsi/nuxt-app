<template>
  <div class="mb-12">
    <h2 class="text-3xl font-bold text-center mb-8">Meet the Team</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      <TeamMemberCard
        image-src="https://picsum.photos/150?random=2"
        alt-text="Team Member 1"
        name="John Doe"
        role="CEO & Founder"
      />
      <TeamMemberCard
        image-src="https://picsum.photos/150?random=3"
        alt-text="Team Member 2"
        name="Jane Smith"
        role="CTO"
      />
      <TeamMemberCard
        image-src="https://picsum.photos/150?random=4"
        alt-text="Team Member 3"
        name="Mike Johnson"
        role="Lead Developer"
      />
      <TeamMemberCard
        image-src="https://picsum.photos/150?random=5"
        alt-text="Team Member 4"
        name="Sarah Williams"
        role="Marketing Director"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
// TeamMemberCard will be auto-imported by Nuxt
// No specific script needed for this component
</script>

<style scoped>
/* Scoped styles can be added here if needed */
</style>
