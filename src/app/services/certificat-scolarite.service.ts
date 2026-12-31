import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { CertificatScolarite } from '../models/CertificatScolarite';

@Injectable({ providedIn: 'root' })
export class CertificatScolariteService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private certificatScolariteRequest$?: Observable<CertificatScolarite[]>;
  private certificatScolariteSubject = new BehaviorSubject<CertificatScolarite[]>([]);

  private invalidateCache(): void {
    this.certificatScolariteRequest$ = undefined;
  }

  getCertificatsScolarite(forceRefresh = false): Observable<CertificatScolarite[]> {
    if (forceRefresh || !this.certificatScolariteRequest$) {
      this.certificatScolariteRequest$ = this.http
        .get<CertificatScolarite[]>(`${this.apiUrl}/certificats-scolarite`)
        .pipe(
          tap((data) => this.certificatScolariteSubject.next(data)),
          shareReplay(1)
        );
    }
    return this.certificatScolariteRequest$;
  }

  getCertificatScolariteById(id: string): Observable<CertificatScolarite> {
    return this.http.get<CertificatScolarite>(`${this.apiUrl}/certificats-scolarite/${id}`);
  }

  createCertificatScolarite(certificat: Omit<CertificatScolarite, 'id' | 'created_at'>): Observable<CertificatScolarite> {
    return this.http.post<CertificatScolarite>(`${this.apiUrl}/certificats-scolarite`, certificat).pipe(
      tap(() => this.invalidateCache())
    );
  }

  updateCertificatScolarite(id: string, certificat: Partial<CertificatScolarite>): Observable<CertificatScolarite> {
    return this.http.put<CertificatScolarite>(`${this.apiUrl}/certificats-scolarite/${id}`, certificat).pipe(
      tap(() => this.invalidateCache())
    );
  }

  deleteCertificatScolarite(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/certificats-scolarite/${id}`).pipe(
      tap(() => this.invalidateCache())
    );
  }
}

