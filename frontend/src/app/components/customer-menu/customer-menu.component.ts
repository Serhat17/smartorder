import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { WebSocketService } from '../../services/websocket.service';
import { MenuItem } from '../../models/menu-item.model';
import { RestaurantTable } from '../../models/order.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-customer-menu',
  templateUrl: './customer-menu.component.html',
  styleUrls: ['./customer-menu.component.css']
})
export class CustomerMenuComponent implements OnInit, OnDestroy {
  menuItems: MenuItem[] = [];
  filteredItems: MenuItem[] = [];
  categories = ['ALL', 'PIZZA', 'PASTA', 'SALAD', 'DESSERT', 'DRINK', 'APPETIZER'];
  selectedCategory = 'ALL';
  searchTerm: string = '';
  loading = true;
  table: RestaurantTable | null = null;
  showCart = false;
  cartItemCount = 0;
  notification: any = null;
  
  private subscriptions: Subscription[] = [];

  constructor(
    private apiService: ApiService,
    public cartService: CartService,
    private wsService: WebSocketService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Check for QR code in route
    const qrCode = this.route.snapshot.paramMap.get('qrCode');
    
    if (qrCode) {
      this.loadTableByQrCode(qrCode);
    }

    this.loadMenu();
    this.setupCartSubscription();
    this.setupWebSocket();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.wsService.disconnect();
  }

  loadTableByQrCode(qrCode: string): void {
    this.apiService.getTableByQrCode(qrCode).subscribe({
      next: (table) => {
        this.table = table;
        console.log('Table loaded:', table);
      },
      error: (err) => {
        console.error('Error loading table:', err);
      }
    });
  }

  loadMenu(): void {
    this.apiService.getMenuItems().subscribe({
      next: (items) => {
        this.menuItems = items;
        this.filterByCategory();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading menu:', err);
        this.loading = false;
      }
    });
  }

  setupCartSubscription(): void {
    const sub = this.cartService.cart$.subscribe(items => {
      this.cartItemCount = this.cartService.getItemCount();
    });
    this.subscriptions.push(sub);
  }

  setupWebSocket(): void {
    this.wsService.connect('CUSTOMER', this.table?.id);
    
    const sub = this.wsService.getNotifications().subscribe(notification => {
      this.showNotification(notification);
    });
    this.subscriptions.push(sub);
  }

  filterByCategory(): void {
    this.filterItems();
  }

  filterItems(): void {
    let items = this.menuItems;
    
    // Apply category filter
    if (this.selectedCategory !== 'ALL') {
      items = items.filter(item => item.category === this.selectedCategory);
    }
    
    // Apply search filter
    if (this.searchTerm && this.searchTerm.trim()) {
      const searchLower = this.searchTerm.toLowerCase().trim();
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower)
      );
    }
    
    this.filteredItems = items;
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filterByCategory();
  }

  onSearchChange(): void {
    this.filterItems();
  }

  addToCart(item: MenuItem): void {
    this.cartService.addToCart(item, 1);
    this.showNotification({ message: `${item.name} added to cart!`, type: 'success' });
  }

  toggleCart(): void {
    this.showCart = !this.showCart;
  }

  showNotification(notification: any): void {
    this.notification = notification;
    setTimeout(() => {
      this.notification = null;
    }, 5000);
  }
}
