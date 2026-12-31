import { Component, inject } from '@angular/core';
import { Emploi } from '../../models/Emploi';
import { EmploiService } from '../../services/emploi.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-emploi',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class EmploiComponent {
  private readonly service = inject(EmploiService);

  readonly config: ScolariteConfig<Emploi> = {
    section: 'Emplois du temps',
    eyebrow: 'Enseignant',
    title: 'Emplois du temps',
    subtitle: 'Parcours guidé pour planifier un cours.',
    listTitle: 'Liste des emplois du temps',
    steps: [
      {
        key: 'cours',
        label: 'Cours',
        hint: 'Renseigner le cours et les participants.',
        fields: [
          { key: 'titre', label: 'Titre', required: true },
          { key: 'classe', label: 'Classe', type: 'relation', relation: 'classe' },
          { key: 'matiere', label: 'Matière', type: 'relation', relation: 'matiere' },
          { key: 'enseignant', label: 'Enseignant', type: 'relation', relation: 'enseignant' },
          { key: 'salle', label: 'Salle', type: 'relation', relation: 'salle' },
          { key: 'anneeScolaire', label: 'Année scolaire', type: 'relation', relation: 'anneeScolaire' }
        ]
      },
      {
        key: 'horaire',
        label: 'Horaire',
        hint: 'Renseigner le jour, les heures et la période.',
        fields: [
          { key: 'jour', label: 'Jour', type: 'select', options: [{ value: 'Lundi', label: 'Lundi' }, { value: 'Mardi', label: 'Mardi' }, { value: 'Mercredi', label: 'Mercredi' }, { value: 'Jeudi', label: 'Jeudi' }, { value: 'Vendredi', label: 'Vendredi' }, { value: 'Samedi', label: 'Samedi' }, { value: 'Dimanche', label: 'Dimanche' }] },
          { key: 'heureDebut', label: 'Heure de début', type: 'time' },
          { key: 'heureFin', label: 'Heure de fin', type: 'time' },
          { key: 'dateDebut', label: 'Date de début', type: 'date' },
          { key: 'dateFin', label: 'Date de fin', type: 'date' }
        ]
      }
    ],
    columns: [
      { label: 'Titre', value: (item) => item.titre },
      { label: 'Classe', value: (item) => relationLabel(item.classe) },
      { label: 'Jour', value: (item) => item.jour, badge: () => 'badge-secondary' },
      { label: 'Horaire', value: (item) => [item.heureDebut, item.heureFin].filter(Boolean).join(' - ') },
      { label: 'Date de début', value: (item) => formatDate(item.dateDebut) },
      { label: 'Date de fin', value: (item) => formatDate(item.dateFin) }
    ],
    itemLabel: (item) => item.titre,
    list: (forceRefresh) => this.service.getEmplois(forceRefresh),
    create: (value) => this.service.createEmploi(value),
    update: (id, value) => this.service.updateEmploi(id, value),
    remove: (id) => this.service.deleteEmploi(id)
  };
}
