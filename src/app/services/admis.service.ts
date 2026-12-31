import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Admis } from '../models/Admis';

@Injectable({ providedIn: 'root' })
export class AdmisService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private admisRequest$?: Observable<Admis[]>;
  private admisSubject = new BehaviorSubject<Admis[]>([]);

  private invalidateCache(): void {
    this.admisRequest$ = undefined;
  }

  getAdmis(forceRefresh = false): Observable<Admis[]> {
    if (forceRefresh || !this.admisRequest$) {
      this.admisRequest$ = this.http
        .get<Admis[]>(`${this.apiUrl}/admis`)
        .pipe(
          tap((data) => this.admisSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.admisRequest$;
  }

  getAdmisById(id: string): Observable<Admis> {
    return this.http.get<Admis>(`${this.apiUrl}/admis/${id}`);
  }

  createAdmis(admis: Omit<Admis, 'id' | 'created_at'>): Observable<Admis> {
    return this.http.post<Admis>(`${this.apiUrl}/admis`, admis).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateAdmis(id: string, admis: Partial<Admis>): Observable<Admis> {
    return this.http.put<Admis>(`${this.apiUrl}/admis/${id}`, admis).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteAdmis(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admis/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

