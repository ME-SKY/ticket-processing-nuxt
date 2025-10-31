<template>
  <div class="products-table">
    <button :disabled="!isValid" class="save" @click="saveChanges">
      Сохранить
    </button>

    <div class="table">
      <div class="row header-row">
        <div>Название</div>
        <div>Количество</div>
        <div>Цена</div>
        <div>Цвет</div>
      </div>

      <div v-for="(p, i) in productsData" :key="i" class="row">
        <div>{{ p.name }}</div>
        <UiInput
          v-model="p.quantity"
          type="quantity"
          :rule="val => Number.isInteger(Number(val))"
        />
        <UiInput
          v-model="p.price"
          type="price"
          :rule="val => /^\d+(\.\d+)?$/.test(val) && Number(val) > 0"
        />
        <UiSelect v-model="p.color" :options="colors" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ products: Product[] }>();
const emit = defineEmits(['save']);

const productsData = ref<Product[]>([]);

watch(
  () => props.products,
  (newVal) => {
    productsData.value = newVal.map(p => ({ ...p }));
  },
  { immediate: true, deep: true }
);

const colors = ['Белый', 'Чёрный', 'Синий', 'Красный', 'Зелёный', 'Жёлтый'];

const isValid = computed(() =>
  productsData.value.every(
    p =>
      Number.isInteger(Number(p.quantity)) &&
      /^\d+(\.\d+)?$/.test(String(p.price)) &&
      Number(p.price) > 0 &&
      p.color
  )
);

function saveChanges() {
  emit('save', productsData.value);
}
</script>

<style scoped lang="scss">
.products {
  display: flex;
  flex-direction: column;
  gap: 16px;

  .save {
    align-self: flex-start;
    background: #ff7d00;
    border: none;
    color: white;
    font-weight: 600;
    border-radius: 6px;
    padding: 10px 20px;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover:not(:disabled) {
      background: #ff8c1a;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .table {
    display: flex;
    flex-direction: column;
    border: 1px solid #eee;
    border-radius: 6px;
    overflow: hidden;

    .row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      align-items: center;
      gap: 8px 12px;
      padding: 10px 16px;
      border-bottom: 1px solid #eee;

      &:last-child {
        border-bottom: none;
      }
    }

    .header-row {
      background: #fafafa;
      font-weight: 600;
      color: #555;
      border-bottom: 2px solid #ddd;
    }
  }
}
</style>
