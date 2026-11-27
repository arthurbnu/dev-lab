<template>
    <main class="advent-container mt-[-15px]">
        <!-- Flocons de neige -->
        <div class="snowflakes" aria-hidden="true">
            <div class="snowflake" v-for="i in 30" 
            :key="i" :style="{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 10}s`, animationDuration: `${8 + Math.random() * 12}s` }">❄</div>
        </div>

        <CalendrierNumistralHeadings />

        <div v-auto-animate id="calendar-grid" class="grid grid-cols-4 md:grid-cols-6 gap-4 my-5" >
            <!-- :class = "{ 'opacity-50': !ready }"> -->
            <!--  current day img bg if already passed -->
            <NuxtLink v-for="(day, index) in days" :key="index" 
            :to="`/calendrier-numistral/${index + 1}`"
            class="calendar-day border border-white/40 p-4 text-center min-h-[13vh] hover:border-white/60 rounded-md bg-teal-700 relative bg-cover bg-center"
            :style="alreadyPassed(index) ? 'background-image : url(' + day.image.replace('calendrier-numistral/calendrier-numistral', 'calendrier-numistral') + ')' : 'background-image: none'">
                <!-- <span class="block text-black font-bold w-15 h-15 bg-white rounded-full">{{ index + 1 }}</span> -->
                <NuxtImg v-if = "!alreadyPassed(index)" src="calendrier-numistral/logonumicerf.png" alt="Logo Numistral" class="h-12 filter  m-auto my-8 "/>

                <!-- <UAvatar v-if = "alreadyPassed(index)" :text ="index + 1" size="md" class = "bg-white text-black" color = "black"></UAvatar> -->
                 <div v-if = "alreadyPassed(index)" class = "bg-white w-8 h-6 text-black rounded-lg text-lg font-bold font-[fraunces]">{{ index + 1 }}</div>
                 <div v-else class = "day_nb absolute top-3 left-4 text-lg font-bold">{{ index + 1 }}</div>
                <!-- <NuxtImg src="calendrier-numistral/logo-numistral.svg" alt="Logo Numistral" class="h-10 filter invert m-auto my-3 "/> -->
                <span v-if = "alreadyPassed(index)" class = "flex items-center justify-center absolute bottom-0 h-12 w-full bg-white left-0 rounded-md rounded-tl-none rounded-tr-none text-black">
                    {{ alreadyPassed(index) ? day.label : index }}
                </span>
            </NuxtLink>
        </div>


    </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import daysConfig from "@/assets/days.json"
const days = ref(daysConfig)

// const currentDay = new Date().getDate()
const currentDay = 6
const alreadyPassed = (index: number) => index + 1 < currentDay
// number of day in the month
// const dayNumber = currentDay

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

.day_nb {
    font-family: Fraunces, serif;
}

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