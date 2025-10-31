import { products } from "../data/products" 

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const id = Number(query.ticketId);

  // здесь типа должна быть фильтрация по принаджлежности или типа того(но для этого у products надо будет добавить ticketId)
  //const filtered = products.filter(p => p.ticketId === id); для примера чтобы тут могло быть

  await new Promise(resolve => setTimeout(resolve, 2000)); // имитация задержки

  return products;
})
