import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { TutorialService } from '../../services/tutorial.service';

@Component({
  selector: 'app-perfil',
  imports: [CommonModule, ReactiveFormsModule, ThemeToggle],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss',
})
export class Perfil implements OnInit {
  perfilForm: FormGroup;
  senhaForm: FormGroup;
  usuario: any = null;
  mensagemSucesso = '';
  mensagemErro = '';
  mostrarAlterarSenha = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private tutorialService: TutorialService,
    private router: Router
  ) {
    this.perfilForm = this.fb.group({
      nomeCompleto: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    this.senhaForm = this.fb.group({
      senhaAtual: ['', Validators.required],
      novaSenha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarSenha: ['', Validators.required]
    }, { validators: this.senhasIguais });
  }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.usuario = user;
        this.perfilForm.patchValue({
          nomeCompleto: user.nomeCompleto,
          email: user.email
        });
      }
    });
  }

  senhasIguais(group: FormGroup) {
    const novaSenha = group.get('novaSenha')?.value;
    const confirmarSenha = group.get('confirmarSenha')?.value;
    return novaSenha === confirmarSenha ? null : { senhasDiferentes: true };
  }

  salvarPerfil(): void {
    if (this.perfilForm.valid) {
      const data = {
        email: this.perfilForm.value.email,
        nomeCompleto: this.perfilForm.value.nomeCompleto
      };

      this.authService.atualizarPerfil(data).subscribe({
        next: () => {
          this.mensagemSucesso = 'Perfil atualizado com sucesso!';
          setTimeout(() => this.mensagemSucesso = '', 3000);
        },
        error: (err) => {
          this.mensagemErro = 'Erro ao atualizar perfil';
          setTimeout(() => this.mensagemErro = '', 3000);
          console.error('Erro ao atualizar perfil', err);
        }
      });
    }
  }

  alterarSenha(): void {
    if (this.senhaForm.valid) {
      const data = {
        senhaAtual: this.senhaForm.value.senhaAtual,
        novaSenha: this.senhaForm.value.novaSenha
      };

      this.authService.alterarSenha(data).subscribe({
        next: () => {
          this.mensagemSucesso = 'Senha alterada com sucesso!';
          this.senhaForm.reset();
          this.mostrarAlterarSenha = false;
          setTimeout(() => this.mensagemSucesso = '', 3000);
        },
        error: (err) => {
          this.mensagemErro = 'Erro ao alterar senha. Verifique a senha atual.';
          setTimeout(() => this.mensagemErro = '', 3000);
          console.error('Erro ao alterar senha', err);
        }
      });
    }
  }

  toggleAlterarSenha(): void {
    this.mostrarAlterarSenha = !this.mostrarAlterarSenha;
    if (!this.mostrarAlterarSenha) {
      this.senhaForm.reset();
    }
  }

  navegarPara(rota: string): void {
    this.router.navigate([rota]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  reiniciarTutorial(): void {
    this.tutorialService.resetTutorial();
    this.mensagemSucesso = 'Tutorial reiniciado! Você verá o tutorial na próxima vez que acessar o dashboard.';
    setTimeout(() => {
      this.mensagemSucesso = '';
      this.router.navigate(['/dashboard']);
    }, 2000);
  }
}
