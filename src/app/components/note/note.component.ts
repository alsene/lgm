import { Component, inject } from '@angular/core';
import { Note } from '../../models/Note';
import { NoteService } from '../../services/note.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-note',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class NoteComponent {
  private readonly service = inject(NoteService);

  readonly config: ScolariteConfig<Note> = {
    section: 'Notes',
    eyebrow: 'Élève',
    title: 'Notes',
    subtitle: 'Parcours guidé pour saisir les notes des élèves.',
    listTitle: 'Liste des notes',
    steps: [
      {
        key: 'contexte',
        label: 'Élève et matière',
        hint: "Sélectionner l'élève et le contexte de la note.",
        fields: [
          { key: 'eleve', label: 'Élève', type: 'relation', relation: 'eleve' },
          { key: 'classe', label: 'Classe', type: 'relation', relation: 'classe' },
          { key: 'matiere', label: 'Matière', type: 'relation', relation: 'matiere' },
          { key: 'semestre', label: 'Semestre', type: 'relation', relation: 'semestre' },
          { key: 'anneeScolaire', label: 'Année scolaire', type: 'relation', relation: 'anneeScolaire' }
        ]
      },
      {
        key: 'evaluation',
        label: 'Évaluation',
        hint: "Renseigner les résultats de l'évaluation.",
        fields: [
          { key: 'valeur', label: 'Valeur', type: 'number', step: '0.01' },
          { key: 'date', label: 'Date', type: 'date' },
          { key: 'trimestre', label: 'Trimestre' },
          { key: 'controle1', label: 'Contrôle 1', type: 'number', step: '0.01' },
          { key: 'controle2', label: 'Contrôle 2', type: 'number', step: '0.01' },
          { key: 'controle3', label: 'Contrôle 3', type: 'number', step: '0.01' },
          { key: 'composition', label: 'Composition', type: 'number', step: '0.01' }
        ]
      }
    ],
    columns: [
      { label: 'Élève', value: (item) => relationLabel(item.eleve) },
      { label: 'Matière', value: (item) => relationLabel(item.matiere) },
      { label: 'Valeur', value: (item) => item.valeur },
      { label: 'Date', value: (item) => formatDate(item.date) },
      { label: 'Trimestre', value: (item) => item.trimestre, badge: () => 'badge-secondary' }
    ],
    itemLabel: (item) => relationLabel(item.eleve),
    list: (forceRefresh) => this.service.getNotes(forceRefresh),
    create: (value) => this.service.createNote(value),
    update: (id, value) => this.service.updateNote(id, value),
    remove: (id) => this.service.deleteNote(id)
  };
}
