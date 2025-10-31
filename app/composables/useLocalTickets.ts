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
    localStorage.setItem(keyFor(id), JSON.stringify(products));
    registerChangedTicket(id);
  }

  function registerChangedTicket(id: number) {
    const changedTicketsJSON = localStorage.getItem('nuxt4_tickets_changed');
    const changedTickets = changedTicketsJSON ? JSON.parse(changedTicketsJSON) : [];
    changedTickets.push(id);
    localStorage.setItem('nuxt4_tickets_changed', JSON.stringify(changedTickets));
  }

  function unregisterChangedTicket(id: number) {
    const changedTicketsJSON = localStorage.getItem('nuxt4_tickets_changed');
    const changedTickets = changedTicketsJSON ? JSON.parse(changedTicketsJSON) : [];
    const index = changedTickets.indexOf(id);
    
    if (index > -1) { 
      changedTickets.splice(index, 1) 
      localStorage.setItem('nuxt4_tickets_changed', JSON.stringify(changedTickets));
    };
  }

  function clearChangedTickets() {
    localStorage.removeItem('nuxt4_tickets_changed');
  }

  function clear(id: number) {
    localStorage.removeItem(keyFor(id));
    unregisterChangedTicket(id);
  }

  function clearAllMatchingPrefix() {
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith('nuxt4_tickets_')) localStorage.removeItem(k)
    })
    clearChangedTickets();
  }

  function getChangedTicketIds() {
    const changedTicketsJSON = localStorage.getItem('nuxt4_tickets_changed');
    return changedTicketsJSON ? JSON.parse(changedTicketsJSON) : [];
  }

  return { hasLocal, load, save, clear, clearAllMatchingPrefix, getChangedTicketIds }
}