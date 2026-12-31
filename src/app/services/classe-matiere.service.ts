import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { ClasseMatiere } from '../models/ClasseMatiere';

@Injectable({ providedIn: 'root' })
export class ClasseMatiereService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private classeMatiereRequest$?: Observable<ClasseMatiere[]>;
  private classeMatiereSubject = new BehaviorSubject<ClasseMatiere[]>([]);

  private invalidateCache(): void {
    this.classeMatiereRequest$ = undefined;
  }

  getClassesMatieres(forceRefresh = false): Observable<ClasseMatiere[]> {
    if (forceRefresh || !this.classeMatiereRequest$) {
      this.classeMatiereRequest$ = this.http
        .get<ClasseMatiere[]>(`${this.apiUrl}/classes-matieres`)
        .pipe(
          tap((data) => this.classeMatiereSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.classeMatiereRequest$;
  }

  getClasseMatiereById(id: string): Observable<ClasseMatiere> {
    return this.http.get<ClasseMatiere>(`${this.apiUrl}/classes-matieres/${id}`);
  }

  createClasseMatiere(classeMatiere: Omit<ClasseMatiere, 'id' | 'created_at'>): Observable<ClasseMatiere> {
    return this.http.post<ClasseMatiere>(`${this.apiUrl}/classes-matieres`, classeMatiere).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateClasseMatiere(id: string, classeMatiere: Partial<ClasseMatiere>): Observable<ClasseMatiere> {
    return this.http.put<ClasseMatiere>(`${this.apiUrl}/classes-matieres/${id}`, classeMatiere).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteClasseMatiere(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/classes-matieres/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

