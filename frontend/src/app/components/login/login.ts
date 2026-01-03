import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, ArrowLeft, Lock, Mail } from 'lucide-angular';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule, LucideAngularModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  // Register Lucide icons
  readonly ArrowLeft = ArrowLeft;
  readonly Lock = Lock;
  readonly Mail = Mail;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  handleLogin() {
    this.loading = true;
    this.error = '';

    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.user.role === 'admin') {
          // Redirect to Angular Admin Portal
          this.router.navigate(['/admin/dashboard']);
        } else {
          // Redirect to User Dashboard
          this.router.navigate(['/dashboard']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.error || 'Login failed. Please try again.';
      }
    });
  }
}
