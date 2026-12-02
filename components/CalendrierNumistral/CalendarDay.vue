<template>

<!--  adds spoil in the link to send towards /calendrier-numistral/${day.index}?spoil -->
    <NuxtLink :to="`/calendrier-numistral/${day.index}${spoil ? '?spoil' : ''}`" :style

        :class = "{'animate-pulse': keepPulsing && day.index === currentDay}"
        class="grid place-items-center border border-white/40 p-4 text-center min-h-[15vh] hover:border-white/60 rounded-md bg-teal-700 relative bg-cover bg-center"> 

        <NuxtImg v-if="!isPassed" src="calendrier-numistral/logonumicerf.png" alt="Logo Numistral - version Noël" class="h-12" />

        <UAvatar v-if = "isPassed" :text ="day.index.toString()" size="md" class = "absolute top-3 left-4 opacity-70 filter invert font-[fraunces] [&>*]:!font-bold" />

        <div v-else class="day_nb absolute top-3 left-4 text-lg font-bold">{{ day.index }}</div>

        <span v-if="isPassed"
            class="lg:!flex hidden items-center justify-center absolute bottom-0 h-12 w-full bg-white left-0 font-[fraunces] font-semibold rounded-md rounded-tl-none rounded-tr-none text-black px-1 overflow-ellipsis whitespace-nowrap text-wrap">
            {{ day.label }}
        </span>
    </NuxtLink>

</template>

<script setup>

const props = defineProps({
    day: {
        type: Object,
        // default: () => ({})
    }
})

//  creates a spoil ref that checks if "spoil" is in url args using use route
const route = useRoute()
const spoil = computed(() => route.query.spoil !== undefined)

const currentDay = new Date().getDate()
const isPassed = computed(() => spoil.value || props.day.index <= currentDay)

const url = 'https://dev-lab-one.vercel.app/calendrier-numistral/'
const style = computed(() => isPassed.value     ? { 'background-image': 'url(' + url + props.day.image + ')' } 
                                                : { 'background-image': 'none' })

// const style = computed(() => isPassed.value     ? { 'background-image': 'url(' + url +encodeURIComponent(props.day.image) + ')' } 


// Current day animates shortly after being loaded
const keepPulsing = ref(true)
onMounted(() => {
    setTimeout(() => {
        keepPulsing.value = false
    }, 3000)
})

</script>

<style scoped></style>