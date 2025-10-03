import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { RestaurantTable } from '../../models/order.model';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-table-status-board',
  templateUrl: './table-status-board.component.html',
  styleUrls: ['./table-status-board.component.css']
})
export class TableStatusBoardComponent implements OnInit, OnDestroy {
  tables: RestaurantTable[] = [];
  loading = true;
  username = '';
  
  private refreshSubscription?: Subscription;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.username = localStorage.getItem('username') || 'Staff';
    
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadTables();
    
    // Auto-refresh every 10 seconds
    this.refreshSubscription = interval(10000).subscribe(() => {
      this.loadTables();
    });
  }

  ngOnDestroy(): void {
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
  }

  loadTables(): void {
    this.apiService.getTables().subscribe({
      next: (tables) => {
        this.tables = tables.sort((a, b) => 
          a.tableNumber.localeCompare(b.tableNumber)
        );
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading tables:', error);
        this.loading = false;
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'AVAILABLE':
        return '#28a745'; // Green
      case 'OCCUPIED':
        return '#dc3545'; // Red
      case 'RESERVED':
        return '#ffc107'; // Yellow
      default:
        return '#6c757d'; // Gray
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'AVAILABLE':
        return '✅';
      case 'OCCUPIED':
        return '👥';
      case 'RESERVED':
        return '📅';
      default:
        return '❓';
    }
  }

  getAvailableCount(): number {
    return this.tables.filter(t => t.status === 'AVAILABLE').length;
  }

  getOccupiedCount(): number {
    return this.tables.filter(t => t.status === 'OCCUPIED').length;
  }

  getReservedCount(): number {
    return this.tables.filter(t => t.status === 'RESERVED').length;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }
}
