import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { LucideAngularModule, User, Mail, Lock, Phone, ArrowRight } from 'lucide-angular';

@Component({
    selector: 'app-signup',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink, LucideAngularModule],
    templateUrl: './signup.html'
})
export class SignupComponent {
    name = '';
    email = '';
    password = '';
    confirmPassword = '';
    phone = '';

    loading = false;
    error = '';

    // Icons
    readonly User = User;
    readonly Mail = Mail;
    readonly Lock = Lock;
    readonly Phone = Phone;
    readonly ArrowRight = ArrowRight;

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    onSubmit() {
        if (!this.name || !this.email || !this.password || !this.confirmPassword) {
            this.error = 'Please fill in all required fields';
            return;
        }

        if (this.password !== this.confirmPassword) {
            this.error = 'Passwords do not match';
            return;
        }

        this.loading = true;
        this.error = '';

        const userData = {
            name: this.name,
            email: this.email,
            password: this.password,
            phone: this.phone,
            role: 'user'
        };

        this.authService.register(userData).subscribe({
            next: () => {
                this.router.navigate(['/dashboard']);
            },
            error: (err) => {
                this.error = err.error?.error || 'Registration failed';
                this.loading = false;
            }
        });
    }
}
