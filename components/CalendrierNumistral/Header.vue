<template>
    <header class="header-section space-y-4 flex flex-col ">
            <h1 class = "text-xl md:text-3xl flex gap-4">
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
    </header>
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
