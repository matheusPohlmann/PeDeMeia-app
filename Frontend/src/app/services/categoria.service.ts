import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface CategoriaPersonalizada {
  id?: number;
  nome: string;
  icone: string;
  tipo: 'receita' | 'despesa';
}

interface CategoriaBackend {
  id?: number;
  nome: string;
  icone: string;
  tipo: number; // 0 = Receita, 1 = Despesa
}

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  private apiUrl = 'http://localhost:5160/api/categorias';

  constructor(private http: HttpClient) {}

  private toBackend(categoria: CategoriaPersonalizada): CategoriaBackend {
    return {
      ...categoria,
      tipo: categoria.tipo === 'receita' ? 0 : 1
    };
  }

  private toFrontend(categoria: CategoriaBackend): CategoriaPersonalizada {
    return {
      ...categoria,
      tipo: categoria.tipo === 0 ? 'receita' : 'despesa'
    };
  }

  getAll(): Observable<CategoriaPersonalizada[]> {
    return this.http.get<CategoriaBackend[]>(this.apiUrl).pipe(
      map(categorias => categorias.map(c => this.toFrontend(c)))
    );
  }

  create(categoria: CategoriaPersonalizada): Observable<CategoriaPersonalizada> {
    return this.http.post<CategoriaBackend>(this.apiUrl, this.toBackend(categoria)).pipe(
      map(c => this.toFrontend(c))
    );
  }

  update(id: number, categoria: CategoriaPersonalizada): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, { ...this.toBackend(categoria), id });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
