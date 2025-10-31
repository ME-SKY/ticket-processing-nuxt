<template>
  <button :disabled="!isValid" class="save" @click="saveChanges">Сохранить</button>

  <div class="table">
    <div class="row header-row">
      <div>Название</div>
      <div>Количество</div>
      <div>Цена</div>
      <div>Цвет</div>
    </div>

    <div v-for="(p, i) in productsData" :key="i" class="row">
      <div>{{ p.name }}</div>
      <UiInput v-model="p.quantity" type="quantity" :rule="val => Number.isInteger(Number(val))" />
      <UiInput v-model="p.price" type="price" :rule="val => /^\d+(\.\d+)?$/.test(val) && Number(val) > 0" />
      <UiSelect v-model="p.color" :options="colors" />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ products: Product[] }>();
const emit = defineEmits(['save']);

const productsData = ref<Product[]>([]);

watch(() => props.products, (newVal) => {
  productsData.value = newVal.map(p => ({ ...p }))
}, { immediate: true, deep: true });

const colors = ['Белый', 'Чёрный', 'Синий', 'Красный', 'Зелёный', 'Жёлтый']

const isValid = computed(() =>
  productsData.value.every(p =>
    Number.isInteger(Number(p.quantity)) &&
    /^\d+(\.\d+)?$/.test(String(p.price)) &&
    Number(p.price) > 0 &&
    p.color
  )
)

function saveChanges() {
  emit('save', productsData.value)
}
</script>

<style scoped lang="scss">
.products {
  display: flex;
  flex-direction: column;
  gap: 16px;

  .save {
      background: #ff7d00;
      border: none;
      color: white;
      border-radius: 6px;
      padding: 8px 16px;
      cursor: pointer;

      &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
    }

  .table {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px 12px;

    .header-row {
      font-weight: bold;
      color: #555;
    }

    .row {
      display: contents; // чтобы grid растягивал строки по всем колонкам
    }
  }
}
</style>
