import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { EffectifClasse } from '../models/EffectifClasse';

@Injectable({ providedIn: 'root' })
export class EffectifClasseService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private effectifClasseRequest$?: Observable<EffectifClasse[]>;
  private effectifClasseSubject = new BehaviorSubject<EffectifClasse[]>([]);

  private invalidateCache(): void {
    this.effectifClasseRequest$ = undefined;
  }

  getEffectifsClasses(forceRefresh = false): Observable<EffectifClasse[]> {
    if (forceRefresh || !this.effectifClasseRequest$) {
      this.effectifClasseRequest$ = this.http
        .get<EffectifClasse[]>(`${this.apiUrl}/effectifs-classes`)
        .pipe(
          tap((data) => this.effectifClasseSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.effectifClasseRequest$;
  }

  getEffectifClasseById(id: string): Observable<EffectifClasse> {
    return this.http.get<EffectifClasse>(`${this.apiUrl}/effectifs-classes/${id}`);
  }

  createEffectifClasse(effectif: Omit<EffectifClasse, 'id' | 'created_at'>): Observable<EffectifClasse> {
    return this.http.post<EffectifClasse>(`${this.apiUrl}/effectifs-classes`, effectif).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateEffectifClasse(id: string, effectif: Partial<EffectifClasse>): Observable<EffectifClasse> {
    return this.http.put<EffectifClasse>(`${this.apiUrl}/effectifs-classes/${id}`, effectif).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteEffectifClasse(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/effectifs-classes/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

