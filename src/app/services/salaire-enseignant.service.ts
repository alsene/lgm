import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { SalaireEnseignant } from '../models/SalaireEnseignant';

@Injectable({ providedIn: 'root' })
export class SalaireEnseignantService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private salaireEnseignantRequest$?: Observable<SalaireEnseignant[]>;
  private salaireEnseignantSubject = new BehaviorSubject<SalaireEnseignant[]>([]);

  private invalidateCache(): void {
    this.salaireEnseignantRequest$ = undefined;
  }

  getSalairesEnseignants(forceRefresh = false): Observable<SalaireEnseignant[]> {
    if (forceRefresh || !this.salaireEnseignantRequest$) {
      this.salaireEnseignantRequest$ = this.http
        .get<SalaireEnseignant[]>(`${this.apiUrl}/salaires-enseignants`)
        .pipe(
          tap((data) => this.salaireEnseignantSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.salaireEnseignantRequest$;
  }

  getSalaireEnseignantById(id: string): Observable<SalaireEnseignant> {
    return this.http.get<SalaireEnseignant>(`${this.apiUrl}/salaires-enseignants/${id}`);
  }

  createSalaireEnseignant(salaire: Omit<SalaireEnseignant, 'id' | 'created_at'>): Observable<SalaireEnseignant> {
    return this.http.post<SalaireEnseignant>(`${this.apiUrl}/salaires-enseignants`, salaire).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateSalaireEnseignant(id: string, salaire: Partial<SalaireEnseignant>): Observable<SalaireEnseignant> {
    return this.http.put<SalaireEnseignant>(`${this.apiUrl}/salaires-enseignants/${id}`, salaire).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteSalaireEnseignant(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/salaires-enseignants/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

