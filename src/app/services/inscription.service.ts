import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Inscription } from '../models/Inscription';

@Injectable({ providedIn: 'root' })
export class InscriptionService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private inscriptionRequest$?: Observable<Inscription[]>;
  private inscriptionSubject = new BehaviorSubject<Inscription[]>([]);

  private invalidateCache(): void {
    this.inscriptionRequest$ = undefined;
  }

  getInscriptions(forceRefresh = false): Observable<Inscription[]> {
    if (forceRefresh || !this.inscriptionRequest$) {
      this.inscriptionRequest$ = this.http
        .get<Inscription[]>(`${this.apiUrl}/inscriptions`)
        .pipe(
          tap((data) => this.inscriptionSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.inscriptionRequest$;
  }

  getInscriptionById(id: string): Observable<Inscription> {
    return this.http.get<Inscription>(`${this.apiUrl}/inscriptions/${id}`);
  }

  createInscription(inscription: Omit<Inscription, 'id' | 'created_at'>): Observable<Inscription> {
    return this.http.post<Inscription>(`${this.apiUrl}/inscriptions`, inscription).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateInscription(id: string, inscription: Partial<Inscription>): Observable<Inscription> {
    return this.http.put<Inscription>(`${this.apiUrl}/inscriptions/${id}`, inscription).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteInscription(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/inscriptions/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

