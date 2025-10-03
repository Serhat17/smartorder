import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerMenuComponent } from './components/customer-menu/customer-menu.component';
import { WaiterDashboardComponent } from './components/waiter-dashboard/waiter-dashboard.component';
import { KitchenDashboardComponent } from './components/kitchen-dashboard/kitchen-dashboard.component';
import { LoginComponent } from './components/login/login.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { TableStatusBoardComponent } from './components/table-status-board/table-status-board.component';

const routes: Routes = [
  { path: '', redirectTo: '/menu', pathMatch: 'full' },
  { path: 'menu', component: CustomerMenuComponent },
  { path: 'menu/:qrCode', component: CustomerMenuComponent },
  { path: 'login', component: LoginComponent },
  { path: 'waiter', component: WaiterDashboardComponent },
  { path: 'kitchen', component: KitchenDashboardComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'tables', component: TableStatusBoardComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
