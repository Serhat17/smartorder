import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { WebSocketService } from '../../services/websocket.service';
import { Order } from '../../models/order.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-waiter-dashboard',
  templateUrl: './waiter-dashboard.component.html',
  styleUrls: ['./waiter-dashboard.component.css']
})
export class WaiterDashboardComponent implements OnInit, OnDestroy {
  orders: Order[] = [];
  popularItems: any[] = [];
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
    this.username = localStorage.getItem('username') || 'Waiter';
    
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadOrders();
    this.loadStatistics();
    this.setupWebSocket();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.wsService.disconnect();
  }

  loadOrders(): void {
    this.apiService.getActiveOrders().subscribe({
      next: (orders) => {
        this.orders = orders.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading orders:', err);
        this.loading = false;
      }
    });
  }

  loadStatistics(): void {
    this.apiService.getPopularItems(7).subscribe({
      next: (items) => {
        this.popularItems = items.slice(0, 5);
      },
      error: (err) => {
        console.error('Error loading statistics:', err);
      }
    });
  }

  setupWebSocket(): void {
    this.wsService.connect('WAITER');
    
    const sub = this.wsService.getNotifications().subscribe(notification => {
      this.showNotification(notification);
      this.loadOrders(); // Refresh orders
    });
    this.subscriptions.push(sub);
  }

  getStatusBadgeClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      'PENDING': 'badge-warning',
      'CONFIRMED': 'badge-info',
      'IN_PROGRESS': 'badge-info',
      'READY_IN_10_MIN': 'badge-warning',
      'READY': 'badge-success',
      'COMPLETED': 'badge-success',
      'CANCELLED': 'badge-danger'
    };
    return statusMap[status] || 'badge-info';
  }

  getOrdersByStatus(status: string): Order[] {
    return this.orders.filter(order => order.status === status);
  }

  formatTime(dateString: string): string {
    const date = new Date(dateString);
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
