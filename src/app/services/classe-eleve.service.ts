import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClasseEleve } from '../models/ClasseEleve';

@Injectable({
  providedIn: 'root'
})
export class ClasseEleveService {
  private apiUrl = '/api/classe-eleves';

  constructor(private http: HttpClient) {}

  getClassesEleves(): Observable<ClasseEleve[]> {
    return this.http.get<ClasseEleve[]>(this.apiUrl);
  }

  getClasseEleve(id: string): Observable<ClasseEleve> {
    return this.http.get<ClasseEleve>(`${this.apiUrl}/${id}`);
  }

  createClasseEleve(classeEleve: ClasseEleve): Observable<ClasseEleve> {
    return this.http.post<ClasseEleve>(this.apiUrl, classeEleve);
  }

  updateClasseEleve(id: string, classeEleve: ClasseEleve): Observable<ClasseEleve> {
    return this.http.put<ClasseEleve>(`${this.apiUrl}/${id}`, classeEleve);
  }

  deleteClasseEleve(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

