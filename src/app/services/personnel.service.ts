import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Personnel } from '../models/Personnel';

@Injectable({ providedIn: 'root' })
export class PersonnelService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private personnelRequest$?: Observable<Personnel[]>;
  private personnelSubject = new BehaviorSubject<Personnel[]>([]);

  private invalidateCache(): void {
    this.personnelRequest$ = undefined;
  }

  getPersonnels(forceRefresh = false): Observable<Personnel[]> {
    if (forceRefresh || !this.personnelRequest$) {
      this.personnelRequest$ = this.http
        .get<Personnel[]>(`${this.apiUrl}/personnels`)
        .pipe(
          tap((data) => this.personnelSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.personnelRequest$;
  }

  getPersonnelById(id: string): Observable<Personnel> {
    return this.http.get<Personnel>(`${this.apiUrl}/personnels/${id}`);
  }

  createPersonnel(personnel: Omit<Personnel, 'id' | 'created_at'>): Observable<Personnel> {
    return this.http.post<Personnel>(`${this.apiUrl}/personnels`, personnel).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updatePersonnel(id: string, personnel: Partial<Personnel>): Observable<Personnel> {
    return this.http.put<Personnel>(`${this.apiUrl}/personnels/${id}`, personnel).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deletePersonnel(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/personnels/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

