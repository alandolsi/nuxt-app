<template>
  <div class="mb-12">
    <h2 class="text-3xl font-bold text-center mb-8">Meet the Team</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      <TeamMemberCard
        v-for="member in teamMembers"
        :key="member.name"
        :image-src="member.imageSrc"
        :alt-text="member.altText"
        :name="member.name"
        :role="member.role"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
// TeamMemberCard will be auto-imported by Nuxt

const teamMembers = [
  {
    imageSrc: "https://picsum.photos/150?random=2",
    altText: "Team Member 1",
    name: "John Doe",
    role: "CEO & Founder"
  },
  {
    imageSrc: "https://picsum.photos/150?random=3",
    altText: "Team Member 2",
    name: "Jane Smith",
    role: "CTO"
  },
  {
    imageSrc: "https://picsum.photos/150?random=4",
    altText: "Team Member 3",
    name: "Mike Johnson",
    role: "Lead Developer"
  },
  {
    imageSrc: "https://picsum.photos/150?random=5",
    altText: "Team Member 4",
    name: "Sarah Williams",
    role: "Marketing Director"
  }
];
</script>

<style scoped>
/* Scoped styles can be added here if needed */
</style>
