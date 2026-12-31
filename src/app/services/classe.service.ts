import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Classe } from '../models/Classe';

@Injectable({ providedIn: 'root' })
export class ClasseService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private classeRequest$?: Observable<Classe[]>;
  private classeSubject = new BehaviorSubject<Classe[]>([]);

  private invalidateCache(): void {
    this.classeRequest$ = undefined;
  }

  getClasses(forceRefresh = false): Observable<Classe[]> {
    if (forceRefresh || !this.classeRequest$) {
      this.classeRequest$ = this.http
        .get<Classe[]>(`${this.apiUrl}/classes`)
        .pipe(
          tap((data) => this.classeSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.classeRequest$;
  }

  getClasseById(id: string): Observable<Classe> {
    return this.http.get<Classe>(`${this.apiUrl}/classes/${id}`);
  }

  createClasse(classe: Omit<Classe, 'id' | 'created_at'>): Observable<Classe> {
    return this.http.post<Classe>(`${this.apiUrl}/classes`, classe).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateClasse(id: string, classe: Partial<Classe>): Observable<Classe> {
    return this.http.put<Classe>(`${this.apiUrl}/classes/${id}`, classe).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteClasse(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/classes/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

