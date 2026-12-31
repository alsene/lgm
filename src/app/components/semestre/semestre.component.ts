import { Component, inject } from '@angular/core';
import { Semestre } from '../../models/Semestre';
import { SemestreService } from '../../services/semestre.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-semestre',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class SemestreComponent {
  private readonly service = inject(SemestreService);

  readonly config: ScolariteConfig<Semestre> = {
    section: 'Semestres',
    eyebrow: 'Gestion scolaire',
    title: 'Semestres',
    subtitle: 'Parcours guidé pour ajouter un semestre.',
    listTitle: 'Liste des semestres',
    steps: [
      {
        key: 'semestre',
        label: 'Semestre',
        hint: 'Renseigner les informations du semestre.',
        fields: [
          { key: 'libelle', label: 'Libellé', required: true },
          { key: 'type', label: 'Type' },
          { key: 'numeroOrdre', label: "Numéro d'ordre", type: 'number' },
          { key: 'actif', label: 'Actif', type: 'switch', defaultValue: true }
        ]
      }
    ],
    columns: [
      { label: 'Libellé', value: (item) => item.libelle },
      { label: 'Type', value: (item) => item.type, badge: () => 'badge-secondary' },
      { label: 'Ordre', value: (item) => item.numeroOrdre },
      { label: 'Statut', value: (item) => item.actif ? 'Actif' : 'Inactif', badge: (item) => item.actif ? 'badge-success' : 'badge-muted' }
    ],
    itemLabel: (item) => item.libelle,
    list: (forceRefresh) => this.service.getSemestres(forceRefresh),
    create: (value) => this.service.createSemestre(value),
    update: (id, value) => this.service.updateSemestre(id, value),
    remove: (id) => this.service.deleteSemestre(id)
  };
}
