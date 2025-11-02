import { ref } from 'vue'


export function useApi() {
  const loading = ref(false)
  const error = ref<string | null>(null)
  const isServer = import.meta.server

  async function getTableData() {
    loading.value = true
    error.value = null
    
    try {
      if (isServer) {
        const { data, error: fetchError } = await useFetch('/api/table-data')
        if (fetchError.value) throw fetchError.value
        return data.value ?? []
      } else {
        const data = await $fetch('/api/table-data')
        return data ?? []
      }
    } catch (e: any) {
      error.value = e?.message || 'Ошибка загрузки заявок'
      return []
    } finally {
      loading.value = false
    }
  }

  async function getProducts(id: number) {
    loading.value = true
    error.value = null
    
    try {
      const data = await $fetch(`/api/products?ticketId=${id}`)
      return data as any[]
    } catch (e: any) {
      error.value = e?.message || 'Error'
      return []
    } finally { loading.value = false }
  }

  async function sendRequest(payload: TicketProducts) {
    loading.value = true
    error.value = null

    console.log('new ticket products data: ', payload);//лог по заданию
    
    try {
      const resp = await $fetch('/api/send', { method: 'POST', body: payload })
      return resp
    } catch (e: any) {
      error.value = e?.message || 'Error'
      return { success: false }
    } finally { loading.value = false }
  }

  return { loading, error, getTableData, getProducts, sendRequest }
}