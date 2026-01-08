<template>
  <slot :blogs="blogs">
    <section class="not-prose font-mono">
      <div class="column text-sm text-gray-400">
        <div class="w-10">Date</div>
        <div>Title</div>
      </div>
      <ul>
        <li v-for="blog in blogs" :key="blog.path">
          <NuxtLink
            :to="blog.path"
            class="column hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <div class="text-gray-500 w-10">
              {{ blog.displayYear ? blog.year : "" }}
            </div>
            <div>{{ blog.title }}</div>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </slot>
</template>

<script setup>
const props = defineProps({
  limit: {
    type: Number,
    default: null,
  },
});

const { data } = await useAsyncData(`blogs-${props.limit}`, () => {
  const query = queryCollection("blogs")
    .where("path", "<>", "/blog")
    .select("path", "title", "publishedAt")
    .order("publishedAt", "DESC")
    if(props.limit) {
      query.limit(props.limit);
    }
    return query.all();
});

const blogs = computed(() => {
  if (!data.value) return [];
  const result = [];
  let lastYear = null;

  for (const blog of data.value) {
    const year = new Date(blog.publishedAt).getFullYear();
    const displayYear = year !== lastYear;
    blog.displayYear = displayYear;
    blog.year = year;
    result.push(blog);
    lastYear = year;
  }
  return result;
});
console.log(blogs.value);
</script>

<style scoped>
.column {
  @apply flex items-center space-x-4 py-2 border-b border-gray-200 dark:border-gray-700;
}
</style>
