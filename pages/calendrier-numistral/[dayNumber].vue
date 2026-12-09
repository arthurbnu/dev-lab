<template>

    <main class="advent-container mt-[-15px] space-y-8">

        <CalendrierNumistralHeader :show-link="false" />

        <section class="flex items-center gap-5">
            <h3 class="text-xl flex gap-3 items-baseline"> 
                <small >{{ dayNumber == 1 ? "1er" : dayNumber }} décembre </small>
                <span class="text-teal-400 mr-3"> 
                    {{ day.label }}
                </span>
            </h3>
            <NuxtLink to="/calendrier-numistral" class="underline opacity-75 hover:opacity-100">
                Retour au calendrier
            </NuxtLink>
        </section>

        <section class = "grid grid-cols-1 md:grid-cols-2 gap-8">
            <button type="button" @click="open = true" aria-haspopup="dialog" class="cursor-zoom-in text-left">
                <figure>
                    <NuxtImg 
                    :src="'calendrier-numistral/' + day.image" :alt="day.title"
                    :class="day.image === 'default.png' ? 'w-[50%] lg:w-[80%]' : 'w-full'" />
                    <figcaption class="italic">
                        {{ day.title }}
                    </figcaption>
                    <span class="sr-only">Agrandir l'image</span>
                </figure>
            </button>
            <div class = "space-y-4 text-md lg:text-lg">
                <p>{{ day.description }}</p>
                <p v-if = "day.author"><strong>Auteur :</strong> {{ day.author }}</p>
                <p v-if = "day.date"><strong>Date :</strong> {{ day.date }}</p>
                <p v-if = "day.url">
                    <a :href="day.url" target="_blank" class="text-teal-400 underline">Consulter sur Numistral</a>
                </p>
            </div>
        </section>
        
        <UModal fullscreen v-model="open" :ui="{
                background: 'bg-transparent dark:bg-transparent',
                transition: {
                    enter: 'ease-out duration-200',
                    enterFrom: 'opacity-0',
                    enterTo: 'opacity-100',
                    leave: 'ease-in duration-150',
                    leaveFrom: 'opacity-100',
                    leaveTo: 'opacity-0',
                    },}">
            <div class="w-full h-full cursor-zoom-out" @click="open=false">
                <NuxtImg :src="'calendrier-numistral/' + day.image" :alt="day.title" class="h-full object-contain m-auto"/>
            </div>
        </UModal>
    </main>
</template>


<script setup>

const { data: daysConf } = await useAsyncData("calendrier-numistral", () =>
  queryContent("/calendrier-numistral").find()
);
const dialog = ref(null)
const open = ref(false)
const days = daysConf.value?.[0]?.body
const route = useRoute()
const spoil = route.query.spoil !== undefined
const dayNumber = parseInt(route.params.dayNumber)

const currentDayNumber = new Date().getDate()
const diffBetweenTodayAndDay = dayNumber - currentDayNumber
const isTomorrow = diffBetweenTodayAndDay === 1

const comingSoonDay = {
    // index: 0,
    label: "à découvrir bientôt",
    description: `Revenez ici ${isTomorrow ? "demain !" : "dans " + diffBetweenTodayAndDay + " jours !"}`,
    image: "default.png",
    title: "",
    author: "",
    date: "",
    url : ""
}

const day = dayNumber <= currentDayNumber || spoil
                            ? days.find(d => d.index == dayNumber) 
                            : comingSoonDay

const baseUrl = 'https://dev-lab-one.vercel.app/'
const title = "Calendrier Numistral - " + day.title
const description = day.label + " - Découvrez une nouvelle image chaque jour"
const ogImage = dayNumber <= currentDayNumber ? baseUrl + "calendrier-numistral/" + day.image : baseUrl + "calendrier-numistral/og_image.png"
useSeoMeta({
    title,
    description,
    author: "arthur.brody@bnu.fr",
    ogImage: ogImage,
    ogUrl: baseUrl + "calendrier-numistral",
    ogType: "website",
    ogTitle: title,
    ogDescription: description,
    robots: "index, follow",
    themeColor: "teal",
});

</script>
