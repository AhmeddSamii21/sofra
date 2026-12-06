export interface CartItem {
  chefId: number
  dishName: string
  quantity: number
}

export interface OrderItem {
  chefId: number
  dishName: string
  price: number
  quantity: number
}

export interface Order {
  id: string
  number: string
  items: OrderItem[]
  customerName: string
  phone: string
  address: string
  area: string
  deliverySlot: string
  status: string
  createdAt: string
}
