<template>

    <main class="advent-container mt-[-15px] space-y-8">

        <CalendrierNumistralHeadings :showLink="false" />

        <div class="flex items-center gap-4">
            <h3 class="text-xl inline"> Jour {{ dayNumber }} - <span class="text-teal-600 mr-3"> {{ day.label }}</span>
            </h3>
            <NuxtLink to="/calendrier-numistral" class="opacity-75 underline hover:opacity-100">Retour au calendrier
            </NuxtLink>
        </div>

        <section class = "grid grid-cols-1 md:grid-cols-2 gap-8">

            <figure>
                <NuxtImg :src="'calendrier-numistral/' + day.image" :alt="day.title" class="w-full" />
                <figcaption class="italic">
                    {{ day.title }}
                </figcaption>
            </figure>

            <div class = "space-y-4">
                <p>{{ day.description }}</p>
                <p><strong>Auteur :</strong> {{ day.author }}</p>
                <p><strong>Date :</strong> {{ day.date }}</p>
                <p>
                    <a :href="day.url" target="_blank" class="text-teal-400 underline">Consulter sur Numistral</a>
                </p>
            </div>
        </section>
    </main>

</template>


<script setup>


import daysConfig from "@/assets/days.json"
const days = ref(daysConfig)
const route = useRoute()
const dayNumber = computed(() => parseInt(route.params.dayNumber))
const day = computed(() => days.value[dayNumber.value - 1])


const baseUrl = 'https://dev-lab-one.vercel.app/'
const title = "Calendrier Numistral - " + day.value.title;
const description = day.value.label + " - Découvrez une nouvelle image chaque jour";
useSeoMeta({
    title,
    description,
    author: "arthur.brody@bnu.fr",
    ogImage: baseUrl + day.value.image,
    ogUrl: baseUrl + "calendrier-numistral",
    ogType: "website",
    ogTitle: title,
    ogDescription: description,
    //   robots: "index, follow",
    // on désactive pour le moment le référencement des robots
    robots: "noindex, nofollow",
    themeColor: "teal",
});

</script>


<style scoped></style>