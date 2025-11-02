declare global {
  type ISODateString = string
  type TicketStatus = 'Активна' | 'Отменена' | 'Выполнена'
  type TicketProcessingStatus = 'В обработке' | 'Доставлено' | 'Неполадки'
  type ColorOption = 'Красный' | 'Зелёный' | 'Синий' | 'Чёрный' | 'Белый' | 'Серебристый' | null

  interface Ticket {
    id: number
    status: TicketStatus
    result: TicketProcessingStatus
    date: ISODateString
  }

  interface Product {
    id: number
    name: string
    quantity: number
    price: number
    color: ColorOption
  }

  interface TicketProducts {
    id: number
    products: Product[]
  }
}

export {}
