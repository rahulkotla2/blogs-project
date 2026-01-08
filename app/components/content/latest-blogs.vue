<template>
  <BlogPosts v-slot="{ blogs }" :limit="limit">
    <div v-for="value in blogs" :key="value.id">
      <NuxtLink :to="value.path">
        {{ value.title }}
      </NuxtLink>
    </div>
  </BlogPosts>
</template>

<script setup>
defineProps({
  limit: {
    type: Number,
    default: null,
  },
});
</script>
