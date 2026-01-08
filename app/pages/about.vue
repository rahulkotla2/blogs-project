
<template>
  <article class="prose dark:prose-invert prose-h1:text-2xl max-w-none">
    <ContentRenderer v-if="about" :value="about" />
  </article>
</template>

<script setup>
const { data: about } = await useAsyncData('/about', () => {
  return queryCollection('pages').path('/about').first()
})
console.log(about.value)


useSeoMeta({
  title: about.value.title,
  description: about.value.description,
})

</script>

