<template>
    <main class="advent-container mt-[-15px]">
        <AppSnowFlakes />

        <CalendrierNumistralHeader :show-hr="false"/>

        <section v-auto-animate id="calendar-grid" class="grid grid-cols-4 md:grid-cols-6 gap-4 my-5" >
            <CalendrierNumistralCalendarDay v-for="(day, index) in days" :key="index" :day />
        </section>
    </main>
</template>

<script setup>

// parse le fichier content\calendrier-numistral\calendrier-numistral.csv
const { data: daysConf } = await useAsyncData("calendrier-numistral", () =>
  queryContent("/calendrier-numistral").find()
);

const days = computed(() => daysConf.value?.[0]?.body)
const baseUrl = 'https://dev-lab-one.vercel.app/'
const title  = "Le calendrier de l'avent Numistral";
const description = "Bibliothèque numérique patrimoniale du site universitaire alsacien - Découvrez une nouvelle image chaque jour !" ;
useSeoMeta({
  title,
  description,
  author: "arthur.brody@bnu.fr",
  ogImage: baseUrl + "calendrier-numistral/og_image.png",
  ogUrl: baseUrl + "calendrier-numistral",
  ogType: "website",
  ogTitle: title,
  ogDescription: description,
  robots: "index, follow",
  themeColor: "teal",
});
</script>

<style >

/*  overriding max-width and bg for this specific page */
body:has(.advent-container){
    background: linear-gradient(90deg, rgba(6, 61, 92, 1) 0%, rgb(5, 51, 78) 49%, rgb(4, 36, 54) 100%);
    color: white;

    .my-override-container{
        max-width: 1200px;
    }
    footer{
        display: none;
    }
}

</style>