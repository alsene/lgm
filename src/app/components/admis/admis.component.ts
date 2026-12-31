import { Component, inject } from '@angular/core';
import { Admis } from '../../models/Admis';
import { AdmisService } from '../../services/admis.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-admis',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class AdmisComponent {
  private readonly service = inject(AdmisService);

  readonly config: ScolariteConfig<Admis> = {
    section: 'Admis aux examens',
    eyebrow: 'Vie scolaire',
    title: 'Admis aux examens',
    subtitle: 'Parcours guidé pour enregistrer les élèves admis.',
    listTitle: 'Liste des admis',
    steps: [
      {
        key: 'eleve',
        label: 'Élève et classe',
        hint: "Sélectionner l'élève, la classe et l'année scolaire.",
        fields: [
          { key: 'eleve', label: 'Élève', type: 'relation', relation: 'eleve' },
          { key: 'classe', label: 'Classe', type: 'relation', relation: 'classe' },
          { key: 'anneeScolaire', label: 'Année scolaire', type: 'relation', relation: 'anneeScolaire' }
        ]
      },
      {
        key: 'examen',
        label: 'Examen',
        hint: 'Renseigner le diplôme obtenu.',
        fields: [
          { key: 'diplome', label: 'Diplôme', required: true, placeholder: 'Ex : Baccalauréat' },
          { key: 'cycle', label: 'Cycle', placeholder: 'Ex : Secondaire' }
        ]
      }
    ],
    columns: [
      { label: 'Élève', value: (item) => relationLabel(item.eleve) },
      { label: 'Classe', value: (item) => relationLabel(item.classe) },
      { label: 'Diplôme', value: (item) => item.diplome },
      { label: 'Cycle', value: (item) => item.cycle, badge: () => 'badge-secondary' },
      { label: 'Date de création', value: (item) => formatDate(item.created_at) }
    ],
    itemLabel: (item) => relationLabel(item.eleve) || item.diplome,
    list: (forceRefresh) => this.service.getAdmis(forceRefresh),
    create: (value) => this.service.createAdmis(value),
    update: (id, value) => this.service.updateAdmis(id, value),
    remove: (id) => this.service.deleteAdmis(id)
  };
}
