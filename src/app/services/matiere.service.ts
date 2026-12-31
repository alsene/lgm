import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Matiere } from '../models/Matiere';

@Injectable({ providedIn: 'root' })
export class MatiereService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private matiereRequest$?: Observable<Matiere[]>;
  private matiereSubject = new BehaviorSubject<Matiere[]>([]);

  private invalidateCache(): void {
    this.matiereRequest$ = undefined;
  }

  getMatieres(forceRefresh = false): Observable<Matiere[]> {
    if (forceRefresh || !this.matiereRequest$) {
      this.matiereRequest$ = this.http
        .get<Matiere[]>(`${this.apiUrl}/matieres`)
        .pipe(
          tap((data) => this.matiereSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.matiereRequest$;
  }

  getMatiereById(id: string): Observable<Matiere> {
    return this.http.get<Matiere>(`${this.apiUrl}/matieres/${id}`);
  }

  createMatiere(matiere: Omit<Matiere, 'id' | 'created_at'>): Observable<Matiere> {
    return this.http.post<Matiere>(`${this.apiUrl}/matieres`, matiere).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateMatiere(id: string, matiere: Partial<Matiere>): Observable<Matiere> {
    return this.http.put<Matiere>(`${this.apiUrl}/matieres/${id}`, matiere).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteMatiere(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/matieres/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

