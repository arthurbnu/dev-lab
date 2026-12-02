<template>

    <main class="advent-container mt-[-15px] space-y-8">

        <CalendrierNumistralHeadings :showLink="false" />

        <div class="flex items-center gap-5">
            <h3 class="text-xl flex gap-3 items-baseline"> 
                <small >{{ dayNumber == 1 ? "1er" : dayNumber }} décembre </small>
                <span class="text-teal-400 mr-3"> 
                    {{ day.label }}
                </span>
            </h3>
            <NuxtLink to="/calendrier-numistral" class="opacity-75 underline hover:opacity-100">
                Retour au calendrier
            </NuxtLink>
        </div>

        <section class = "grid grid-cols-1 md:grid-cols-2 gap-8">

            <figure>
                <NuxtImg :src="'calendrier-numistral/' + day.image" :alt="day.title" class="w-full" />
                <figcaption class="italic">
                    {{ day.title }}
                </figcaption>
            </figure>

            <div class = "space-y-4 text-md lg:text-lg">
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

const { data: daysConf } = await useAsyncData("calendrier-numistral", () =>
  queryContent("/calendrier-numistral").find()
);
const days = daysConf.value?.[0]?.body
const route = useRoute()
const spoil = computed(() => route.query.spoil !== undefined)
const dayNumber = parseInt(route.params.dayNumber)

const currentDayNumber = new Date().getDate()
const diffBetweenTodayAndDay = dayNumber - currentDayNumber
const isTomorrow = diffBetweenTodayAndDay === 1

const comingSoonDay = {
    // index: 0,
    label: "à découvrir bientôt",
    description: `Revenez ici ${isTomorrow ? "demain !" : "dans " + diffBetweenTodayAndDay + " jours !"}`,
    image: "default.png",
    title: "à découvrir bientôt",
    author: "...",
    date: "...",
    url : "https://numistral.bnf.fr"
}

const day = dayNumber <= currentDayNumber || spoil.value
                            ? days.find(d => d.index == dayNumber) 
                            : comingSoonDay
                            
const baseUrl = 'https://dev-lab-one.vercel.app/'
const title = "Calendrier Numistral - " + day.title
const description = day.label + " - Découvrez une nouvelle image chaque jour"
useSeoMeta({
    title,
    description,
    author: "arthur.brody@bnu.fr",
    ogImage: baseUrl + day.image,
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