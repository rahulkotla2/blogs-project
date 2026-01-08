<template>
  <article
    class="prose dark:prose-invert prose-pre:bg-gray-100 dark:prose-pre:bg-gray-800 max-w-none"
  >
    <div class="grid grid-cols-6 gap-16" v-if="blog">
      <div :class="blog.toc ? 'col-span-6 md:col-span-4' : 'col-span-6'"">
        <ContentRenderer :value="blog" />
      </div>
      <div class="col-span-2 not-prose hidden md:block" v-if="blog.toc">
        <aside class="sticky top-8">
          <div class="font-semibold mb-2">Table of Contents</div>
          <TocLinks :links="blog.body.toc.links" :active-id="activeId" />
        </aside>
      </div>
    </div>
    <div v-else>
      <h1>Document not found</h1>
      <p>The document you are looking for does not exist.</p>
      <NuxtLink to="/blog" class="link">Back to blog</NuxtLink>
    </div>
  </article>
</template>

<script setup>
const route = useRoute();
const { data: blog } = await useAsyncData(route.path, () => {
  return queryCollection("blogs").path(route.path).first();
});

useHead(blog.value?.head);
useSeoMeta(blog.value?.seo);

const activeId = ref(null);

onMounted(() => {
  const handleIntersection = (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        activeId.value = entry.target.id;
        console.log(activeId.value);
        break;
      }
    }
  };
  const observer = new IntersectionObserver(handleIntersection, {
    threshold: 0.5,
    root: null,
  });
  const elements = document.querySelectorAll("h1, h2");
  for (const element of elements) {
    observer.observe(element);
  }

  onBeforeUnmount(() => {
    for (const element of elements) {
      observer.unobserve(element);
    }
  });
});
</script>
