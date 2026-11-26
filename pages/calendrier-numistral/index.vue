<template>
    <main class="advent-container mt-[-15px]">
        <!-- Flocons de neige -->
        <div class="snowflakes" aria-hidden="true">
            <div class="snowflake" v-for="i in 30" 
            :key="i" :style="{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 10}s`, animationDuration: `${8 + Math.random() * 12}s` }">❄</div>
        </div>

        <CalendrierNumistralHeadings />

        <div v-auto-animate id="calendar-grid" class="grid grid-cols-3 md:grid-cols-5 gap-4 my-5" >
            <!-- :class = "{ 'opacity-50': !ready }"> -->
            <NuxtLink v-for="(day, index) in days" :key="index" 
            :to="`/calendrier-numistral/${index + 1}`"
            class="calendar-day border border-white/40 p-4 text-center min-h-[15vh] backdrop-brightness-50 hover:brightness-110 hover:border-white/60" >
                <span class="text- font-bold">{{ index + 1 }}</span>
                <NuxtImg src="calendrier-numistral/logo-numistral.svg" alt="Logo Numistral" class="h-10 filter invert m-auto my-3 "/>
            </NuxtLink>
        </div>


    </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import daysConfig from "@/assets/days.json"
const days = ref(daysConfig)

// const dayNumbers = ref(Array.from({ length: 24 }, (_, i) => i + 1))
const shuffle = (array: any[]) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const ready = ref(false)
onMounted(() => {
    // setTimeout(() => {
    //     days.value = shuffle(days.value)
    //     ready.value = true
    // }, 700)
})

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

/* // FIX  */
/* // FIX  */
.bg-gray-50{
    background: linear-gradient(90deg, rgba(6, 61, 92, 1) 0%, rgb(18 41 61) 49%, rgba(0, 0, 0, 1) 100%) !important;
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