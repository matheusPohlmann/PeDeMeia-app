import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DinheiroGuardadoResponse {
  dinheiroGuardado: number;
}

@Injectable({
  providedIn: 'root'
})
export class DinheiroGuardadoService {
  private apiUrl = 'http://localhost:5160/api/dinheiroguardado';

  constructor(private http: HttpClient) {}

  get(): Observable<DinheiroGuardadoResponse> {
    return this.http.get<DinheiroGuardadoResponse>(this.apiUrl);
  }

  guardar(valor: number, mes: number, ano: number): Observable<DinheiroGuardadoResponse> {
    return this.http.post<DinheiroGuardadoResponse>(`${this.apiUrl}/guardar`, { valor, mes, ano });
  }

  retirar(valor: number, mes: number, ano: number): Observable<DinheiroGuardadoResponse> {
    return this.http.post<DinheiroGuardadoResponse>(`${this.apiUrl}/retirar`, { valor, mes, ano });
  }
}
