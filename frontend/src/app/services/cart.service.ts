import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MenuItem } from '../models/menu-item.model';

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  public cart$ = this.cartItems.asObservable();

  addToCart(menuItem: MenuItem, quantity: number = 1, specialInstructions?: string): void {
    const currentCart = this.cartItems.value;
    const existingItem = currentCart.find(item => item.menuItem.id === menuItem.id);

    if (existingItem) {
      existingItem.quantity += quantity;
      if (specialInstructions) {
        existingItem.specialInstructions = specialInstructions;
      }
    } else {
      currentCart.push({ menuItem, quantity, specialInstructions });
    }

    this.cartItems.next([...currentCart]);
  }

  removeFromCart(menuItemId: number): void {
    const currentCart = this.cartItems.value.filter(item => item.menuItem.id !== menuItemId);
    this.cartItems.next(currentCart);
  }

  updateQuantity(menuItemId: number, quantity: number): void {
    const currentCart = this.cartItems.value;
    const item = currentCart.find(item => item.menuItem.id === menuItemId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(menuItemId);
      } else {
        item.quantity = quantity;
        this.cartItems.next([...currentCart]);
      }
    }
  }

  clearCart(): void {
    this.cartItems.next([]);
  }

  getTotal(): number {
    return this.cartItems.value.reduce((total, item) => {
      return total + (item.menuItem.price * item.quantity);
    }, 0);
  }

  getItemCount(): number {
    return this.cartItems.value.reduce((count, item) => count + item.quantity, 0);
  }
}
