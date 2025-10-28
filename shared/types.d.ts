declare global {
  type ISODateString = string
  type TicketStatus = 'draft' | 'sent' | 'error' | string
  type ColorOption = 'red' | 'green' | 'blue' | 'black' | 'white'

  interface Ticket {
    id: number
    status: TicketStatus
    result: string
    date: ISODateString
  }

  interface Product {
    id: number
    name: string
    quantity: number
    price: number
    color: ColorOption
  }
}

export {}
