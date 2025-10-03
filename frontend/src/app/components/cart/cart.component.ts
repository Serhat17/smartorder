import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CartService, CartItem } from '../../services/cart.service';
import { ApiService } from '../../services/api.service';
import { RestaurantTable, OrderRequest } from '../../models/order.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  @Input() table: RestaurantTable | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() orderPlaced = new EventEmitter<any>();

  cartItems: CartItem[] = [];
  customerNotes = '';
  loading = false;
  tipAmount: number = 0;
  showTipCalculator: boolean = false;
  availableTables: RestaurantTable[] = [];
  selectedTableId: number | null = null;

  constructor(
    public cartService: CartService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
    });
    this.loadAvailableTables();
  }

  loadAvailableTables(): void {
    this.apiService.getTables().subscribe({
      next: (tables) => {
        this.availableTables = tables;
      },
      error: (err) => {
        console.error('Error loading tables:', err);
      }
    });
  }

  updateQuantity(itemId: number, quantity: number): void {
    this.cartService.updateQuantity(itemId, quantity);
  }

  removeItem(itemId: number): void {
    this.cartService.removeFromCart(itemId);
  }

  getSubtotal(): number {
    return this.cartService.getTotal();
  }

  getTotal(): number {
    return this.getSubtotal() + this.tipAmount;
  }

  onTipCalculated(tip: number): void {
    this.tipAmount = tip;
  }

  closeCart(): void {
    this.close.emit();
  }

  placeOrder(): void {
    // Use selected table from dropdown if no QR code was scanned
    const tableId = this.table?.id || this.selectedTableId;
    
    if (!tableId) {
      alert('Please select a table to place your order');
      return;
    }

    if (this.cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    this.loading = true;

    const orderRequest: OrderRequest = {
      tableId: tableId,
      customerNotes: this.customerNotes,
      items: this.cartItems.map(item => ({
        menuItemId: item.menuItem.id!,
        quantity: item.quantity,
        specialInstructions: item.specialInstructions
      }))
    };

    this.apiService.createOrder(orderRequest).subscribe({
      next: (order) => {
        this.loading = false;
        this.cartService.clearCart();
        this.customerNotes = '';
        this.orderPlaced.emit({ 
          message: `Order #${order.id} placed successfully!`,
          type: 'success'
        });
        this.closeCart();
      },
      error: (err) => {
        this.loading = false;
        alert('Failed to place order. Please try again.');
        console.error('Order error:', err);
      }
    });
  }
}
