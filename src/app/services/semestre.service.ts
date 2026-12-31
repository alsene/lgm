import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Semestre } from '../models/Semestre';

@Injectable({ providedIn: 'root' })
export class SemestreService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private semestreRequest$?: Observable<Semestre[]>;
  private semestreSubject = new BehaviorSubject<Semestre[]>([]);

  private invalidateCache(): void {
    this.semestreRequest$ = undefined;
  }

  getSemestres(forceRefresh = false): Observable<Semestre[]> {
    if (forceRefresh || !this.semestreRequest$) {
      this.semestreRequest$ = this.http
        .get<Semestre[]>(`${this.apiUrl}/semestres`)
        .pipe(
          tap((data) => this.semestreSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.semestreRequest$;
  }

  getSemestreById(id: string): Observable<Semestre> {
    return this.http.get<Semestre>(`${this.apiUrl}/semestres/${id}`);
  }

  createSemestre(semestre: Omit<Semestre, 'id' | 'created_at'>): Observable<Semestre> {
    return this.http.post<Semestre>(`${this.apiUrl}/semestres`, semestre).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateSemestre(id: string, semestre: Partial<Semestre>): Observable<Semestre> {
    return this.http.put<Semestre>(`${this.apiUrl}/semestres/${id}`, semestre).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteSemestre(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/semestres/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

