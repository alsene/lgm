import { Component, inject } from '@angular/core';
import { Matiere } from '../../models/Matiere';
import { MatiereService } from '../../services/matiere.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-matiere',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class MatiereComponent {
  private readonly service = inject(MatiereService);

  readonly config: ScolariteConfig<Matiere> = {
    section: 'Matières',
    eyebrow: 'Enseignant',
    title: 'Matières',
    subtitle: 'Parcours guidé pour ajouter une matière.',
    listTitle: 'Liste des matières',
    steps: [
      {
        key: 'identification',
        label: 'Identification',
        hint: 'Renseigner le libellé et le code.',
        fields: [
          { key: 'libelle', label: 'Libellé', required: true },
          { key: 'code', label: 'Code' },
          { key: 'abrege', label: 'Abrégé' }
        ]
      },
      {
        key: 'classement',
        label: 'Classement',
        hint: "Préciser le cycle, le domaine et l'ordre.",
        fields: [
          { key: 'cycle', label: 'Cycle' },
          { key: 'domaine', label: 'Domaine' },
          { key: 'ordre', label: 'Ordre', type: 'number', min: 0 }
        ]
      }
    ],
    columns: [
      { label: 'Libellé', value: (item) => item.libelle },
      { label: 'Code', value: (item) => item.code },
      { label: 'Domaine', value: (item) => item.domaine },
      { label: 'Cycle', value: (item) => item.cycle, badge: () => 'badge-secondary' }
    ],
    itemLabel: (item) => item.libelle,
    list: (forceRefresh) => this.service.getMatieres(forceRefresh),
    create: (value) => this.service.createMatiere(value),
    update: (id, value) => this.service.updateMatiere(id, value),
    remove: (id) => this.service.deleteMatiere(id)
  };
}
