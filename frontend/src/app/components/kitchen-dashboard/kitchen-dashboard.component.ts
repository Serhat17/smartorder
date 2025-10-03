import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { WebSocketService } from '../../services/websocket.service';
import { Order, OrderStatus } from '../../models/order.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-kitchen-dashboard',
  templateUrl: './kitchen-dashboard.component.html',
  styleUrls: ['./kitchen-dashboard.component.css']
})
export class KitchenDashboardComponent implements OnInit, OnDestroy {
  orders: Order[] = [];
  loading = true;
  username = '';
  notification: any = null;
  
  private subscriptions: Subscription[] = [];

  constructor(
    private apiService: ApiService,
    private wsService: WebSocketService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.username = localStorage.getItem('username') || 'Kitchen';
    
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadOrders();
    this.setupWebSocket();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.wsService.disconnect();
  }

  loadOrders(): void {
    this.apiService.getActiveOrders().subscribe({
      next: (orders) => {
        // Filter out completed and cancelled orders
        this.orders = orders
          .filter(order => !['COMPLETED', 'CANCELLED'].includes(order.status))
          .sort((a, b) => 
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading orders:', err);
        this.loading = false;
      }
    });
  }

  setupWebSocket(): void {
    this.wsService.connect('KITCHEN');
    
    const sub = this.wsService.getNotifications().subscribe(notification => {
      this.showNotification(notification);
      this.loadOrders(); // Refresh orders
    });
    this.subscriptions.push(sub);
  }

  updateOrderStatus(orderId: number, status: OrderStatus): void {
    this.apiService.updateOrderStatus(orderId, status).subscribe({
      next: () => {
        this.loadOrders();
        this.showNotification({ 
          message: `Order #${orderId} updated to ${status}`,
          type: 'success'
        });
      },
      error: (err) => {
        console.error('Error updating order:', err);
        this.showNotification({ 
          message: 'Failed to update order status',
          type: 'error'
        });
      }
    });
  }

  confirmOrder(orderId: number): void {
    this.updateOrderStatus(orderId, 'CONFIRMED');
  }

  startPreparation(orderId: number): void {
    this.updateOrderStatus(orderId, 'IN_PROGRESS');
  }

  markReadySoon(orderId: number): void {
    this.updateOrderStatus(orderId, 'READY_IN_10_MIN');
  }

  markReady(orderId: number): void {
    this.updateOrderStatus(orderId, 'READY');
  }

  completeOrder(orderId: number): void {
    this.updateOrderStatus(orderId, 'COMPLETED');
  }

  getStatusBadgeClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      'PENDING': 'badge-warning',
      'CONFIRMED': 'badge-info',
      'IN_PROGRESS': 'badge-info',
      'READY_IN_10_MIN': 'badge-warning',
      'READY': 'badge-success'
    };
    return statusMap[status] || 'badge-info';
  }

  getOrdersByStatus(status: string): Order[] {
    return this.orders.filter(order => order.status === status);
  }

  formatTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes === 1) return '1 min ago';
    if (diffMinutes < 60) return `${diffMinutes} mins ago`;
    
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }

  showNotification(notification: any): void {
    this.notification = notification;
    setTimeout(() => {
      this.notification = null;
    }, 5000);
  }

  logout(): void {
    localStorage.clear();
    this.wsService.disconnect();
    this.router.navigate(['/login']);
  }
}
