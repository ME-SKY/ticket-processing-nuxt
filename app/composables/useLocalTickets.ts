function keyFor(id: number | string) { return `nuxt4_tickets_${id}` }

export function useLocalTickets() {
  function hasLocal(id: number) {
    return !!localStorage.getItem(keyFor(id))
  }

  function load(id: number) {
    const raw = localStorage.getItem(keyFor(id))
    if (!raw) return null
    try { return JSON.parse(raw) } catch { return null }
  }

  function save(id: number, products: any[]) {
    localStorage.setItem(keyFor(id), JSON.stringify(products))
  }

  function clear(id: number) {
    localStorage.removeItem(keyFor(id))
  }

  function clearAllMatchingPrefix() {
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith('nuxt4_tickets_')) localStorage.removeItem(k)
    })
  }

  return { hasLocal, load, save, clear, clearAllMatchingPrefix }
}