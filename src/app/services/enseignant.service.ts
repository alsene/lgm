import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Enseignant } from '../models/Enseignant';

@Injectable({ providedIn: 'root' })
export class EnseignantService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private enseignantRequest$?: Observable<Enseignant[]>;
  private enseignantSubject = new BehaviorSubject<Enseignant[]>([]);

  private invalidateCache(): void {
    this.enseignantRequest$ = undefined;
  }

  getEnseignants(forceRefresh = false): Observable<Enseignant[]> {
    if (forceRefresh || !this.enseignantRequest$) {
      this.enseignantRequest$ = this.http
        .get<Enseignant[]>(`${this.apiUrl}/enseignants`)
        .pipe(
          tap((data) => this.enseignantSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.enseignantRequest$;
  }

  getEnseignantById(id: string): Observable<Enseignant> {
    return this.http.get<Enseignant>(`${this.apiUrl}/enseignants/${id}`);
  }

  createEnseignant(enseignant: Omit<Enseignant, 'id' | 'created_at'>): Observable<Enseignant> {
    return this.http.post<Enseignant>(`${this.apiUrl}/enseignants`, enseignant).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateEnseignant(id: string, enseignant: Partial<Enseignant>): Observable<Enseignant> {
    return this.http.put<Enseignant>(`${this.apiUrl}/enseignants/${id}`, enseignant).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteEnseignant(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/enseignants/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

