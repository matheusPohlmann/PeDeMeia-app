import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transacao } from '../models/transacao.model';

@Injectable({
  providedIn: 'root'
})
export class TransacaoService {
  private apiUrl = 'http://localhost:5160/api/transacoes';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Transacao[]> {
    return this.http.get<Transacao[]>(this.apiUrl);
  }

  getById(id: number): Observable<Transacao> {
    return this.http.get<Transacao>(`${this.apiUrl}/${id}`);
  }

  create(transacao: Transacao): Observable<Transacao> {
    return this.http.post<Transacao>(this.apiUrl, transacao);
  }

  update(id: number, transacao: Transacao): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, transacao);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
