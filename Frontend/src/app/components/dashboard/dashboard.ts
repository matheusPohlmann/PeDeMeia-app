import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DashboardService, ResumoFinanceiro, GastoPorCategoria } from '../../services/dashboard.service';
import { AuthService } from '../../services/auth.service';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { TutorialService } from '../../services/tutorial.service';
import { MetaService } from '../../services/meta.service';
import { Meta } from '../../models/meta.model';
import { MetaAnualModal } from '../meta-anual-modal/meta-anual-modal';
import { DinheiroGuardadoService } from '../../services/dinheiro-guardado.service';
import * as XLSX from 'xlsx';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, ThemeToggle, MetaAnualModal],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit, AfterViewInit {
  @ViewChild('receitaDespesaChart') receitaDespesaCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('metaAnualChart') metaAnualCanvas!: ElementRef<HTMLCanvasElement>;
  
  resumo: ResumoFinanceiro | null = null;
  categorias: GastoPorCategoria[] = [];
  nomeUsuario = '';
  mesAtual = '';
  metaAnual: Meta | null = null;
  metaAnterior: Meta | null = null;
  saldoAcumuladoAno = 0;
  dinheiroGuardado = 0;
  mostrarModalGuardar = false;
  valorGuardar = 0;
  mostrarModalRetirar = false;
  valorRetirar = 0;
  
  mesSelecionado: number = new Date().getMonth() + 1;
  anoSelecionado: number = new Date().getFullYear();
  meses = [
    { valor: 1, nome: 'Janeiro' },
    { valor: 2, nome: 'Fevereiro' },
    { valor: 3, nome: 'Março' },
    { valor: 4, nome: 'Abril' },
    { valor: 5, nome: 'Maio' },
    { valor: 6, nome: 'Junho' },
    { valor: 7, nome: 'Julho' },
    { valor: 8, nome: 'Agosto' },
    { valor: 9, nome: 'Setembro' },
    { valor: 10, nome: 'Outubro' },
    { valor: 11, nome: 'Novembro' },
    { valor: 12, nome: 'Dezembro' }
  ];
  anos: number[] = [];
  
  mostrarModalMetaAnual = false;
  tipoModalMeta: 'primeira' | 'revisao' = 'primeira';
  
  private receitaDespesaChart: Chart | null = null;
  private metaAnualChart: Chart | null = null;

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService,
    private tutorialService: TutorialService,
    private metaService: MetaService,
    private dinheiroGuardadoService: DinheiroGuardadoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.nomeUsuario = user.nomeCompleto;
      }
    });

    this.inicializarAnos();
    this.definirMesAtual();
    this.verificarMetaAnual();
    this.carregarDados();
    this.carregarDinheiroGuardado();

    // Verificar se deve mostrar o tutorial
    if (this.tutorialService.shouldShowTutorial()) {
      setTimeout(() => {
        this.tutorialService.startTutorial();
      }, 1000);
    }
  }

  ngAfterViewInit(): void {
    // Os gráficos serão criados após os dados serem carregados
  }

  inicializarAnos(): void {
    const anoAtual = new Date().getFullYear();
    for (let i = anoAtual; i >= anoAtual - 5; i--) {
      this.anos.push(i);
    }
  }

  definirMesAtual(): void {
    const meses = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    this.mesAtual = `${meses[this.mesSelecionado - 1]} de ${this.anoSelecionado}`;
  }

  onFiltroChange(): void {
    this.definirMesAtual();
    this.carregarDados();
  }

  verificarMetaAnual(): void {
    this.authService.verificarMetaAnual().subscribe({
      next: (response: any) => {
        if (response.precisaConfigurar) {
          // Verificar se é primeira vez ou revisão anual
          if (response.anoMetaAtual === 0) {
            // Primeira vez
            this.tipoModalMeta = 'primeira';
            this.mostrarModalMetaAnual = true;
          } else {
            // Revisão anual - buscar meta do ano anterior
            this.tipoModalMeta = 'revisao';
            this.buscarMetaAnterior(response.anoMetaAtual);
          }
        }
      },
      error: (err: any) => console.error('Erro ao verificar meta anual', err)
    });
  }

  buscarMetaAnterior(anoAnterior: number): void {
    this.metaService.getAll().subscribe({
      next: (metas) => {
        this.metaAnterior = metas.find(m => {
          const dataFim = new Date(m.dataFim);
          return dataFim.getFullYear() === anoAnterior;
        }) || null;
        
        // Calcular saldo acumulado do ano anterior
        // TODO: Implementar endpoint no backend para buscar saldo acumulado de um ano específico
        this.saldoAcumuladoAno = this.metaAnterior?.valorAtual || 0;
        
        this.mostrarModalMetaAnual = true;
      },
      error: (err: any) => console.error('Erro ao buscar meta anterior', err)
    });
  }

  onMetaCriada(): void {
    this.mostrarModalMetaAnual = false;
    this.carregarDados();
    
    // Atualizar o ano da meta no backend
    this.metaService.getAll().subscribe({
      next: (metas) => {
        const anoAtual = new Date().getFullYear();
        const metaAtual = metas.find(m => {
          const dataFim = new Date(m.dataFim);
          return dataFim.getFullYear() === anoAtual;
        });
        
        if (metaAtual && metaAtual.id) {
          this.authService.atualizarMetaAnual(metaAtual.id).subscribe({
            next: () => console.log('Meta anual atualizada'),
            error: (err: any) => console.error('Erro ao atualizar meta anual', err)
          });
        }
      }
    });
  }

  carregarDados(): void {
    this.dashboardService.getResumo(this.mesSelecionado, this.anoSelecionado).subscribe({
      next: (data) => {
        this.resumo = data;
        this.calcularSaldoAcumuladoAno();
        setTimeout(() => this.criarGraficos(), 100);
      },
      error: (err: any) => console.error('Erro ao carregar resumo', err)
    });

    this.dashboardService.getPorCategoria(this.mesSelecionado, this.anoSelecionado).subscribe({
      next: (data) => this.categorias = data,
      error: (err: any) => console.error('Erro ao carregar categorias', err)
    });

    // Buscar meta anual (meta com data fim no ano atual)
    this.metaService.getAll().subscribe({
      next: (metas) => {
        const anoAtual = new Date().getFullYear();
        this.metaAnual = metas.find(m => {
          const dataFim = new Date(m.dataFim);
          return dataFim.getFullYear() === anoAtual;
        }) || null;
        setTimeout(() => this.criarGraficos(), 100);
      },
      error: (err: any) => console.error('Erro ao carregar metas', err)
    });
  }

  temDados(): boolean {
    return this.resumo !== null && (this.resumo.totalReceitas > 0 || this.resumo.totalDespesas > 0);
  }

  calcularSaldoAcumuladoAno(): void {
    // Por enquanto, usar o saldo do mês atual
    // TODO: Implementar endpoint no backend para buscar saldo acumulado do ano
    this.saldoAcumuladoAno = this.resumo?.saldo || 0;
  }

  criarGraficos(): void {
    this.criarGraficoReceitaDespesa();
    this.criarGraficoMetaAnual();
  }

  criarGraficoReceitaDespesa(): void {
    if (!this.resumo || !this.receitaDespesaCanvas) return;

    // Destruir gráfico anterior se existir
    if (this.receitaDespesaChart) {
      this.receitaDespesaChart.destroy();
    }

    const ctx = this.receitaDespesaCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    // Se ambos os valores forem zero, usar valores mínimos para exibir o gráfico
    const receitas = this.resumo.totalReceitas || 0.01;
    const despesas = this.resumo.totalDespesas || 0.01;
    const temDados = this.resumo.totalReceitas > 0 || this.resumo.totalDespesas > 0;

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: ['Receitas', 'Despesas'],
        datasets: [{
          data: [receitas, despesas],
          backgroundColor: ['#10b981', '#ef4444'],
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              font: {
                size: 14,
                weight: 600
              },
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim()
            }
          },
          tooltip: {
            enabled: temDados,
            callbacks: {
              label: (context) => {
                const label = context.label || '';
                const value = context.parsed || 0;
                return `${label}: R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
              }
            }
          }
        }
      }
    };

    this.receitaDespesaChart = new Chart(ctx, config);
  }

  criarGraficoMetaAnual(): void {
    if (!this.metaAnualCanvas) return;

    // Destruir gráfico anterior se existir
    if (this.metaAnualChart) {
      this.metaAnualChart.destroy();
    }

    const ctx = this.metaAnualCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    let valorAtingido: number;
    let valorFaltante: number;
    let cor1: string;
    let cor2: string;

    if (this.metaAnual) {
      // Com meta definida - usar dinheiro guardado
      valorAtingido = this.dinheiroGuardado;
      valorFaltante = Math.max(0, this.metaAnual.valorAlvo - valorAtingido);
      cor1 = '#667eea';
      cor2 = '#e5e7eb';
    } else {
      // Sem meta - mostrar apenas o dinheiro guardado
      valorAtingido = Math.abs(this.dinheiroGuardado);
      valorFaltante = 0;
      cor1 = this.dinheiroGuardado >= 0 ? '#10b981' : '#ef4444';
      cor2 = '#e5e7eb';
    }

    const config: any = {
      type: 'doughnut',
      data: {
        labels: this.metaAnual ? ['Atingido', 'Faltante'] : ['Economizado'],
        datasets: [{
          data: this.metaAnual ? [valorAtingido, valorFaltante] : [valorAtingido, 1],
          backgroundColor: [cor1, cor2],
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            enabled: this.metaAnual !== null,
            callbacks: {
              label: (context: any) => {
                const label = context.label || '';
                const value = context.parsed || 0;
                return `${label}: R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
              }
            }
          }
        }
      }
    };

    this.metaAnualChart = new Chart(ctx, config);
  }

  exportarParaExcel(): void {
    if (!this.resumo) return;

    // Criar dados do resumo
    const resumoData = [
      ['Resumo Financeiro - ' + this.mesAtual],
      [],
      ['Tipo', 'Valor'],
      ['Receitas', this.resumo.totalReceitas],
      ['Despesas', this.resumo.totalDespesas],
      ['Saldo', this.resumo.saldo],
      []
    ];

    // Adicionar gastos por categoria
    if (this.categorias.length > 0) {
      resumoData.push(['Gastos por Categoria']);
      resumoData.push([]);
      resumoData.push(['Categoria', 'Total']);
      this.categorias.forEach(cat => {
        resumoData.push([cat.categoria, cat.total]);
      });
    }

    // Criar workbook e worksheet
    const ws = XLSX.utils.aoa_to_sheet(resumoData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Resumo Financeiro');

    // Ajustar largura das colunas
    ws['!cols'] = [
      { wch: 25 },
      { wch: 15 }
    ];

    // Gerar arquivo
    const fileName = `resumo-financeiro-${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, fileName);
  }

  carregarDinheiroGuardado(): void {
    this.dinheiroGuardadoService.get().subscribe({
      next: (data) => {
        this.dinheiroGuardado = data.dinheiroGuardado;
        setTimeout(() => this.criarGraficos(), 100);
      },
      error: (err: any) => console.error('Erro ao carregar dinheiro guardado', err)
    });
  }

  abrirModalGuardar(): void {
    this.mostrarModalGuardar = true;
    this.valorGuardar = 0;
  }

  fecharModalGuardar(): void {
    this.mostrarModalGuardar = false;
    this.valorGuardar = 0;
  }

  abrirModalRetirar(): void {
    if (this.dinheiroGuardado <= 0) {
      alert('Você não tem dinheiro guardado para retirar');
      return;
    }
    this.mostrarModalRetirar = true;
    this.valorRetirar = 0;
  }

  fecharModalRetirar(): void {
    this.mostrarModalRetirar = false;
    this.valorRetirar = 0;
  }

  guardarDinheiro(): void {
    if (this.valorGuardar <= 0) {
      alert('O valor deve ser maior que zero');
      return;
    }

    if (this.resumo && this.valorGuardar > this.resumo.saldo) {
      alert('Valor maior que o saldo disponível');
      return;
    }

    this.dinheiroGuardadoService.guardar(this.valorGuardar, this.mesSelecionado, this.anoSelecionado).subscribe({
      next: (data) => {
        this.dinheiroGuardado = data.dinheiroGuardado;
        this.fecharModalGuardar();
        // Recarregar dados do dashboard para atualizar o saldo
        this.carregarDados();
        setTimeout(() => this.criarGraficos(), 100);
      },
      error: (err: any) => {
        console.error('Erro ao guardar dinheiro', err);
        alert('Erro ao guardar dinheiro: ' + (err.error?.message || 'Erro desconhecido'));
      }
    });
  }

  retirarDinheiro(): void {
    if (this.valorRetirar <= 0) {
      alert('O valor deve ser maior que zero');
      return;
    }

    if (this.valorRetirar > this.dinheiroGuardado) {
      alert('Valor maior que o dinheiro guardado disponível');
      return;
    }

    this.dinheiroGuardadoService.retirar(this.valorRetirar, this.mesSelecionado, this.anoSelecionado).subscribe({
      next: (data) => {
        this.dinheiroGuardado = data.dinheiroGuardado;
        this.fecharModalRetirar();
        // Recarregar dados do dashboard para atualizar o saldo
        this.carregarDados();
        setTimeout(() => this.criarGraficos(), 100);
      },
      error: (err: any) => {
        console.error('Erro ao retirar dinheiro', err);
        alert('Erro ao retirar dinheiro: ' + (err.error?.message || 'Erro desconhecido'));
      }
    });
  }

  navegarPara(rota: string): void {
    this.router.navigate([rota]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
