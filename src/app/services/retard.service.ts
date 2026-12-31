import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Retard } from '../models/Retard';

@Injectable({ providedIn: 'root' })
export class RetardService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private retardRequest$?: Observable<Retard[]>;
  private retardSubject = new BehaviorSubject<Retard[]>([]);

  private invalidateCache(): void {
    this.retardRequest$ = undefined;
  }

  getRetards(forceRefresh = false): Observable<Retard[]> {
    if (forceRefresh || !this.retardRequest$) {
      this.retardRequest$ = this.http
        .get<Retard[]>(`${this.apiUrl}/retards`)
        .pipe(
          tap((data) => this.retardSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.retardRequest$;
  }

  getRetardById(id: string): Observable<Retard> {
    return this.http.get<Retard>(`${this.apiUrl}/retards/${id}`);
  }

  createRetard(retard: Omit<Retard, 'id' | 'created_at'>): Observable<Retard> {
    return this.http.post<Retard>(`${this.apiUrl}/retards`, retard).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateRetard(id: string, retard: Partial<Retard>): Observable<Retard> {
    return this.http.put<Retard>(`${this.apiUrl}/retards/${id}`, retard).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteRetard(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/retards/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

