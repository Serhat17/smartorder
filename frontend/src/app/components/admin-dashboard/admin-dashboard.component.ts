import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  loading = true;
  username = '';
  
  // Dashboard stats
  dashboardStats: any = {};
  revenueStats: any = {};
  popularItems: any[] = [];
  orderTrends: any = {};
  peakHours: any = {};
  
  // Date range
  startDate: string = '';
  endDate: string = '';
  
  private subscriptions: Subscription[] = [];

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.username = localStorage.getItem('username') || 'Admin';
    
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
      return;
    }

    // Set default date range (last 30 days)
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 30);
    
    this.endDate = end.toISOString().split('T')[0];
    this.startDate = start.toISOString().split('T')[0];
    
    this.loadAnalytics();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadAnalytics(): void {
    this.loading = true;
    
    const params = `?startDate=${this.startDate}&endDate=${this.endDate}`;
    
    // Load dashboard statistics
    this.apiService.get(`/analytics/dashboard${params}`).subscribe({
      next: (data) => {
        this.dashboardStats = data;
      },
      error: (error) => console.error('Error loading dashboard stats:', error)
    });
    
    // Load revenue statistics
    this.apiService.get(`/analytics/revenue${params}`).subscribe({
      next: (data) => {
        this.revenueStats = data;
      },
      error: (error) => console.error('Error loading revenue stats:', error)
    });
    
    // Load popular items
    this.apiService.get('/analytics/popular-items?limit=10').subscribe({
      next: (data: any) => {
        this.popularItems = data.topItems || [];
      },
      error: (error) => console.error('Error loading popular items:', error)
    });
    
    // Load order trends
    this.apiService.get(`/analytics/order-trends${params}`).subscribe({
      next: (data) => {
        this.orderTrends = data;
      },
      error: (error) => console.error('Error loading order trends:', error)
    });
    
    // Load peak hours
    this.apiService.get('/analytics/peak-hours').subscribe({
      next: (data) => {
        this.peakHours = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading peak hours:', error);
        this.loading = false;
      }
    });
  }

  refreshData(): void {
    this.loadAnalytics();
  }

  exportReport(): void {
    this.exportToCSV();
  }

  private exportToCSV(): void {
    let csvContent = 'SmartOrder Analytics Report\n\n';
    csvContent += `Date Range: ${this.startDate} to ${this.endDate}\n\n`;
    
    // Dashboard stats
    csvContent += 'DASHBOARD STATISTICS\n';
    csvContent += `Total Orders,${this.dashboardStats.totalOrders || 0}\n`;
    csvContent += `Total Revenue,${this.dashboardStats.totalRevenue || 0}\n`;
    csvContent += `Average Order Value,${this.dashboardStats.averageOrderValue || 0}\n`;
    csvContent += `Completed Orders,${this.dashboardStats.completedOrders || 0}\n\n`;
    
    // Popular items
    csvContent += 'TOP SELLING ITEMS\n';
    csvContent += 'Item Name,Quantity Sold,Revenue\n';
    this.popularItems.forEach(item => {
      csvContent += `${item.name},${item.count},${item.revenue}\n`;
    });
    
    // Download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `smartorder-report-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  getOrderStatusKeys(): string[] {
    return Object.keys(this.dashboardStats.ordersByStatus || {});
  }

  getTrendDates(): string[] {
    return Object.keys(this.orderTrends.ordersPerDay || {}).sort();
  }

  getPeakHourKeys(): string[] {
    return Object.keys(this.peakHours.ordersByHour || {}).sort((a, b) => parseInt(a) - parseInt(b));
  }
}
