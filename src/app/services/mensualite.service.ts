import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Mensualite } from '../models/Mensualite';

@Injectable({ providedIn: 'root' })
export class MensualiteService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private mensualiteRequest$?: Observable<Mensualite[]>;
  private mensualiteSubject = new BehaviorSubject<Mensualite[]>([]);

  private invalidateCache(): void {
    this.mensualiteRequest$ = undefined;
  }

  getMensualites(forceRefresh = false): Observable<Mensualite[]> {
    if (forceRefresh || !this.mensualiteRequest$) {
      this.mensualiteRequest$ = this.http
        .get<Mensualite[]>(`${this.apiUrl}/mensualites`)
        .pipe(
          tap((data) => this.mensualiteSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.mensualiteRequest$;
  }

  getMensualiteById(id: string): Observable<Mensualite> {
    return this.http.get<Mensualite>(`${this.apiUrl}/mensualites/${id}`);
  }

  createMensualite(mensualite: Omit<Mensualite, 'id' | 'created_at'>): Observable<Mensualite> {
    return this.http.post<Mensualite>(`${this.apiUrl}/mensualites`, mensualite).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateMensualite(id: string, mensualite: Partial<Mensualite>): Observable<Mensualite> {
    return this.http.put<Mensualite>(`${this.apiUrl}/mensualites/${id}`, mensualite).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteMensualite(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/mensualites/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

