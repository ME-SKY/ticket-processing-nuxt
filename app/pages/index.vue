<template>
  <div class="tickets">
    <h3>Заявки</h3>
    <TicketsTable :tickets="data" :changedTickets="changedTickets" @edit="onEdit" />
  </div>
</template>

<script setup lang="ts">
const router = useRouter();

const changedTickets = ref<number[]>([]);
const data = await useApi().getTableData();

onMounted(() => {
  const { getChangedTicketIds } = useLocalTickets()
  changedTickets.value = getChangedTicketIds()
})

function onEdit(id: number) {
  router.push(`/edit/${id}`);
}

console.log('data', data);
</script>

<style scoped lang="scss">
.tickets {
  h3 {
    padding: 18px 24px;
    border-bottom: 1px solid #eee;
  }
}
</style>