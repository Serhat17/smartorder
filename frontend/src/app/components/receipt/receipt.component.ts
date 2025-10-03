import { Component, Input } from '@angular/core';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-receipt',
  templateUrl: './receipt.component.html',
  styleUrls: ['./receipt.component.css']
})
export class ReceiptComponent {
  @Input() order!: Order;
  
  printReceipt(): void {
    window.print();
  }

  get currentDate(): string {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatCurrency(amount: number): string {
    return amount.toFixed(2);
  }

  calculateSubtotal(): number {
    return this.order?.items.reduce((sum, item) => sum + item.subtotal, 0) || 0;
  }

  calculateTax(): number {
    return this.calculateSubtotal() * 0.08; // 8% tax
  }

  calculateTotal(): number {
    return this.calculateSubtotal() + this.calculateTax();
  }
}
