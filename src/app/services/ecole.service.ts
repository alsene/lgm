import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Ecole } from '../models/Ecole';

@Injectable({ providedIn: 'root' })
export class EcoleService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private ecoleRequest$?: Observable<Ecole[]>;
  private ecoleSubject = new BehaviorSubject<Ecole[]>([]);

  private invalidateCache(): void {
    this.ecoleRequest$ = undefined;
  }

  getEcoles(forceRefresh = false): Observable<Ecole[]> {
    if (forceRefresh || !this.ecoleRequest$) {
      this.ecoleRequest$ = this.http
        .get<Ecole[]>(`${this.apiUrl}/ecoles`)
        .pipe(
          tap((data) => this.ecoleSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.ecoleRequest$;
  }

  getEcoleById(id: string): Observable<Ecole> {
    return this.http.get<Ecole>(`${this.apiUrl}/ecoles/${id}`);
  }

  createEcole(ecole: Omit<Ecole, 'id' | 'created_at'>): Observable<Ecole> {
    return this.http.post<Ecole>(`${this.apiUrl}/ecoles`, ecole).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateEcole(id: string, ecole: Partial<Ecole>): Observable<Ecole> {
    return this.http.put<Ecole>(`${this.apiUrl}/ecoles/${id}`, ecole).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteEcole(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/ecoles/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

