<script setup>
import MemoryCard from './MemoryCard.vue';

defineProps(['cards'])

const emits = defineEmits(['flipCard'])

const handleCardClick = (card) => {
  console.log('Foi clicado a card: ' + card.id)
  emits('flipCard', card)
}

</script>


<template>
    <div class="m-auto pt-10 grid gap-10 p-4 max-w-lg grid-cols-4">
        <MemoryCard
        @clicked="handleCardClick"
        v-for="item in cards"
        :key="item.id"
        :card="item"/>
    </div>
</template>

