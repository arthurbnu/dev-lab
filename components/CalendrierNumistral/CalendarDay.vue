<template>

    <NuxtLink :to="day.href" :style="day.style"
        class="grid place-items-center border border-white/40 p-4 text-center min-h-[15vh] hover:border-white/80 rounded-md bg-teal-700 relative bg-cover bg-center group"> 
        <template v-if = "day.isPassed">
            <UAvatar :text ="day.index" size="md" class = "absolute top-3 left-4 opacity-70 filter invert font-[fraunces] [&>*]:!font-bold" />
            <span class="lg:!flex hidden items-center justify-center absolute bottom-0 h-12 w-full left-0 font-semibol tracking-wider
                bg-white/60 backdrop-blur-[5px] border border-white/30 
                rounded-md rounded-t-none text-black capitalize group-hover:brightness-125">
                {{ day.label }}
            </span>
        </template>

        <template v-else>
            <div class="day_nb absolute top-1 left-2 text-lg font-bold">{{ day.index }}</div>
            <NuxtImg src="calendrier-numistral/logonumicerf.png" alt="Logo Numistral - version Noël" class="h-12" />
        </template>

    </NuxtLink>

</template>

<script setup>

const props = defineProps({
    day: {
        type: Object,
        required: true
    }
})

</script>