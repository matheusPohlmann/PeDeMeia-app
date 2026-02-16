import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TransacaoService } from '../../services/transacao.service';
import { Transacao, CategoriaTransacao, CategoriasLabels } from '../../models/transacao.model';
import { AuthService } from '../../services/auth.service';
import { CategoriaService, CategoriaPersonalizada } from '../../services/categoria.service';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-transacoes',
  imports: [CommonModule, ReactiveFormsModule, ThemeToggle],
  templateUrl: './transacoes.html',
  styleUrl: './transacoes.scss',
})
export class Transacoes implements OnInit {
  transacoes: Transacao[] = [];
  transacaoForm: FormGroup;
  mostrarForm = false;
  categoriasLabels = CategoriasLabels;
  categoriasPersonalizadas: CategoriaPersonalizada[] = [];
  
  // Separar categorias por tipo
  categoriasReceita = Object.keys(CategoriasLabels)
    .filter(key => CategoriasLabels[+key as CategoriaTransacao].tipo === 'receita')
    .map(key => ({ value: +key, ...CategoriasLabels[+key as CategoriaTransacao] }));
    
  categoriasDespesa = Object.keys(CategoriasLabels)
    .filter(key => CategoriasLabels[+key as CategoriaTransacao].tipo === 'despesa')
    .map(key => ({ value: +key, ...CategoriasLabels[+key as CategoriaTransacao] }));

  categoriasGuardado = Object.keys(CategoriasLabels)
    .filter(key => CategoriasLabels[+key as CategoriaTransacao].tipo === 'guardado')
    .map(key => ({ value: +key, ...CategoriasLabels[+key as CategoriaTransacao] }));

  constructor(
    private fb: FormBuilder,
    private transacaoService: TransacaoService,
    private categoriaService: CategoriaService,
    private authService: AuthService,
    private router: Router
  ) {
    this.transacaoForm = this.fb.group({
      descricao: ['', Validators.required],
      valor: ['', [Validators.required, Validators.min(0.01)]],
      data: ['', Validators.required],
      categoria: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.carregarTransacoes();
    this.carregarCategoriasPersonalizadas();
  }

  carregarCategoriasPersonalizadas(): void {
    this.categoriaService.getAll().subscribe({
      next: (categorias) => this.categoriasPersonalizadas = categorias,
      error: (err: any) => console.error('Erro ao carregar categorias', err)
    });
  }

  carregarTransacoes(): void {
    this.transacaoService.getAll().subscribe({
      next: (data) => this.transacoes = data,
      error: (err) => console.error('Erro ao carregar transações', err)
    });
  }

  toggleForm(): void {
    this.mostrarForm = !this.mostrarForm;
    if (!this.mostrarForm) {
      this.transacaoForm.reset();
    }
  }

  apenasNumeros(event: KeyboardEvent): boolean {
    const charCode = event.which ? event.which : event.keyCode;
    
    // Permitir: backspace, delete, tab, escape, enter
    if ([8, 9, 27, 13, 46].indexOf(charCode) !== -1 ||
        // Permitir: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
        (charCode === 65 && event.ctrlKey === true) ||
        (charCode === 67 && event.ctrlKey === true) ||
        (charCode === 86 && event.ctrlKey === true) ||
        (charCode === 88 && event.ctrlKey === true) ||
        // Permitir: home, end, left, right
        (charCode >= 35 && charCode <= 39)) {
      return true;
    }
    
    // Permitir apenas números (0-9)
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    }
    
    return true;
  }

  formatarValor(event: any): void {
    let valor = event.target.value.replace(/\D/g, '');
    if (valor) {
      valor = (parseInt(valor) / 100).toFixed(2);
      event.target.value = this.formatarMoeda(parseFloat(valor));
    }
  }

  formatarDataInput(event: any): void {
    let valor = event.target.value.replace(/\D/g, '');
    
    if (valor.length >= 2) {
      valor = valor.substring(0, 2) + '/' + valor.substring(2);
    }
    if (valor.length >= 5) {
      valor = valor.substring(0, 5) + '/' + valor.substring(5, 9);
    }
    
    event.target.value = valor;
  }

  validarData(dataString: string): boolean {
    if (!dataString || dataString.length !== 10) return false;
    
    const partes = dataString.split('/');
    if (partes.length !== 3) return false;
    
    const dia = parseInt(partes[0]);
    const mes = parseInt(partes[1]);
    const ano = parseInt(partes[2]);
    
    if (isNaN(dia) || isNaN(mes) || isNaN(ano)) return false;
    if (dia < 1 || dia > 31) return false;
    if (mes < 1 || mes > 12) return false;
    if (ano < 1900 || ano > 2100) return false;
    
    return true;
  }

  converterDataParaISO(dataBR: string): string {
    const partes = dataBR.split('/');
    return `${partes[2]}-${partes[1]}-${partes[0]}`;
  }

  formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  parseMoeda(valorFormatado: string): number {
    return parseFloat(valorFormatado.replace(/\./g, '').replace(',', '.'));
  }

  formatarData(dataString: string | Date): string {
    if (!dataString) return '';
    
    let data: Date;
    
    // Se já for um objeto Date
    if (dataString instanceof Date) {
      data = dataString;
    } else {
      // Se for string, tentar parsear
      // Remove qualquer parte de hora se existir
      const dataLimpa = dataString.split('T')[0];
      data = new Date(dataLimpa + 'T00:00:00');
    }
    
    // Verificar se a data é válida
    if (isNaN(data.getTime())) {
      return '';
    }
    
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
  }

  isReceita(categoria: CategoriaTransacao): boolean {
    return this.categoriasLabels[categoria].tipo === 'receita';
  }

  getCategoriaInfo(transacao: Transacao): { label: string; icon: string; tipo: 'receita' | 'despesa' | 'guardado' } {
    if (transacao.categoriaPersonalizadaId) {
      const customCat = this.categoriasPersonalizadas.find(c => c.id === transacao.categoriaPersonalizadaId);
      if (customCat) {
        return {
          label: customCat.nome,
          icon: customCat.icone || '📋',
          tipo: customCat.tipo
        };
      }
    }
    
    if (transacao.categoria !== null && transacao.categoria !== undefined) {
      return this.categoriasLabels[transacao.categoria];
    }
    
    return { label: 'Sem categoria', icon: '❓', tipo: 'despesa' };
  }

  isTransacaoReceita(transacao: Transacao): boolean {
    return this.getCategoriaInfo(transacao).tipo === 'receita';
  }

  isTransacaoGuardado(transacao: Transacao): boolean {
    return this.getCategoriaInfo(transacao).tipo === 'guardado';
  }

  salvar(): void {
    if (this.transacaoForm.valid) {
      const formValue = this.transacaoForm.value;
      const valorString = formValue.valor.toString().replace(/\D/g, '');
      const valorNumerico = parseFloat(valorString) / 100;
      
      const categoriaValue = formValue.categoria;
      const isCustomCategory = categoriaValue.startsWith('custom_');
      
      const transacao: Transacao = {
        descricao: formValue.descricao,
        valor: valorNumerico,
        data: new Date(formValue.data + 'T00:00:00'),
        categoria: isCustomCategory ? null : Number(categoriaValue),
        categoriaPersonalizadaId: isCustomCategory ? Number(categoriaValue.replace('custom_', '')) : null
      };
      
      this.transacaoService.create(transacao).subscribe({
        next: () => {
          this.carregarTransacoes();
          this.toggleForm();
        },
        error: (err) => console.error('Erro ao salvar transação', err)
      });
    }
  }

  deletar(id: number | undefined): void {
    if (id && confirm('Deseja realmente excluir esta transação?')) {
      this.transacaoService.delete(id).subscribe({
        next: () => this.carregarTransacoes(),
        error: (err) => console.error('Erro ao deletar transação', err)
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
