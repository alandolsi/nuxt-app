<template>
    <div class="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div class="container mx-auto max-w-7xl space-y-16">
        <h1 class="text-4xl font-bold text-center mb-12">Test Section</h1>
        <div class="grid md:grid-cols-3 gap-10">
            <p>Counter: {{ counter }}</p>
            <button class="bg-blue-500 text-white px-4 py-2 rounded" @click="incrementCounter">Increment</button>
            <button class="bg-red-500 text-white px-4 py-2 rounded" @click="decrementCounter" >Decrement</button>
        </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';

// Define any data properties needed for this component
const counter = ref(0);

// Define any methods needed for this component
function incrementCounter() {
    counter.value++;
}

function decrementCounter() {
    counter.value--;
}
</script>