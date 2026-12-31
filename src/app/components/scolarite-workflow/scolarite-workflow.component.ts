import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideDynamicIcon } from '@lucide/angular';
import { firstValueFrom } from 'rxjs';
import { AppShellComponent } from '../app-shell.component';
import { ToastService } from '../../services/toast.service';
import { ScolariteRelationsService } from './scolarite-relations.service';
import {
  RelationName,
  ScolariteConfig,
  ScolariteField,
  ScolariteStep,
  formatDate,
  relationLabel,
  toDateInputValue
} from './scolarite-workflow.model';

const RECAP_STEP: ScolariteStep = {
  key: 'recapitulatif',
  label: 'Récapitulatif',
  hint: 'Vérifier toutes les informations avant validation finale.',
  fields: []
};

/** Parcours guidé + liste, avec le design de app-workflow-employe. */
@Component({
  selector: 'app-scolarite-workflow',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideDynamicIcon, AppShellComponent],
  templateUrl: './scolarite-workflow.component.html',
  // Styles partagés avec le workflow employé : une seule source pour le design.
  styleUrls: [
    '../../workflow-employe/workflow-employe.component.css',
    '../../workflow-employe/employer/employer.component.css'
  ]
})
export class ScolariteWorkflowComponent implements OnInit {
  @Input({ required: true }) config!: ScolariteConfig;

  private readonly relations = inject(ScolariteRelationsService);
  private readonly toast = inject(ToastService);

  steps: ScolariteStep[] = [];
  payload: Record<string, any> = {};
  relationOptions: Partial<Record<RelationName, any[]>> = {};
  relationErrors: Partial<Record<RelationName, boolean>> = {};
  items: any[] = [];
  currentStep = 0;
  editingId: string | null = null;
  isSubmitting = false;
  private editingItem: any = null;
  submitError = '';
  isLoading = false;
  listError = '';

  readonly relationLabel = relationLabel;

  ngOnInit(): void {
    this.steps = this.config.steps.length ? [...this.config.steps, RECAP_STEP] : [];
    this.payload = this.createInitialPayload();
    this.loadRelations();
    this.loadItems();
  }

  get currentStepMeta(): ScolariteStep {
    return this.steps[this.currentStep];
  }

  get isRecap(): boolean {
    return this.currentStep === this.steps.length - 1;
  }

  get completionPercent(): number {
    return Math.round(((this.currentStep + 1) / this.steps.length) * 100);
  }

  isStepAccessible(index: number): boolean {
    return index < this.steps.length - 1 || this.areAllStepsValid();
  }

  isCurrentStepValid(): boolean {
    return this.isRecap ? this.areAllStepsValid() : this.isStepValid(this.currentStepMeta);
  }

  areAllStepsValid(): boolean {
    return this.config.steps.every((step) => this.isStepValid(step));
  }

  goToStep(index: number): void {
    if (index >= 0 && index < this.steps.length && this.isStepAccessible(index)) {
      this.currentStep = index;
    }
  }

  nextStep(): void {
    if (this.isCurrentStepValid()) {
      this.goToStep(this.currentStep + 1);
    }
  }

  previousStep(): void {
    this.goToStep(this.currentStep - 1);
  }

  async submit(): Promise<void> {
    const isEditing = this.editingId !== null;
    if (this.isSubmitting || !this.areAllStepsValid() || (!isEditing && !this.isRecap)) {
      return;
    }

    const request$ = isEditing
      ? this.config.update?.(this.editingId!, this.toRequestValue())
      : this.config.create?.(this.toRequestValue());
    if (!request$) {
      return;
    }

    this.isSubmitting = true;
    this.submitError = '';
    try {
      await firstValueFrom(request$, { defaultValue: null });
      this.toast.success(isEditing ? 'Modification enregistrée avec succès.' : 'Enregistrement effectué avec succès.');
      this.reset();
      this.loadItems(true);
    } catch {
      this.submitError = isEditing
        ? 'Échec de la modification. Vérifiez le backend puis réessayez.'
        : "Échec de l'enregistrement. Vérifiez le backend puis réessayez.";
      this.toast.error(this.submitError);
    } finally {
      this.isSubmitting = false;
    }
  }

  reset(): void {
    this.payload = this.createInitialPayload();
    this.currentStep = 0;
    this.editingId = null;
    this.editingItem = null;
    this.submitError = '';
  }

  edit(item: any): void {
    this.payload = this.createInitialPayload();
    for (const field of this.allFields()) {
      const value = item[field.key];
      if (value !== undefined && value !== null) {
        this.payload[field.key] = field.type === 'date' ? toDateInputValue(value) : value;
      }
    }
    this.editingId = item.id;
    this.editingItem = item;
    this.currentStep = 0;
    this.submitError = '';
  }

  async remove(item: any): Promise<void> {
    const label = this.config.itemLabel(item) || 'cet enregistrement';
    if (!this.config.remove || !window.confirm(`Supprimer ${label} ?`)) {
      return;
    }

    try {
      await firstValueFrom(this.config.remove(item.id), { defaultValue: null });
      this.toast.success('Suppression effectuée avec succès.');
      if (this.editingId === item.id) {
        this.reset();
      }
      this.loadItems(true);
    } catch {
      this.toast.error('Échec de la suppression. Vérifiez le backend puis réessayez.');
    }
  }

  loadItems(forceRefresh = false): void {
    this.isLoading = true;
    this.listError = '';
    this.config.list(forceRefresh).subscribe({
      next: (items) => {
        this.items = this.sortByCreation(Array.isArray(items) ? items : []);
        this.isLoading = false;
      },
      error: () => {
        this.items = [];
        this.listError = 'Impossible de charger la liste.';
        this.isLoading = false;
      }
    });
  }

  displayValue(field: ScolariteField): string {
    const value = this.payload[field.key];
    switch (field.type) {
      case 'relation': return relationLabel(value) || '-';
      case 'switch': return value ? 'Oui' : 'Non';
      case 'date': return formatDate(value) || '-';
      case 'select': return field.options?.find((option) => option.value === value)?.label || value || '-';
      default: return value === null || value === undefined || value === '' ? '-' : String(value);
    }
  }

  cellValue(value: unknown): string {
    return value === null || value === undefined || value === '' ? '-' : String(value);
  }

  getInitials(item: any): string {
    return (this.config.itemLabel(item) || '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || '--';
  }

  trackByItem(index: number, item: any): string | number {
    return item?.id || index;
  }

  compareById(a: any, b: any): boolean {
    return a && b ? a.id === b.id : a === b;
  }

  private allFields(): ScolariteField[] {
    return this.config.steps.flatMap((step) => step.fields);
  }

  private isStepValid(step: ScolariteStep): boolean {
    return step.fields.every((field) => {
      const value = this.payload[field.key];
      if (this.isEmpty(value)) {
        return !field.required;
      }
      return field.type !== 'number' || field.min === undefined || Number(value) >= field.min;
    });
  }

  private createInitialPayload(): Record<string, any> {
    return Object.fromEntries(this.allFields().map((field) => [field.key, this.initialValue(field)]));
  }

  private initialValue(field: ScolariteField): unknown {
    if (field.defaultValue !== undefined) {
      return field.defaultValue;
    }
    if (field.type === 'switch') {
      return false;
    }
    return field.type === 'relation' || field.type === 'number' ? null : '';
  }

  /** Un champ vide n'est transmis (null) que s'il efface une valeur existante. */
  private toRequestValue(): Record<string, any> {
    const value: Record<string, any> = {};
    for (const { key } of this.allFields()) {
      const current = this.payload[key];
      if (!this.isEmpty(current)) {
        value[key] = current;
      } else if (!this.isEmpty(this.editingItem?.[key])) {
        value[key] = null;
      }
    }
    return value;
  }
  private isEmpty(value: unknown): boolean {
    return value === null || value === undefined || String(value).trim() === '';
  }
  private loadRelations(): void {
    const names = new Set(this.allFields().flatMap((field) => field.relation ? [field.relation] : []));
    for (const name of names) {
      this.relations.getOptions(name).subscribe({
        next: (options) => this.relationOptions[name] = Array.isArray(options) ? options : [],
        error: () => this.relationErrors[name] = true
      });
    }
  }

  private sortByCreation(items: any[]): any[] {
    return [...items].sort((a, b) => String(b?.created_at ?? '').localeCompare(String(a?.created_at ?? '')));
  }
}

