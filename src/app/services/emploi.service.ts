import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Emploi } from '../models/Emploi';

@Injectable({ providedIn: 'root' })
export class EmploiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private emploiRequest$?: Observable<Emploi[]>;
  private emploiSubject = new BehaviorSubject<Emploi[]>([]);

  private invalidateCache(): void {
    this.emploiRequest$ = undefined;
  }

  getEmplois(forceRefresh = false): Observable<Emploi[]> {
    if (forceRefresh || !this.emploiRequest$) {
      this.emploiRequest$ = this.http
        .get<Emploi[]>(`${this.apiUrl}/emplois`)
        .pipe(
          tap((data) => this.emploiSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.emploiRequest$;
  }

  getEmploiById(id: string): Observable<Emploi> {
    return this.http.get<Emploi>(`${this.apiUrl}/emplois/${id}`);
  }

  createEmploi(emploi: Omit<Emploi, 'id' | 'created_at'>): Observable<Emploi> {
    return this.http.post<Emploi>(`${this.apiUrl}/emplois`, emploi).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateEmploi(id: string, emploi: Partial<Emploi>): Observable<Emploi> {
    return this.http.put<Emploi>(`${this.apiUrl}/emplois/${id}`, emploi).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteEmploi(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/emplois/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

