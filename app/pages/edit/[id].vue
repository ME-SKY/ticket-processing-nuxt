<template>
  <div class="products">
    <div class="header">
      <button @click="$router.back()" class="back">
        IconsBack
      </button>
      <h2>Товары</h2>
    </div>
    <!-- <div v-if="loading" class="loading">Загрузка...</div> -->
    <div>
      <ProductsTable :products="products" @save="handleSave" />
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'products'
})
const route = useRoute()
const router = useRouter()

const { getProducts } = useApi()
const { hasLocal, load, save } = useLocalTickets()

const id = Number(route.params.id)
const products = ref<any[]>([])
const loading = ref(true)

onMounted(async () => {
  if (hasLocal(id)) {
    console.log('✅ Using local data')
    products.value = load(id)
  } else {
    console.log('⬇️ Fetching from API')
    const fetched = await getProducts(id)
    products.value = fetched
  }
  loading.value = false
})

function handleSave(updated: Product[]) {
  save(id, updated)
  router.push('/')
}
</script>

<style scoped land="scss">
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
