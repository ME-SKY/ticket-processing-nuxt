<template>
  <div class="tickets">
    <h2>Заявки</h2>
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
  h2 {
    font-size: 24px;
    line-height: 130%;
    padding: 18px 24px;
    border-bottom: 1px solid #eee;
  }
}
</style>