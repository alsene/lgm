import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Courrier } from '../models/Courrier';

@Injectable({ providedIn: 'root' })
export class CourrierService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private courrierRequest$?: Observable<Courrier[]>;
  private courrierSubject = new BehaviorSubject<Courrier[]>([]);

  private invalidateCache(): void {
    this.courrierRequest$ = undefined;
  }

  getCourriers(forceRefresh = false): Observable<Courrier[]> {
    if (forceRefresh || !this.courrierRequest$) {
      this.courrierRequest$ = this.http
        .get<Courrier[]>(`${this.apiUrl}/courriers`)
        .pipe(
          tap((data) => this.courrierSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.courrierRequest$;
  }

  getCourrierById(id: string): Observable<Courrier> {
    return this.http.get<Courrier>(`${this.apiUrl}/courriers/${id}`);
  }

  createCourrier(courrier: Omit<Courrier, 'id' | 'created_at'>): Observable<Courrier> {
    return this.http.post<Courrier>(`${this.apiUrl}/courriers`, courrier).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateCourrier(id: string, courrier: Partial<Courrier>): Observable<Courrier> {
    return this.http.put<Courrier>(`${this.apiUrl}/courriers/${id}`, courrier).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteCourrier(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/courriers/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

