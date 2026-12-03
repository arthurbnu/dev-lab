<template>
    <div class="header-section space-y-4 flex flex-col ">
            <h1 class = "text-xl md:text-3xl flex gap-4">
                <!-- <span class="animate-pulse">🎄</span> Calendrier de l'avent Numistral -->
                <span>🎄</span> Calendrier de l'avent Numistral
            </h1>
            <h2 class = "text-lg md:text-xl">
                Bibliothèque numérique patrimoniale du site universitaire alsacien 
            </h2>
            <a v-if="showLink"
                href="https://www.numistral.fr/fr/numistral" target="_blank" class="text-teal-300 underline hover:text-teal-500 flex items-center gap-2">
                Visitez Numistral
            </a>

        <hr v-if="showHr" class = "border-white/40 my-4">

    </div>
</template>

<script setup>

defineProps({
    showLink: {
        type: Boolean,
        default: true
    },
    showHr: {
        type: Boolean,
        default: true
    }
})

</script>

<style scoped>


.pine-animated {
    display: inline-block;
    /* animation: pinePulse 1.2s ease-in-out infinite, pineBounce 0.9s ease-in-out infinite; */
    /* animation: pinePulse 0.9s ease-in-out infinite; */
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



</style>