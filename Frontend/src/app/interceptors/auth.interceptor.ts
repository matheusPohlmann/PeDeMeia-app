import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const router = inject(Router);
  
  if (token) {
    const cloned = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    
    return next(cloned).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Sessão expirada ou não autorizado - limpar dados e redirecionar
          localStorage.removeItem('currentUser');
          localStorage.removeItem('token');
          router.navigate(['/login']);
          alert('Sua sessão expirou. Faça login novamente.');
        }
        return throwError(() => error);
      })
    );
  }
  
  return next(req);
};
