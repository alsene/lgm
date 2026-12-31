import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Serie } from '../models/Serie';

@Injectable({ providedIn: 'root' })
export class SerieService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private serieRequest$?: Observable<Serie[]>;
  private serieSubject = new BehaviorSubject<Serie[]>([]);

  private invalidateCache(): void {
    this.serieRequest$ = undefined;
  }

  getSeries(forceRefresh = false): Observable<Serie[]> {
    if (forceRefresh || !this.serieRequest$) {
      this.serieRequest$ = this.http
        .get<Serie[]>(`${this.apiUrl}/series`)
        .pipe(
          tap((data) => this.serieSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.serieRequest$;
  }

  getSerieById(id: string): Observable<Serie> {
    return this.http.get<Serie>(`${this.apiUrl}/series/${id}`);
  }

  createSerie(serie: Omit<Serie, 'id' | 'created_at'>): Observable<Serie> {
    return this.http.post<Serie>(`${this.apiUrl}/series`, serie).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateSerie(id: string, serie: Partial<Serie>): Observable<Serie> {
    return this.http.put<Serie>(`${this.apiUrl}/series/${id}`, serie).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteSerie(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/series/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

