<template>
    <main class="advent-container mt-[-15px]">
        <!-- Flocons de neige -->
        <div class="snowflakes" aria-hidden="true">
            <div class="snowflake" v-for="i in 30" 
            :key="i" :style="{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 10}s`, animationDuration: `${8 + Math.random() * 12}s` }">❄</div>
        </div>

        <CalendrierNumistralHeader :show-hr="false"/>

        <section v-auto-animate id="calendar-grid" class="grid grid-cols-4 md:grid-cols-6 gap-4 my-5" >
            <CalendrierNumistralCalendarDay v-for="(day, index) in days" :key="index" :day />
        </section>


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
  robots: "index, follow",
  themeColor: "teal",
});
</script>

<style >

/*  overriding max-width and bg for this specific page */
body:has(.advent-container){
    background: linear-gradient(90deg, rgba(6, 61, 92, 1) 0%, rgb(5, 51, 78) 49%, rgb(4, 36, 54) 100%);

    /* background-color: #0d4769 !important;
background-image: url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M9 0h2v20H9V0zm25.134.84l1.732 1-10 17.32-1.732-1 10-17.32zm-20 20l1.732 1-10 17.32-1.732-1 10-17.32zM58.16 4.134l1 1.732-17.32 10-1-1.732 17.32-10zm-40 40l1 1.732-17.32 10-1-1.732 17.32-10zM80 9v2H60V9h20zM20 69v2H0v-2h20zm79.32-55l-1 1.732-17.32-10L82 4l17.32 10zm-80 80l-1 1.732-17.32-10L2 84l17.32 10zm96.546-75.84l-1.732 1-10-17.32 1.732-1 10 17.32zm-100 100l-1.732 1-10-17.32 1.732-1 10 17.32zM38.16 24.134l1 1.732-17.32 10-1-1.732 17.32-10zM60 29v2H40v-2h20zm19.32 5l-1 1.732-17.32-10L62 24l17.32 10zm16.546 4.16l-1.732 1-10-17.32 1.732-1 10 17.32zM111 40h-2V20h2v20zm3.134.84l1.732 1-10 17.32-1.732-1 10-17.32zM40 49v2H20v-2h20zm19.32 5l-1 1.732-17.32-10L42 44l17.32 10zm16.546 4.16l-1.732 1-10-17.32 1.732-1 10 17.32zM91 60h-2V40h2v20zm3.134.84l1.732 1-10 17.32-1.732-1 10-17.32zm24.026 3.294l1 1.732-17.32 10-1-1.732 17.32-10zM39.32 74l-1 1.732-17.32-10L22 64l17.32 10zm16.546 4.16l-1.732 1-10-17.32 1.732-1 10 17.32zM71 80h-2V60h2v20zm3.134.84l1.732 1-10 17.32-1.732-1 10-17.32zm24.026 3.294l1 1.732-17.32 10-1-1.732 17.32-10zM120 89v2h-20v-2h20zm-84.134 9.16l-1.732 1-10-17.32 1.732-1 10 17.32zM51 100h-2V80h2v20zm3.134.84l1.732 1-10 17.32-1.732-1 10-17.32zm24.026 3.294l1 1.732-17.32 10-1-1.732 17.32-10zM100 109v2H80v-2h20zm19.32 5l-1 1.732-17.32-10 1-1.732 17.32 10zM31 120h-2v-20h2v20z' fill='%230d5681' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E"); */

    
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