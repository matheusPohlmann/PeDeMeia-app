import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Meta } from '../models/meta.model';

@Injectable({
  providedIn: 'root'
})
export class MetaService {
  private apiUrl = 'http://localhost:5160/api/metas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Meta[]> {
    return this.http.get<Meta[]>(this.apiUrl);
  }

  create(meta: Meta): Observable<Meta> {
    return this.http.post<Meta>(this.apiUrl, meta);
  }

  update(id: number, meta: Meta): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, meta);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
