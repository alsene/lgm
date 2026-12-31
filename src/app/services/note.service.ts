import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Note } from '../models/Note';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private noteRequest$?: Observable<Note[]>;
  private noteSubject = new BehaviorSubject<Note[]>([]);

  private invalidateCache(): void {
    this.noteRequest$ = undefined;
  }

  getNotes(forceRefresh = false): Observable<Note[]> {
    if (forceRefresh || !this.noteRequest$) {
      this.noteRequest$ = this.http
        .get<Note[]>(`${this.apiUrl}/notes`)
        .pipe(
          tap((data) => this.noteSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.noteRequest$;
  }

  getNoteById(id: string): Observable<Note> {
    return this.http.get<Note>(`${this.apiUrl}/notes/${id}`);
  }

  createNote(note: Omit<Note, 'id' | 'created_at'>): Observable<Note> {
    return this.http.post<Note>(`${this.apiUrl}/notes`, note).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateNote(id: string, note: Partial<Note>): Observable<Note> {
    return this.http.put<Note>(`${this.apiUrl}/notes/${id}`, note).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteNote(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/notes/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

