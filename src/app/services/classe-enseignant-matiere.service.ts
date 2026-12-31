import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { ClasseEnseignantMatiere } from '../models/ClasseEnseignantMatiere';

@Injectable({ providedIn: 'root' })
export class ClasseEnseignantMatiereService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private classeEnseignantMatiereRequest$?: Observable<ClasseEnseignantMatiere[]>;
  private classeEnseignantMatiereSubject = new BehaviorSubject<ClasseEnseignantMatiere[]>([]);

  private invalidateCache(): void {
    this.classeEnseignantMatiereRequest$ = undefined;
  }

  getClassesEnseignantsMatieres(forceRefresh = false): Observable<ClasseEnseignantMatiere[]> {
    if (forceRefresh || !this.classeEnseignantMatiereRequest$) {
      this.classeEnseignantMatiereRequest$ = this.http
        .get<ClasseEnseignantMatiere[]>(`${this.apiUrl}/classes-enseignants-matieres`)
        .pipe(
          tap((data) => this.classeEnseignantMatiereSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.classeEnseignantMatiereRequest$;
  }

  getClasseEnseignantMatiereById(id: string): Observable<ClasseEnseignantMatiere> {
    return this.http.get<ClasseEnseignantMatiere>(`${this.apiUrl}/classes-enseignants-matieres/${id}`);
  }

  createClasseEnseignantMatiere(data: Omit<ClasseEnseignantMatiere, 'id' | 'created_at'>): Observable<ClasseEnseignantMatiere> {
    return this.http.post<ClasseEnseignantMatiere>(`${this.apiUrl}/classes-enseignants-matieres`, data).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateClasseEnseignantMatiere(id: string, data: Partial<ClasseEnseignantMatiere>): Observable<ClasseEnseignantMatiere> {
    return this.http.put<ClasseEnseignantMatiere>(`${this.apiUrl}/classes-enseignants-matieres/${id}`, data).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteClasseEnseignantMatiere(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/classes-enseignants-matieres/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

