import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MetaService } from '../../services/meta.service';
import { Meta } from '../../models/meta.model';

@Component({
  selector: 'app-meta-anual-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './meta-anual-modal.html',
  styleUrl: './meta-anual-modal.scss',
})
export class MetaAnualModal implements OnInit {
  @Input() tipo: 'primeira' | 'revisao' = 'primeira';
  @Input() metaAnterior: Meta | null = null;
  @Input() saldoAcumulado: number = 0;
  @Output() metaCriada = new EventEmitter<void>();
  
  metaForm: FormGroup;
  anoAtual = new Date().getFullYear();
  metaAtingida = false;

  constructor(
    private fb: FormBuilder,
    private metaService: MetaService
  ) {
    this.metaForm = this.fb.group({
      valorAlvo: ['', [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    if (this.tipo === 'revisao' && this.metaAnterior) {
      this.metaAtingida = this.saldoAcumulado >= this.metaAnterior.valorAlvo;
    }
  }

  formatarValor(event: any): void {
    let valor = event.target.value.replace(/\D/g, '');
    if (valor) {
      valor = (parseInt(valor) / 100).toFixed(2);
      event.target.value = this.formatarMoeda(parseFloat(valor));
    }
  }

  formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  salvar(): void {
    if (this.metaForm.valid) {
      const formValue = this.metaForm.value;
      const valorString = formValue.valorAlvo.toString().replace(/\D/g, '');
      const valorNumerico = parseFloat(valorString) / 100;

      const dataInicio = new Date(this.anoAtual, 0, 1); // 1º de janeiro
      const dataFim = new Date(this.anoAtual, 11, 31); // 31 de dezembro

      const meta: Meta = {
        descricao: `Meta de Economia ${this.anoAtual}`,
        valorAlvo: valorNumerico,
        valorAtual: 0,
        dataInicio: dataInicio,
        dataFim: dataFim
      };

      this.metaService.create(meta).subscribe({
        next: () => {
          this.metaCriada.emit();
        },
        error: (err) => console.error('Erro ao criar meta anual', err)
      });
    }
  }
}
