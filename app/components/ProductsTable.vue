<template>
  <div class="products-table">
    <UiButton :disabled="!isValid" className="save" @click="saveChanges">
      Сохранить
    </UiButton>

    <div class="table">
      <div class="row header-row">
        <div>Название</div>
        <div>Количество</div>
        <div>Цена</div>
        <div>Цвет</div>
      </div>

      <div v-for="(p, i) in productsData" :key="i" class="row">
        <div class="name">{{ p.name }}</div>
        <UiInput v-model="p.quantity" type="quantity" :rule="val => Number.isInteger(Number(val))"
          :defaultValue="props.products[i]?.quantity" />
        <UiInput v-model="p.price" :defaultValue="props.products[i]?.price" type="price"
          :rule="val => /^\d+(\.\d+)?$/.test(val) && Number(val) > 0" />
        <UiSelect v-model="p.color" :options="colors" :changed="isChanged(i, 'color')" />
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

const colors = ['Белый', 'Чёрный', 'Синий', 'Красный', 'Зелёный', 'Серебристый'];

const isValid = computed(() =>
  productsData.value.every(
    p =>
      Number.isInteger(Number(p.quantity)) &&
      /^\d+(\.\d+)?$/.test(String(p.price)) &&
      Number(p.price) > 0 &&
      p.color
  )
);

const isChanged = (index: number, field: keyof Product) => {
  const original = props.products[index]?.[field]
  const current = productsData.value[index]?.[field]
  return original !== current
}

function saveChanges() {
  emit('save', productsData.value);
}
</script>

<style scoped lang="scss">
.products-table {
  margin: 0 24px;
  display: flex;
  flex-flow: column nowrap;
  gap: 20px;
}

.save {
  align-self: flex-end;
  width: 140px;
}

.table {
  display: flex;
  flex-direction: column;
  border: 1px solid #eee;
  border-radius: 16px;
  overflow: hidden;

  .row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    align-items: center;
    gap: 32px;
    padding: 14px 16px;
    border-bottom: 1px solid #eee;
    font-size: 14px;
    line-height: 20px;

    .name {
      color: #4e4e4e;
    }

    &:last-child {
      border-bottom: none;
    }
  }

  .header-row {
    background: #f7f7f7;
    border-bottom: 1px solid #ddd;
    text-align: left;
    padding: 14px 16px;
    font-weight: 600;
    font-size: 14px;
    line-height: 130%;
    color: #8c8c8c;
  }
}
</style>
