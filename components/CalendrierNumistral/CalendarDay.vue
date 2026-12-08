<template>

    <NuxtLink :to="`/calendrier-numistral/${day.index}${spoil ? '?spoil' : ''}`" 
        :style
        class="grid place-items-center border border-white/40 p-4 text-center min-h-[15vh] hover:border-white/80 rounded-md bg-teal-700 relative bg-cover bg-center"> 

        <NuxtImg v-if="!isPassed" src="calendrier-numistral/logonumicerf.png" alt="Logo Numistral - version Noël" class="h-12" />

        <UAvatar v-if = "isPassed" :text ="day.index.toString()" size="md" class = "absolute top-3 left-4 opacity-70 filter invert font-[fraunces] [&>*]:!font-bold"
            :class = "{'opacity-100 border-black  border-2' : currentDay == day.index}" />
        <div v-else class="day_nb absolute top-1 left-2 text-lg font-bold">{{ day.index }}</div>

        <span v-if="isPassed"
            class="lg:!flex hidden items-center justify-center absolute bottom-0 h-12 w-full left-0 font- font-semibol tracking-wider
            bg-white/60 backdrop-blur-[5px] backdrop-saturate-[100%] border border-white/30 
            rounded-md rounded-tl-none rounded-tr-none text-black px-1 overflow-ellipsis whitespace-nowrap text-wrap capitalize">
            {{ day.label }}
        </span>
    </NuxtLink>

</template>

<script setup>

const props = defineProps({
    day: {
        type: Object,
        required: true
    }
})

const route = useRoute()
const spoil = route.query.spoil !== undefined

const currentDay = new Date().getDate()
const isPassed = spoil || props.day.index <= currentDay

const url = 'https://dev-lab-one.vercel.app/calendrier-numistral/compressed/'
const style = isPassed  ? { 'background-image': 'url(' + url + props.day.image + ')' } 
                        : { 'background-image': 'none' }

</script>

<style scoped></style>