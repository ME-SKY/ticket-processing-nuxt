<template>
  <div class="products">
    <div class="header">
      <button @click="$router.back()" class="back">
        <IconsArrowBack />
      </button>
      <h2>Товары</h2>
    </div>
    <!-- <div v-if="loading" class="loading">Загрузка...</div> -->
    
      <ProductsTable :products="products" @save="handleSave" />

  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'products'
})
const route = useRoute()
const router = useRouter()

const { getProducts } = useApi()
const { hasLocal, load, save, registerChangedTicket } = useLocalTickets()

const id = Number(route.params.id)
const products = ref<any[]>([])
const loading = ref(true)

onMounted(async () => {
  if (hasLocal(id)) {
    products.value = load(id)
  } else {
    const fetched = await getProducts(id)
    products.value = fetched
    save(id, fetched)
  }
  loading.value = false
})

function handleSave(updated: Product[]) {
  save(id, updated)
  registerChangedTicket(id)
  router.push('/')
}
</script>

<style scoped land="scss">
.products {
  position: relative;
  padding: 0 0 24px;
}
.loading {
  text-align: center;
  padding: 40px;
  color: #777;
}

.header {
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  padding: 18px 24px;
  border-bottom: 1px solid #eee;

  h2 {
    font-size: 24px;
    line-height: 130%;
  }

  /* ::after {
    content: '';
    width: 100%;
    height: 1px;
    background: #5a6374;
  } */
}

.back {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: none;
  border: none;
  cursor: pointer;
}
</style>
