<template>
  <div class="tickets">
    <h3>Заявки</h3>
    <TicketsTable :tickets="data" />
  </div>
</template>

<script setup lang="ts">
const data = await useApi().getTableData();
console.log('data', data);
</script>

<style scoped lang="scss">
.tickets {
  
}
</style>