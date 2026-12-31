import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Absence } from '../models/Absence';

@Injectable({ providedIn: 'root' })
export class AbsenceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private absenceRequest$?: Observable<Absence[]>;
  private absenceSubject = new BehaviorSubject<Absence[]>([]);

  private invalidateCache(): void {
    this.absenceRequest$ = undefined;
  }

  getAbsences(forceRefresh = false): Observable<Absence[]> {
    if (forceRefresh || !this.absenceRequest$) {
      this.absenceRequest$ = this.http
        .get<Absence[]>(`${this.apiUrl}/absences`)
        .pipe(
          tap((data) => this.absenceSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.absenceRequest$;
  }

  getAbsenceById(id: string): Observable<Absence> {
    return this.http.get<Absence>(`${this.apiUrl}/absences/${id}`);
  }

  createAbsence(absence: Omit<Absence, 'id' | 'created_at'>): Observable<Absence> {
    return this.http.post<Absence>(`${this.apiUrl}/absences`, absence).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateAbsence(id: string, absence: Partial<Absence>): Observable<Absence> {
    return this.http.put<Absence>(`${this.apiUrl}/absences/${id}`, absence).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteAbsence(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/absences/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

