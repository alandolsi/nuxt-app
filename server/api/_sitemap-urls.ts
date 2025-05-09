import { defineEventHandler } from 'h3';

export default defineEventHandler(async (event) => {
  // In a real application, you would fetch these URLs from a database or other source.
  const dynamicRoutes = [
    { loc: '/products/dynamic-product-1', lastmod: new Date().toISOString() },
    { loc: '/products/dynamic-product-2', lastmod: new Date().toISOString() },
    // Add more dynamic routes here
  ];

  // Example: Fetching blog posts
  // const posts = await $fetch('/api/posts'); // Assuming you have an endpoint for posts
  // const postRoutes = posts.map(post => ({ loc: `/blog/${post.slug}`, lastmod: post.updatedAt }));

  return [
    ...dynamicRoutes,
    // ...postRoutes,
  ];
});
