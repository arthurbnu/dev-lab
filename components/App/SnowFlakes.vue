<template>
    <!-- Flocons de neige -->
    <ClientOnly>
        <div class="snowflakes" aria-hidden="true">
            <div class="snowflake" v-for="i in 30" :key="i"
                :style="{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 10}s`, animationDuration: `${8 + Math.random() * 12}s` }">
                {{ whatIsFalling }}
            </div>
        </div>
    </ClientOnly>
</template>

<script setup>
defineProps({
    whatIsFalling: {
        type: String,
        default: '❄'
    }
})
</script>

<style scoped>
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