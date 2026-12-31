import { Component, inject } from '@angular/core';
import { Retard } from '../../models/Retard';
import { RetardService } from '../../services/retard.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-retard',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class RetardComponent {
  private readonly service = inject(RetardService);

  readonly config: ScolariteConfig<Retard> = {
    section: 'Retards',
    eyebrow: 'Vie scolaire',
    title: 'Retards',
    subtitle: 'Parcours guidé pour déclarer un retard.',
    listTitle: 'Liste des retards',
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
        key: 'retard',
        label: 'Retard',
        hint: 'Renseigner la date et la durée du retard.',
        fields: [
          { key: 'date', label: 'Date', type: 'date' },
          { key: 'heure', label: 'Heure', type: 'time' },
          { key: 'duree', label: 'Durée', type: 'number', min: 0 },
          { key: 'periode', label: 'Période' }
        ]
      },
      {
        key: 'justification',
        label: 'Justification',
        hint: 'Préciser le motif et la décision.',
        fields: [
          { key: 'autorise', label: 'Autorisé', type: 'switch' },
          { key: 'decision', label: 'Décision' },
          { key: 'motif', label: 'Motif', type: 'textarea' }
        ]
      }
    ],
    columns: [
      { label: 'Personne', value: (item) => relationLabel(item.eleve) || relationLabel(item.enseignant) },
      { label: 'Date', value: (item) => formatDate(item.date) },
      { label: 'Heure', value: (item) => item.heure },
      { label: 'Durée', value: (item) => item.duree },
      { label: 'Motif', value: (item) => item.motif },
      { label: 'Autorisé', value: (item) => item.autorise ? 'Oui' : 'Non', badge: (item) => item.autorise ? 'badge-success' : 'badge-muted' }
    ],
    itemLabel: (item) => relationLabel(item.eleve) || relationLabel(item.enseignant),
    list: (forceRefresh) => this.service.getRetards(forceRefresh),
    create: (value) => this.service.createRetard(value),
    update: (id, value) => this.service.updateRetard(id, value),
    remove: (id) => this.service.deleteRetard(id)
  };
}
