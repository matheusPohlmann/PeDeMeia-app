import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ResumoFinanceiro {
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
  mes: number;
  ano: number;
}

export interface GastoPorCategoria {
  categoria: string;
  tipo: number;
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:5160/api/dashboard';

  constructor(private http: HttpClient) {}

  getResumo(mes?: number, ano?: number): Observable<ResumoFinanceiro> {
    let params = '';
    if (mes && ano) {
      params = `?mes=${mes}&ano=${ano}`;
    }
    return this.http.get<ResumoFinanceiro>(`${this.apiUrl}/resumo${params}`);
  }

  getPorCategoria(mes?: number, ano?: number): Observable<GastoPorCategoria[]> {
    let params = '';
    if (mes && ano) {
      params = `?mes=${mes}&ano=${ano}`;
    }
    return this.http.get<GastoPorCategoria[]>(`${this.apiUrl}/categorias${params}`);
  }
}
