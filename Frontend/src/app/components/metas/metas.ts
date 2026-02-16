import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MetaService } from '../../services/meta.service';
import { Meta } from '../../models/meta.model';
import { AuthService } from '../../services/auth.service';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-metas',
  imports: [CommonModule, ReactiveFormsModule, ThemeToggle],
  templateUrl: './metas.html',
  styleUrl: './metas.scss',
})
export class Metas implements OnInit {
  metas: Meta[] = [];
  metaForm: FormGroup;
  mostrarForm = false;

  constructor(
    private fb: FormBuilder,
    private metaService: MetaService,
    private authService: AuthService,
    private router: Router
  ) {
    this.metaForm = this.fb.group({
      descricao: ['', Validators.required],
      valorAlvo: ['', [Validators.required, Validators.min(0.01)]],
      dataInicio: ['', Validators.required],
      dataFim: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.carregarMetas();
  }

  carregarMetas(): void {
    this.metaService.getAll().subscribe({
      next: (data) => this.metas = data,
      error: (err) => console.error('Erro ao carregar metas', err)
    });
  }

  toggleForm(): void {
    this.mostrarForm = !this.mostrarForm;
    if (!this.mostrarForm) {
      this.metaForm.reset();
    }
  }

  salvar(): void {
    if (this.metaForm.valid) {
      const formValue = this.metaForm.value;
      const meta: Meta = {
        ...formValue,
        dataInicio: new Date(formValue.dataInicio + 'T00:00:00'),
        dataFim: new Date(formValue.dataFim + 'T00:00:00'),
        valorAlvo: Number(formValue.valorAlvo),
        valorAtual: 0
      };
      
      this.metaService.create(meta).subscribe({
        next: () => {
          this.carregarMetas();
          this.toggleForm();
        },
        error: (err) => console.error('Erro ao salvar meta', err)
      });
    }
  }

  deletar(meta: Meta): void {
    if (!meta.id) return;

    // Verificar se o ano da meta já terminou
    const anoMeta = new Date(meta.dataFim).getFullYear();
    const anoAtual = new Date().getFullYear();

    if (anoAtual < anoMeta) {
      alert(`Esta meta só poderá ser excluída após o término do ano ${anoMeta}.`);
      return;
    }

    if (confirm('Deseja realmente excluir esta meta?')) {
      this.metaService.delete(meta.id).subscribe({
        next: () => this.carregarMetas(),
        error: (err) => {
          if (err.error?.message) {
            alert(err.error.message);
          } else {
            console.error('Erro ao deletar meta', err);
          }
        }
      });
    }
  }

  podeExcluirMeta(meta: Meta): boolean {
    const anoMeta = new Date(meta.dataFim).getFullYear();
    const anoAtual = new Date().getFullYear();
    return anoAtual >= anoMeta;
  }

  navegarPara(rota: string): void {
    this.router.navigate([rota]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
