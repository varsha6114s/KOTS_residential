import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getCurrentUser();

  // Check if user is logged in and has admin role
  if (user && user.role === 'admin') {
    return true;
  }

  // If not admin, redirect to home
  return router.parseUrl('/');
};
