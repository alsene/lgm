import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AnneeScolaire } from '../models/AnneeScolaire';

@Injectable({ providedIn: 'root' })
export class AnneeScolaireService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private anneeScolaireRequest$?: Observable<AnneeScolaire[]>;
  private anneeScolaireSubject = new BehaviorSubject<AnneeScolaire[]>([]);

  private invalidateCache(): void {
    this.anneeScolaireRequest$ = undefined;
  }

  getAnneesScolaires(forceRefresh = false): Observable<AnneeScolaire[]> {
    if (forceRefresh || !this.anneeScolaireRequest$) {
      this.anneeScolaireRequest$ = this.http
        .get<AnneeScolaire[]>(`${this.apiUrl}/annees-scolaires`)
        .pipe(
          tap((data) => this.anneeScolaireSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.anneeScolaireRequest$;
  }

  getAnneeScolaireById(id: string): Observable<AnneeScolaire> {
    return this.http.get<AnneeScolaire>(`${this.apiUrl}/annees-scolaires/${id}`);
  }

  createAnneeScolaire(anneeScolaire: Omit<AnneeScolaire, 'id' | 'created_at'>): Observable<AnneeScolaire> {
    return this.http.post<AnneeScolaire>(`${this.apiUrl}/annees-scolaires`, anneeScolaire).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateAnneeScolaire(id: string, anneeScolaire: Partial<AnneeScolaire>): Observable<AnneeScolaire> {
    return this.http.put<AnneeScolaire>(`${this.apiUrl}/annees-scolaires/${id}`, anneeScolaire).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteAnneeScolaire(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/annees-scolaires/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

