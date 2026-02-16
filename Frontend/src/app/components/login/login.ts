import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, ThemeToggle],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm: FormGroup;
  registerForm: FormGroup;
  isLoginMode = true;
  errorMessage = '';
  showLoginPassword = false;
  showRegisterPassword = false;
  showConfirmPassword = false;
  loginSubmitted = false;
  registerSubmitted = false;
  passwordStrength = 0;
  passwordStrengthText = '';
  passwordStrengthColor = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarSenha: ['', [Validators.required]],
      nomeCompleto: ['', Validators.required]
    }, { validators: this.senhasIguais });

    // Observar mudanças na senha para calcular força
    this.registerForm.get('senha')?.valueChanges.subscribe(senha => {
      this.calcularForcaSenha(senha);
    });
  }

  senhasIguais(group: FormGroup) {
    const senha = group.get('senha')?.value;
    const confirmarSenha = group.get('confirmarSenha')?.value;
    return senha === confirmarSenha ? null : { senhasDiferentes: true };
  }

  calcularForcaSenha(senha: string): void {
    if (!senha) {
      this.passwordStrength = 0;
      this.passwordStrengthText = '';
      this.passwordStrengthColor = '';
      return;
    }

    let strength = 0;
    
    // Comprimento
    if (senha.length >= 6) strength += 20;
    if (senha.length >= 8) strength += 20;
    if (senha.length >= 12) strength += 10;
    
    // Letras minúsculas
    if (/[a-z]/.test(senha)) strength += 15;
    
    // Letras maiúsculas
    if (/[A-Z]/.test(senha)) strength += 15;
    
    // Números
    if (/[0-9]/.test(senha)) strength += 10;
    
    // Caracteres especiais
    if (/[^a-zA-Z0-9]/.test(senha)) strength += 10;

    this.passwordStrength = Math.min(strength, 100);

    if (this.passwordStrength < 40) {
      this.passwordStrengthText = 'Fraca';
      this.passwordStrengthColor = '#ef4444';
    } else if (this.passwordStrength < 70) {
      this.passwordStrengthText = 'Média';
      this.passwordStrengthColor = '#f59e0b';
    } else {
      this.passwordStrengthText = 'Forte';
      this.passwordStrengthColor = '#10b981';
    }
  }

  toggleMode(): void {
    this.isLoginMode = !this.isLoginMode;
    this.errorMessage = '';
    this.loginSubmitted = false;
    this.registerSubmitted = false;
  }

  toggleLoginPassword(): void {
    this.showLoginPassword = !this.showLoginPassword;
  }

  toggleRegisterPassword(): void {
    this.showRegisterPassword = !this.showRegisterPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onLogin(): void {
    this.loginSubmitted = true;
    
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: (err) => this.errorMessage = 'Email ou senha inválidos'
      });
    }
  }

  onRegister(): void {
    this.registerSubmitted = true;
    
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: () => {
          alert('Conta criada com sucesso! Faça login para continuar.');
          this.isLoginMode = true;
          this.registerForm.reset();
          this.registerSubmitted = false;
          this.errorMessage = '';
        },
        error: (err) => this.errorMessage = 'Erro ao criar conta'
      });
    }
  }
}
