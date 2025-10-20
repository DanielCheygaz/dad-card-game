<template>
  <div class="relative w-30 h-40 leading-40 cursor-pointer
    border-2 border-slate-600 text-2xl text-center ">
    <div class="absolute inset-0 flex items-center justify-center">
      {{ card }}
    </div>
  </div>
</template>
<script setup>
  defineProps(['card'])
</script>
<style scoped></style>
