import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificar se está autenticado
  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  // Verificar se o usuário existe no localStorage
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) {
    authService.logout();
    router.navigate(['/login']);
    return false;
  }

  return true;
};
