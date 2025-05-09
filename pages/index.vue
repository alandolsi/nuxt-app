<script>
export default {
  name: 'HomePage'
}
</script>
<template>
  <div>
    <!-- Big Header Section -->
    <header class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 md:p-12 shadow-lg mb-8 md:mb-12">
      <div class="container mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div class="order-2 md:order-1">
          <h1 class="text-4xl md:text-5xl font-bold mb-4 leading-tight">Discover Our Amazing World</h1>
          <p class="text-lg md:text-xl mb-6">
            Explore innovative solutions, breathtaking designs, and connect with a community of creators.
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <button class="bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-bold py-3 px-6 rounded-lg shadow transition duration-300">
            Get Started
          </button>
        </div>
        <div class="order-1 md:order-2">
          <img src="https://picsum.photos/seed/headerimg/600/400" alt="Inspiring Header Image" class="rounded-lg shadow-xl w-full h-auto object-cover">
        </div>
      </div>
      <div class="mt-8 md:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div class="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <img src="https://picsum.photos/seed/icon1/80/80" alt="Icon 1" class="mx-auto mb-2 rounded-full h-16 w-16 object-cover">
          <h3 class="font-semibold">Creative Ideas</h3>
        </div>
        <div class="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <img src="https://picsum.photos/seed/icon2/80/80" alt="Icon 2" class="mx-auto mb-2 rounded-full h-16 w-16 object-cover">
          <h3 class="font-semibold">Expert Team</h3>
        </div>
        <div class="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <img src="https://picsum.photos/seed/icon3/80/80" alt="Icon 3" class="mx-auto mb-2 rounded-full h-16 w-16 object-cover">
          <h3 class="font-semibold">Global Reach</h3>
        </div>
        <div class="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <img src="https://picsum.photos/seed/icon4/80/80" alt="Icon 4" class="mx-auto mb-2 rounded-full h-16 w-16 object-cover">
          <h3 class="font-semibold">24/7 Support</h3>
        </div>
      </div>
    </header>

    <div class="grid grid-cols-2 gap-4 mb-8">
      <div class="bg-gray-200 p-4 rounded-lg shadow">
        <h2>Column 1</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      </div>
      <div class="bg-gray-300 p-4 rounded-lg shadow">
        <h2>Column 2</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      </div>
      <div class="bg-gray-400 p-4 col-span-2 rounded-lg shadow">
        <h2>Column 3 - Full Width</h2>
        <div class="flex flex-col md:flex-row gap-4 items-start">
          <img src="https://picsum.photos/seed/picsum1/200/150" alt="Placeholder Image 1" class="rounded-md mb-4 md:mb-0 md:mr-4">
          <div>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
            <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-blue-200 p-6 rounded-lg shadow-lg">
        <h3 class="text-xl font-semibold mb-2">Feature One</h3>
        <img src="https://picsum.photos/seed/feature1/300/200" alt="Feature One Image" class="w-full h-40 object-cover rounded-md mb-3">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada.</p>
      </div>
      <div class="bg-green-200 p-6 rounded-lg shadow-lg">
        <h3 class="text-xl font-semibold mb-2">Feature Two</h3>
        <img src="https://picsum.photos/seed/feature2/300/200" alt="Feature Two Image" class="w-full h-40 object-cover rounded-md mb-3">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean et tortor at risus viverra adipiscing at in tellus. Integer feugiat scelerisque varius.</p>
      </div>
      <div class="bg-yellow-200 p-6 rounded-lg shadow-lg">
        <h3 class="text-xl font-semibold mb-2">Feature Three</h3>
        <img src="https://picsum.photos/seed/feature3/300/200" alt="Feature Three Image" class="w-full h-40 object-cover rounded-md mb-3">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sit amet nisi condimentum erat iaculis auctor. Sed aliquam ultrices mauris.</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
      <div class="bg-purple-200 p-4 rounded-lg shadow col-span-1 lg:col-span-2">
        <h3 class="text-lg font-medium">Main Content Area</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
        <img src="https://picsum.photos/seed/maincontent/400/200" alt="Main Content Image" class="w-full h-auto object-cover rounded-md my-3">
        <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      </div>
      <div class="bg-pink-200 p-4 rounded-lg shadow">
        <h3 class="text-lg font-medium">Sidebar Item 1</h3>
        <img src="https://picsum.photos/seed/sidebar1/150/100" alt="Sidebar 1 Image" class="w-full h-auto object-cover rounded-md mb-2">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur blandit tempus porttitor.</p>
      </div>
      <div class="bg-indigo-200 p-4 rounded-lg shadow">
        <h3 class="text-lg font-medium">Sidebar Item 2</h3>
        <img src="https://picsum.photos/seed/sidebar2/150/100" alt="Sidebar 2 Image" class="w-full h-auto object-cover rounded-md mb-2">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.</p>
      </div>
    </div>

    <div class="grid grid-flow-col auto-cols-fr gap-4">
      <div class="bg-red-300 p-5 rounded-lg shadow-md">
        <h4 class="font-bold">Info Box 1</h4>
        <p>Short text here. Lorem ipsum.</p>
        <img src="https://picsum.photos/seed/infobox1/100/80" alt="Info Box 1" class="mt-2 rounded">
      </div>
      <div class="bg-teal-300 p-5 rounded-lg shadow-md">
        <h4 class="font-bold">Info Box 2</h4>
        <p>More short text. Dolor sit amet.</p>
        <img src="https://picsum.photos/seed/infobox2/100/80" alt="Info Box 2" class="mt-2 rounded">
      </div>
      <div class="bg-orange-300 p-5 rounded-lg shadow-md">
        <h4 class="font-bold">Info Box 3</h4>
        <p>Even more text. Consectetur adipiscing.</p>
        <img src="https://picsum.photos/seed/infobox3/100/80" alt="Info Box 3" class="mt-2 rounded">
      </div>
       <div class="bg-cyan-300 p-5 rounded-lg shadow-md">
        <h4 class="font-bold">Info Box 4</h4>
        <p>Final piece of text. Elit sed do.</p>
        <img src="https://picsum.photos/seed/infobox4/100/80" alt="Info Box 4" class="mt-2 rounded">
      </div>
    </div>

  </div>
</template>
