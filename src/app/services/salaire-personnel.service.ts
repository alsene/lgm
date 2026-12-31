import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { SalairePersonnel } from '../models/SalairePersonnel';

@Injectable({ providedIn: 'root' })
export class SalairePersonnelService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private salairePersonnelRequest$?: Observable<SalairePersonnel[]>;
  private salairePersonnelSubject = new BehaviorSubject<SalairePersonnel[]>([]);

  private invalidateCache(): void {
    this.salairePersonnelRequest$ = undefined;
  }

  getSalairesPersonnels(forceRefresh = false): Observable<SalairePersonnel[]> {
    if (forceRefresh || !this.salairePersonnelRequest$) {
      this.salairePersonnelRequest$ = this.http
        .get<SalairePersonnel[]>(`${this.apiUrl}/salaires-personnels`)
        .pipe(
          tap((data) => this.salairePersonnelSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.salairePersonnelRequest$;
  }

  getSalairePersonnelById(id: string): Observable<SalairePersonnel> {
    return this.http.get<SalairePersonnel>(`${this.apiUrl}/salaires-personnels/${id}`);
  }

  createSalairePersonnel(salaire: Omit<SalairePersonnel, 'id' | 'created_at'>): Observable<SalairePersonnel> {
    return this.http.post<SalairePersonnel>(`${this.apiUrl}/salaires-personnels`, salaire).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateSalairePersonnel(id: string, salaire: Partial<SalairePersonnel>): Observable<SalairePersonnel> {
    return this.http.put<SalairePersonnel>(`${this.apiUrl}/salaires-personnels/${id}`, salaire).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteSalairePersonnel(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/salaires-personnels/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

