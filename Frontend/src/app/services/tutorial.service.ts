import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';

export interface TutorialStep {
  title: string;
  description: string;
  target?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  action?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TutorialService {
  private showTutorialSubject = new BehaviorSubject<boolean>(false);
  private currentStepSubject = new BehaviorSubject<number>(0);
  
  public showTutorial$ = this.showTutorialSubject.asObservable();
  public currentStep$ = this.currentStepSubject.asObservable();

  private tutorialSteps: TutorialStep[] = [
    {
      title: '👋 Bem-vindo ao Pé de Meia!',
      description: 'Vamos fazer um tour rápido pelas funcionalidades do sistema de gestão financeira pessoal.',
      position: 'bottom'
    },
    {
      title: '📊 Dashboard',
      description: 'Aqui você visualiza seu resumo financeiro do mês: receitas, despesas, saldo e gastos por categoria.',
      position: 'bottom'
    },
    {
      title: '📥 Exportar para Excel',
      description: 'Clique neste botão para exportar seus dados financeiros para uma planilha Excel.',
      position: 'bottom'
    },
    {
      title: '💰 Transações',
      description: 'Na página de Transações você pode registrar todas suas receitas e despesas. Clique em "Nova Transação" para adicionar.',
      position: 'bottom'
    },
    {
      title: '🎯 Metas de Economia',
      description: 'Defina metas de economia e acompanhe seu progresso. Perfeito para planejar viagens, compras ou reserva de emergência.',
      position: 'bottom'
    },
    {
      title: '👤 Perfil',
      description: 'No seu perfil você pode atualizar seus dados pessoais e alterar sua senha de acesso.',
      position: 'bottom'
    },
    {
      title: '🌙 Modo Escuro',
      description: 'Alterne entre modo claro e escuro clicando neste botão. Sua preferência será salva automaticamente.',
      position: 'bottom'
    },
    {
      title: '✅ Tudo Pronto!',
      description: 'Agora você está pronto para começar a gerenciar suas finanças. Boa sorte! 🚀',
      position: 'bottom'
    }
  ];

  constructor(private authService: AuthService) {}

  shouldShowTutorial(): boolean {
    let tutorialConcluido = false;
    this.authService.currentUser$.subscribe(user => {
      tutorialConcluido = user ? user.tutorialConcluido : false;
    }).unsubscribe();
    return !tutorialConcluido;
  }

  startTutorial(): void {
    this.currentStepSubject.next(0);
    this.showTutorialSubject.next(true);
  }

  nextStep(): void {
    const currentStep = this.currentStepSubject.value;
    if (currentStep < this.tutorialSteps.length - 1) {
      this.currentStepSubject.next(currentStep + 1);
    } else {
      this.completeTutorial();
    }
  }

  previousStep(): void {
    const currentStep = this.currentStepSubject.value;
    if (currentStep > 0) {
      this.currentStepSubject.next(currentStep - 1);
    }
  }

  skipTutorial(): void {
    this.completeTutorial();
  }

  completeTutorial(): void {
    this.authService.concluirTutorial(true).subscribe({
      next: () => {
        this.showTutorialSubject.next(false);
        this.currentStepSubject.next(0);
      },
      error: (err) => {
        console.error('Erro ao concluir tutorial', err);
        // Mesmo com erro, fecha o tutorial
        this.showTutorialSubject.next(false);
        this.currentStepSubject.next(0);
      }
    });
  }

  getCurrentStep(): TutorialStep {
    return this.tutorialSteps[this.currentStepSubject.value];
  }

  getTotalSteps(): number {
    return this.tutorialSteps.length;
  }

  getCurrentStepNumber(): number {
    return this.currentStepSubject.value;
  }

  resetTutorial(): void {
    this.authService.concluirTutorial(false).subscribe({
      next: () => {
        console.log('Tutorial resetado com sucesso');
      },
      error: (err) => {
        console.error('Erro ao resetar tutorial', err);
      }
    });
  }
}
