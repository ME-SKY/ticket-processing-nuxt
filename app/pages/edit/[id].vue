<template>
  <div class="products">
    <div class="header">
      <button @click="$router.back()" class="back">
        IconsBack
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
  padding: 0 24px 24px 24px;
}
.loading {
  text-align: center;
  padding: 40px;
  color: #777;
}

.header {
  display: flex;
  flex-flow: row nowrap;
  gap: 12px;
  margin-bottom: 12px;
}
</style>
