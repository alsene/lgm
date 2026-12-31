import { Observable } from 'rxjs';

export type RelationName =
  | 'eleve'
  | 'classe'
  | 'enseignant'
  | 'matiere'
  | 'salle'
  | 'semestre'
  | 'anneeScolaire'
  | 'personnel'
  | 'serie';

export type ScolariteFieldType =
  | 'text' | 'email' | 'tel' | 'number' | 'date' | 'time'
  | 'textarea' | 'select' | 'switch' | 'relation';

export interface ScolariteField {
  key: string;
  label: string;
  /** 'text' par défaut. */
  type?: ScolariteFieldType;
  required?: boolean;
  placeholder?: string;
  min?: number;
  step?: string;
  options?: { value: string; label: string }[];
  relation?: RelationName;
  defaultValue?: unknown;
}

export interface ScolariteStep {
  key: string;
  label: string;
  hint: string;
  fields: ScolariteField[];
}

export interface ScolariteColumn<T> {
  label: string;
  value: (item: T) => unknown;
  badge?: (item: T) => string;
}

export interface ScolariteConfig<T = any> {
  /** Libellé du fil d'Ariane. */
  section: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  listTitle: string;
  /** Une configuration sans étape affiche uniquement la liste. */
  steps: ScolariteStep[];
  columns: ScolariteColumn<T>[];
  itemLabel: (item: T) => string;
  list: (forceRefresh: boolean) => Observable<T[]>;
  create?: (value: any) => Observable<unknown>;
  update?: (id: string, value: any) => Observable<unknown>;
  remove?: (id: string) => Observable<unknown>;
}

/** Libellé lisible d'une entité liée (élève, classe, matière...). */
export function relationLabel(value: any): string {
  if (value == null) {
    return '';
  }
  const person = [value.nom, value.prenom].filter(Boolean).join(' ');
  return person || value.libelle || value.numero || '';
}

export function toDateInputValue(value: unknown): string {
  if (value == null || value === '') {
    return '';
  }
  const raw = String(value).trim();
  const iso = raw.match(/^\d{4}-\d{2}-\d{2}/);
  if (iso) {
    return iso[0];
  }
  const french = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  return french ? `${french[3]}-${french[2].padStart(2, '0')}-${french[1].padStart(2, '0')}` : '';
}

export function formatDate(value: unknown): string {
  const date = toDateInputValue(value);
  return date ? date.split('-').reverse().join('/') : '';
}

export function formatMontant(value: unknown): string {
  return `${Number(value ?? 0).toLocaleString('fr-FR')} CFA`;
}

