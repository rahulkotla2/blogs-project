<template>
  <article class="prose dark:prose-invert max-w-none">
    <ContentRenderer v-if="projects" :value="projects" />
  </article>
</template>

<script setup>
const { data: projects } = await useAsyncData("/projects", () => {
  return queryCollection("pages").path("/projects").first();
});
console.log(projects.value);

useSeoMeta({
  title: projects.value.title,
  description: projects.value.description,
});
</script>
