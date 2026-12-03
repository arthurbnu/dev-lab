<template>
    <main class="advent-container mt-[-15px]">
        <!-- Flocons de neige -->
        <div class="snowflakes" aria-hidden="true">
            <div class="snowflake" v-for="i in 30" 
            :key="i" :style="{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 10}s`, animationDuration: `${8 + Math.random() * 12}s` }">❄</div>
        </div>

        <CalendrierNumistralHeadings />

        <div v-auto-animate id="calendar-grid" class="grid grid-cols-4 md:grid-cols-6 gap-4 my-5" >
            <CalendrierNumistralCalendarDay v-for="(day, index) in days" :key="index" :day />
        </div>


    </main>
</template>

<script setup>

const { data: daysConf } = await useAsyncData("calendrier-numistral", () =>
  queryContent("/calendrier-numistral").find()
);

watchEffect(() => console.log(daysConf.value?.[0]?.body))
const days = computed(() => daysConf.value?.[0]?.body)

const baseUrl = 'https://dev-lab-one.vercel.app/'
const title  = "Le calendrier de l'avent";
const description = "Découvrez une nouvelle image chaque jour" ;
useSeoMeta({
  title,
  description,
  author: "arthur.brody@bnu.fr",
  ogImage: baseUrl + "calendrier-numistral/og_image.png",
  ogUrl: baseUrl + "calendrier-numistral",
  ogType: "website",
  ogTitle:  "Numistral - " + title,
  ogDescription: description,
//   robots: "index, follow",
// on désactive pour le moment le référencement des robots
  robots: "noindex, nofollow",
  themeColor: "teal",
});
</script>

<style >

/*  overriding max-width and bg for this specific page */
body:has(.advent-container){
    background: linear-gradient(90deg, rgba(6, 61, 92, 1) 0%, rgb(5, 51, 78) 49%, rgb(4, 36, 54) 100%);
    
    .my-override-container{
        max-width: 1200px;
    }
    footer{
        display: none;
    }
}

/* Animation des flocons de neige */
.snowflakes {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1000;
    overflow: hidden;
}

.snowflake {
    position: absolute;
    top: -10%;
    color: white;
    font-size: 1.5em;
    opacity: 0.8;
    animation: fall linear infinite;
    text-shadow: 0 0 5px rgba(255, 255, 255, 0.8);
}

@keyframes fall {
    0% {
        transform: translateY(-10vh) rotate(0deg);
        opacity: 1;
    }
    100% {
        transform: translateY(110vh) rotate(360deg);
        opacity: 0.3;
    }
}
</style>