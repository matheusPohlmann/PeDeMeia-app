import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5160/api/auth';
  private currentUserSubject = new BehaviorSubject<AuthResponse | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private inactivityTimeout: any;
  private readonly INACTIVITY_TIME = 20 * 60 * 1000; // 20 minutos em milissegundos

  constructor(private http: HttpClient) {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.currentUserSubject.next(JSON.parse(user));
      this.startInactivityTimer();
      this.setupActivityListeners();
    }
  }

  private startInactivityTimer(): void {
    this.clearInactivityTimer();
    this.inactivityTimeout = setTimeout(() => {
      this.logout();
      alert('Sua sessão expirou por inatividade. Faça login novamente.');
    }, this.INACTIVITY_TIME);
  }

  private clearInactivityTimer(): void {
    if (this.inactivityTimeout) {
      clearTimeout(this.inactivityTimeout);
    }
  }

  private setupActivityListeners(): void {
    // Eventos que resetam o timer de inatividade
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, () => {
        if (this.isAuthenticated()) {
          this.startInactivityTimer();
        }
      }, true);
    });
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          localStorage.setItem('currentUser', JSON.stringify(response));
          localStorage.setItem('token', response.token);
          this.currentUserSubject.next(response);
          this.startInactivityTimer();
        })
      );
  }

  register(data: RegisterRequest): Observable<any> {
    // Não salvar token nem logar automaticamente
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  atualizarPerfil(data: { email: string; nomeCompleto: string }): Observable<AuthResponse> {
    return this.http.put<AuthResponse>(`${this.apiUrl}/perfil`, data)
      .pipe(
        tap(response => {
          localStorage.setItem('currentUser', JSON.stringify(response));
          localStorage.setItem('token', response.token);
          this.currentUserSubject.next(response);
        })
      );
  }

  alterarSenha(data: { senhaAtual: string; novaSenha: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/alterar-senha`, data);
  }

  concluirTutorial(concluido: boolean): Observable<any> {
    return this.http.post(`${this.apiUrl}/concluir-tutorial`, { tutorialConcluido: concluido })
      .pipe(
        tap(() => {
          const currentUser = this.currentUserSubject.value;
          if (currentUser) {
            currentUser.tutorialConcluido = concluido;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            this.currentUserSubject.next(currentUser);
          }
        })
      );
  }

  logout(): void {
    this.clearInactivityTimer();
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  verificarMetaAnual(): Observable<{ precisaConfigurar: boolean; anoMetaAtual: number; metaAnualId: number | null }> {
    return this.http.get<{ precisaConfigurar: boolean; anoMetaAtual: number; metaAnualId: number | null }>(`${this.apiUrl}/verificar-meta-anual`);
  }

  atualizarMetaAnual(metaAnualId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/atualizar-meta-anual`, { metaAnualId });
  }
}
