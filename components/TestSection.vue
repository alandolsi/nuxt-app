<template>
    <div class="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div class="container mx-auto max-w-7xl space-y-16">
        <h1 class="text-4xl font-bold text-center mb-12">Test Section (Pinia Store)</h1>
        <div class="grid md:grid-cols-3 gap-10 items-center">
            <p class="text-xl">Counter: <span class="font-semibold">{{ counter }}</span></p>
            <button class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow-md transition-colors" @click="counterStore.increment()">Increment</button>
            <button class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow-md transition-colors" @click="counterStore.decrement()">Decrement</button>
            <p class="text-xl md:col-span-3 text-center mt-4">Double Counter (Getter): <span class="font-semibold">{{ doubleCounter }}</span></p>
            <p class="text-xl md:col-span-3 text-center">Squared Counter (Getter): <span class="font-semibold">{{ squaredCounter }}</span></p>
            <p class="text-xl md:col-span-3 text-center">Is Even: <span class="font-semibold">{{ isEven }}</span></p>
            <p class="text-xl md:col-span-3 text-center">Is Odd: <span class="font-semibold">{{ isOdd }}</span></p>
            <p class="text-xl md:col-span-3 text-center">Is Positive: <span class="font-semibold">{{ isPositive }}</span></p>
            <p class="text-xl md:col-span-3 text-center">Is Negative: <span class="font-semibold">{{ isNegative }}</span></p>
        </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useCounterStore } from '~/store'; // Nuxt 3 auto-aliases ~/ to srcDir

const counterStore = useCounterStore();

// Destructure state and getters with storeToRefs to keep them reactive
const { counter, doubleCounter, squaredCounter, isEven, isOdd, isPositive, isNegative } = storeToRefs(counterStore);
</script>