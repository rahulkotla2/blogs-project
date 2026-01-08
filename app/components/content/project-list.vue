<template>
  <div class="not-prose">
    <section v-if="pending">Loading...</section>
    <section v-else-if="error">Error: {{ error.message }}</section>
    <section v-else>
      <ul class="grid grid-cols-1 gap-4">
        <li
          v-for="project in projects"
          :key="project.id"
          class="border border-gray-200 dark:border-gray-800 rounded-md p-4 hover:bg-gray-200 dark:hover:bg-gray-800 font-mono"
        >
          <a :href="project.html_url" target="_blank">
            <div class="flex justify-between items-center">
              <div class="font-semibold">
                {{ project.name }}
              </div>
              <div>{{ project.stargazers_count }} ★</div>
            </div>
            <p class="text-sm text-gray-500">{{ project.description }}</p>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
const { data, error, pending } = await useFetch(
  "https://api.github.com/users/piotr-jura-udemy/repos"
);

const projects = computed(() =>
  data.value
    .filter((project) => project.description)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
);
</script>
