import { tickets } from "../data/tickets" 

export default defineEventHandler(async(event) => {
  await new Promise((resolve) => setTimeout(resolve, 2000)) // имитируем задержку
  return tickets;
})
