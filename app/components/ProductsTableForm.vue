<template>
  <div class="products-table">
    <UiButton :disabled="!hasChanges" className="save" @click="saveChanges">
      Сохранить
    </UiButton>

    <div class="table">
      <div class="row header-row">
        <div>Название</div>
        <div>Количество</div>
        <div>Цена</div>
        <div>Цвет</div>
      </div>

      <div v-for="(p, i) in productsFormData" :key="i" class="row">
        <div class="name">{{ p.name }}</div>
        <UiInput
          name="quantity" 
          v-model="p.quantity" 
          type="number" 
          :defaultValue="props.products[i]?.quantity"
          :error="errors[i]?.quantity" 
          @blur="handleFieldBlur(i, 'quantity')"
        />
        <UiInput
          name="price" 
          v-model="p.price" 
          type="number" 
          :defaultValue="props.products[i]?.price"
          :error="errors[i]?.price" 
          @blur="handleFieldBlur(i, 'price')"
        />
        <UiSelect 
          name="color"
          v-model="p.color" 
          :options="colors"
          :error="errors[i]?.color"
          @blur="handleFieldBlur(i, 'color')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ products: Product[] }>();
const emit = defineEmits(['save']);

const productsFormData = ref<Product[]>([]);
const errors = ref<Record<number, { quantity?: boolean; price?: boolean; color?: boolean }>>({});

const hasChanges = computed(() => {
  return productsFormData.value.some((product, index) => {
    const originalProduct = props.products[index];
    if (!originalProduct) return false;
    
    return product.quantity !== originalProduct.quantity ||
           product.price !== originalProduct.price ||
           product.color !== originalProduct.color;
  });
});

watch(
  () => props.products,
  (newVal) => {
    productsFormData.value = newVal.map(p => ({ ...p }));
    errors.value = {};
  },
  { immediate: true, deep: true }
);

function validateQuantity(value: string | number | null): boolean {
  if (value === null || value === '') return false;
  const num = typeof value === 'string' ? Number(value) : value;
  return Number.isInteger(num) && num > 0;
}

function validatePrice(value: string | number | null): boolean {
  if (value === null || value === '') return false;
  
  const num = typeof value === 'string' ? Number(value) : value;
  return !isNaN(num) && num > 0;
}

function validateColor(value: string | null): boolean {
  return !!value;
}

function validateForm() {
  const newErrors: typeof errors.value = {};
  
  productsFormData.value.forEach((product, index) => {
    const productErrors: { quantity?: boolean; price?: boolean; color?: boolean } = {};
    
    if (!validateQuantity(product.quantity)) {
      productErrors.quantity = true;
    }
    
    if (!validatePrice(product.price)) {
      productErrors.price = true;
    }

    if (!validateColor(product.color)) {
      productErrors.color = true;
    }
    
    if (Object.keys(productErrors).length > 0) {
      newErrors[index] = productErrors;
    }
  });
  
  return newErrors;
}

function handleFieldBlur(index: number, field: 'quantity' | 'price' | 'color') {
  const product = productsFormData.value[index];
  if (!product) return;

  let isValid = false;
  
  switch (field) {
    case 'quantity':
      isValid = validateQuantity(product.quantity);
      break;
    case 'price':
      isValid = validatePrice(product.price);
      break;
    case 'color':
      isValid = validateColor(product.color);
      break;
  }

  if (isValid && errors.value[index]?.[field]) {
    const newErrors = { ...errors.value[index] };
    delete newErrors[field];
    
    if (Object.keys(newErrors).length === 0) {
      const newErrorsObj = { ...errors.value };
      delete newErrorsObj[index];
      errors.value = newErrorsObj;
    } else {
      errors.value = {
        ...errors.value,
        [index]: newErrors
      };
    }
  }
}

const colors = ['Белый', 'Чёрный', 'Синий', 'Красный', 'Зелёный', 'Серебристый'];

function saveChanges() {
  const validationErrors = validateForm();
  
  if (Object.keys(validationErrors).length === 0) {
    errors.value = {};
    emit('save', productsFormData.value);
  } else {
    errors.value = validationErrors;
  }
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