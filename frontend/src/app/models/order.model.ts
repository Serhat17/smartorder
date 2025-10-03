import { MenuItem } from './menu-item.model';

export interface Order {
  id?: number;
  table: RestaurantTable;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  updatedAt?: string;
  customerNotes?: string;
  waiter?: any;
}

export interface OrderItem {
  id?: number;
  menuItem: MenuItem;
  quantity: number;
  priceAtOrder: number;
  specialInstructions?: string;
  subtotal: number;
}

export interface RestaurantTable {
  id?: number;
  tableNumber: string;
  capacity: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'RESERVED';
  qrCode: string;
}

export type OrderStatus = 
  | 'PENDING' 
  | 'CONFIRMED' 
  | 'IN_PROGRESS' 
  | 'READY_IN_10_MIN' 
  | 'READY' 
  | 'COMPLETED' 
  | 'CANCELLED';

export interface OrderRequest {
  tableId: number;
  customerNotes?: string;
  items: {
    menuItemId: number;
    quantity: number;
    specialInstructions?: string;
  }[];
}
