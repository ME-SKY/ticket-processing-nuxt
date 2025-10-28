import { products } from "../data/products" 

export default defineEventHandler((event) => {
  setTimeout(() => {
    return products;
  }, 2000);
})
