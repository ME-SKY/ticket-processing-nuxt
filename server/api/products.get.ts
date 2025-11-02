import { products } from "../data/products" 

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  // const id = Number(query.ticketId);
  await new Promise(resolve => setTimeout(resolve, 2000)); // имитация работы сервера, запрос к бд, и тд
  return products;
})
