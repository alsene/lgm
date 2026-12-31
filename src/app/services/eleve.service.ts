import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Eleve } from '../models/Eleve';

@Injectable({ providedIn: 'root' })
export class EleveService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private eleveRequest$?: Observable<Eleve[]>;
  private eleveSubject = new BehaviorSubject<Eleve[]>([]);

  private invalidateCache(): void {
    this.eleveRequest$ = undefined;
  }

  getEleves(forceRefresh = false): Observable<Eleve[]> {
    if (forceRefresh || !this.eleveRequest$) {
      this.eleveRequest$ = this.http
        .get<Eleve[]>(`${this.apiUrl}/eleves`)
        .pipe(
          tap((data) => this.eleveSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.eleveRequest$;
  }

  getEleveById(id: string): Observable<Eleve> {
    return this.http.get<Eleve>(`${this.apiUrl}/eleves/${id}`);
  }

  createEleve(eleve: Omit<Eleve, 'id' | 'created_at'>): Observable<Eleve> {
    return this.http.post<Eleve>(`${this.apiUrl}/eleves`, eleve).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateEleve(id: string, eleve: Partial<Eleve>): Observable<Eleve> {
    return this.http.put<Eleve>(`${this.apiUrl}/eleves/${id}`, eleve).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteEleve(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/eleves/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

