import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Salle } from '../models/Salle';

@Injectable({ providedIn: 'root' })
export class SalleService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private salleRequest$?: Observable<Salle[]>;
  private salleSubject = new BehaviorSubject<Salle[]>([]);

  private invalidateCache(): void {
    this.salleRequest$ = undefined;
  }

  getSalles(forceRefresh = false): Observable<Salle[]> {
    if (forceRefresh || !this.salleRequest$) {
      this.salleRequest$ = this.http
        .get<Salle[]>(`${this.apiUrl}/salles`)
        .pipe(
          tap((data) => this.salleSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.salleRequest$;
  }

  getSalleById(id: string): Observable<Salle> {
    return this.http.get<Salle>(`${this.apiUrl}/salles/${id}`);
  }

  createSalle(salle: Omit<Salle, 'id' | 'created_at'>): Observable<Salle> {
    return this.http.post<Salle>(`${this.apiUrl}/salles`, salle).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateSalle(id: string, salle: Partial<Salle>): Observable<Salle> {
    return this.http.put<Salle>(`${this.apiUrl}/salles/${id}`, salle).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteSalle(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/salles/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

