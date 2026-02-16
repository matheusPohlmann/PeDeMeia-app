import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CategoriaService, CategoriaPersonalizada } from '../../services/categoria.service';
import { AuthService } from '../../services/auth.service';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ThemeToggle],
  templateUrl: './categorias.html',
  styleUrl: './categorias.scss',
})
export class Categorias implements OnInit {
  categorias: CategoriaPersonalizada[] = [];
  categoriaForm: FormGroup;
  mostrarModal = false;
  modoEdicao = false;
  categoriaEditando: CategoriaPersonalizada | null = null;

  constructor(
    private fb: FormBuilder,
    private categoriaService: CategoriaService,
    private authService: AuthService,
    private router: Router
  ) {
    this.categoriaForm = this.fb.group({
      nome: ['', Validators.required],
      icone: [''],
      tipo: ['despesa', Validators.required]
    });
  }

  ngOnInit(): void {
    this.carregarCategorias();
  }

  carregarCategorias(): void {
    this.categoriaService.getAll().subscribe({
      next: (categorias) => this.categorias = categorias,
      error: (err: any) => console.error('Erro ao carregar categorias', err)
    });
  }

  abrirModalNova(): void {
    this.modoEdicao = false;
    this.categoriaEditando = null;
    this.mostrarModal = true;
    this.categoriaForm.reset({ icone: '', tipo: 'despesa' });
  }

  abrirModalEditar(categoria: CategoriaPersonalizada): void {
    this.modoEdicao = true;
    this.categoriaEditando = categoria;
    this.mostrarModal = true;
    this.categoriaForm.patchValue({
      nome: categoria.nome,
      icone: categoria.icone,
      tipo: categoria.tipo
    });
  }

  fecharModal(): void {
    this.mostrarModal = false;
    this.modoEdicao = false;
    this.categoriaEditando = null;
  }

  salvar(): void {
    if (this.categoriaForm.valid) {
      const categoria: CategoriaPersonalizada = {
        nome: this.categoriaForm.value.nome,
        icone: this.categoriaForm.value.icone || '',
        tipo: this.categoriaForm.value.tipo
      };

      console.log('Salvando categoria:', categoria);

      if (this.modoEdicao && this.categoriaEditando?.id) {
        this.categoriaService.update(this.categoriaEditando.id, categoria).subscribe({
          next: () => {
            console.log('Categoria atualizada com sucesso');
            this.carregarCategorias();
            this.fecharModal();
          },
          error: (err: any) => {
            console.error('Erro ao atualizar categoria:', err);
            alert('Erro ao atualizar categoria: ' + (err.error?.message || err.message));
          }
        });
      } else {
        this.categoriaService.create(categoria).subscribe({
          next: (response) => {
            console.log('Categoria criada com sucesso:', response);
            this.carregarCategorias();
            this.fecharModal();
          },
          error: (err: any) => {
            console.error('Erro ao criar categoria:', err);
            alert('Erro ao criar categoria: ' + (err.error?.message || err.message || 'Erro desconhecido'));
          }
        });
      }
    } else {
      console.log('Formulário inválido:', this.categoriaForm.errors);
      alert('Por favor, preencha todos os campos obrigatórios');
    }
  }

  excluir(categoria: CategoriaPersonalizada): void {
    if (!categoria.id) return;

    if (confirm(`Deseja realmente excluir a categoria "${categoria.nome}"?`)) {
      this.categoriaService.delete(categoria.id).subscribe({
        next: () => this.carregarCategorias(),
        error: (err: any) => {
          if (err.error?.message) {
            alert(err.error.message);
          } else {
            console.error('Erro ao excluir categoria', err);
          }
        }
      });
    }
  }

  navegarPara(rota: string): void {
    this.router.navigate([rota]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
