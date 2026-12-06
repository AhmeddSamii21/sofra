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
  total?: number
  discount?: number
}

export interface FavoriteDish {
  chefId: number
  dishName: string
}

export interface FavoritesState {
  chefIds: number[]
  dishes: FavoriteDish[]
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'orders' | 'offers' | 'chefs'
  time: string
  read: boolean
  createdAt: string
}
