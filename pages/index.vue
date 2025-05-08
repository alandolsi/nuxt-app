<script>
export default {
  name: 'HomePage'
}
</script>
<template>
  <div>
    <h1>Welcome to Our Website</h1>
    <!-- schreib ein dummy paragraph in grid mit 2 spalten neben einander und eine dritte spalte darunter mit text und bild, es muss viel lorem ipsum text und generiere einen bild  -->
    <div class="grid grid-cols-2 gap-4">
      <div class="bg-gray-200 p-4">
        <h2>Column 1</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      </div>
      <div class="bg-gray-300 p-4">
        <h2>Column 2</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      </div>
      <div class="bg-gray-400 p-4 col-span-2">
        <h2>Column 3</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <img src="https://via.placeholder.com/150" alt="Placeholder Image" >
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      </div>
    </div>

  </div>
</template>
