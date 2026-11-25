<template>
    <div class="advent-container mt-[-15px]">
        <!-- Flocons de neige -->
        <div class="snowflakes" aria-hidden="true">
            <div class="snowflake" v-for="i in 30" 
            :key="i" :style="{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 10}s`, animationDuration: `${8 + Math.random() * 12}s` }">❄</div>
        </div>
        
        <div class="header-section space-y-4 flex flex-col ">
            <h1 class = "text-2xl md:text-3xl flex gap-4">
                <span class="pine-animated">🎄</span> Calendrier de l'avent Numistral
            </h1>
            <h2 class = "text-teal-600 text-xl">
                Bibliothèque numérique patrimoniale du site universitaire alsacien 
            </h2>
            <a href="https://www.numistral.fr/fr/numistral" target="_blank" class="text-teal-300 underline hover:text-teal-500 flex items-center gap-2">
                Visitez Numistral
            </a>
        </div>

        <div v-auto-animate id="calendar-grid" class="grid grid-cols-4 md:grid-cols-5 gap-4 my-5" >
            <div v-for="day in days" :key="day" class="calendar-day border border-white/40 p-4 text-center min-h-[15vh] backdrop-brightness-50 hover:brightness-110 hover:border-white/60" 
            :class = "{ 'opacity-50': !ready }">
                <span class="text- font-bold">{{ day }}</span>
                <NuxtImg src = "calendrier-numistral/logo-numistral.svg" alt="Logo Numistral" class = "h-10 filter invert m-auto my-3 "/>

            </div>
        </div>


    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'


const days = ref(Array.from({ length: 24 }, (_, i) => i + 1))
const shuffle = (array: any[]) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const ready = ref(false)
onMounted(() => {
    //  wait 1s
    setTimeout(() => {
        days.value = shuffle(days.value)
        ready.value = true
    }, 700)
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

<style scoped>

.pine-animated {
    display: inline-block;
    animation: pinePulse 1.2s ease-in-out infinite, pineBounce 0.9s ease-in-out infinite;
    margin-bottom: 4px;
    margin-top: 4px;
    vertical-align: middle;
}

@keyframes pinePulse {
    0%, 100% { 
        text-shadow: 0 0 0 rgba(74, 222, 128, 0.5);
        transform: scale(1);
    }
    50% { 
        text-shadow: 0 0 12px rgba(74, 222, 128, 0.6), 0 0 24px rgba(74, 222, 128, 0.3);
        transform: scale(1.08);
    }
}

@keyframes pineBounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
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