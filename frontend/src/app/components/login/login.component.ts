import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  login(): void {
    if (!this.username || !this.password) {
      this.error = 'Please enter username and password';
      return;
    }

    this.loading = true;
    this.error = '';

    this.apiService.login({ username: this.username, password: this.password })
      .subscribe({
        next: (response) => {
          localStorage.setItem('token', response.token);
          localStorage.setItem('username', response.username);
          localStorage.setItem('role', response.role);

          // Redirect based on role
          if (response.role === 'ADMIN') {
            this.router.navigate(['/admin']);
          } else if (response.role === 'WAITER') {
            this.router.navigate(['/waiter']);
          } else if (response.role === 'KITCHEN') {
            this.router.navigate(['/kitchen']);
          } else {
            this.router.navigate(['/menu']);
          }
        },
        error: (err) => {
          this.error = 'Invalid credentials';
          this.loading = false;
        }
      });
  }
}
