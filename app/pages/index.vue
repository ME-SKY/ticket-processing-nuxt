<template>
  <Sidebar />
  <TicketsTable :tickets="tickets" />
</template>

<script setup lang="ts">
const { tickets } = useApi().getTableData();
</script>