<template>
  <div class="tickets">
    <h2>Заявки</h2>
    <TicketsTable :tickets="data" :changedTickets="changedTickets" @edit="onEdit" @save="onSave" />
  </div>
</template>

<script setup lang="ts">
const router = useRouter();

const changedTickets = ref<number[]>([]);
const api = useApi();
const data = await api.getTableData();
const { getChangedTicketIds, load, clearAllMatchingPrefix } = useLocalTickets();

onMounted(() => {
  console.log('onMounted');
  changedTickets.value = getChangedTicketIds()
})

function onEdit(id: number) {
  router.push(`/edit/${id}`);
}

async function onSave(id: number) {
  const ticketToSave = load(id);
  api.sendRequest({id: id, products: ticketToSave}).then((resData) => {
    console.log(resData);
    clearAllMatchingPrefix();
    changedTickets.value = getChangedTicketIds()
    // OR window.location.reload();
  });
}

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