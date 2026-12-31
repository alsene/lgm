import { Component, inject } from '@angular/core';
import { Absence } from '../../models/Absence';
import { AbsenceService } from '../../services/absence.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-absence',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class AbsenceComponent {
  private readonly service = inject(AbsenceService);

  readonly config: ScolariteConfig<Absence> = {
    section: 'Absences',
    eyebrow: 'Vie scolaire',
    title: 'Absences',
    subtitle: 'Parcours guidé pour déclarer une absence.',
    listTitle: 'Liste des absences',
    steps: [
      {
        key: 'personne',
        label: 'Personne concernée',
        hint: "Sélectionner l'élève ou l'enseignant et le contexte scolaire.",
        fields: [
          { key: 'eleve', label: 'Élève', type: 'relation', relation: 'eleve' },
          { key: 'enseignant', label: 'Enseignant', type: 'relation', relation: 'enseignant' },
          { key: 'semestre', label: 'Semestre', type: 'relation', relation: 'semestre' },
          { key: 'anneeScolaire', label: 'Année scolaire', type: 'relation', relation: 'anneeScolaire' }
        ]
      },
      {
        key: 'periode',
        label: 'Période',
        hint: "Renseigner la période de l'absence.",
        fields: [
          { key: 'periode', label: 'Période', required: true },
          { key: 'heure', label: 'Heure' },
          { key: 'date_debut', label: 'Date de début', type: 'date', required: true },
          { key: 'date_fin', label: 'Date de fin', type: 'date', required: true }
        ]
      },
      {
        key: 'justification',
        label: 'Justification',
        hint: 'Préciser le motif et la décision.',
        fields: [
          { key: 'autorisee', label: 'Autorisée', type: 'switch' },
          { key: 'decision', label: 'Décision' },
          { key: 'motif', label: 'Motif', type: 'textarea' }
        ]
      }
    ],
    columns: [
      { label: 'Personne', value: (item) => relationLabel(item.eleve) || relationLabel(item.enseignant) },
      { label: 'Période', value: (item) => item.periode },
      { label: 'Date de début', value: (item) => formatDate(item.date_debut) },
      { label: 'Date de fin', value: (item) => formatDate(item.date_fin) },
      { label: 'Motif', value: (item) => item.motif },
      { label: 'Autorisée', value: (item) => item.autorisee ? 'Oui' : 'Non', badge: (item) => item.autorisee ? 'badge-success' : 'badge-muted' }
    ],
    itemLabel: (item) => relationLabel(item.eleve) || relationLabel(item.enseignant) || item.periode,
    list: (forceRefresh) => this.service.getAbsences(forceRefresh),
    create: (value) => this.service.createAbsence(value),
    update: (id, value) => this.service.updateAbsence(id, value),
    remove: (id) => this.service.deleteAbsence(id)
  };
}
