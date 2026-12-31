import { Component, inject } from '@angular/core';
import { Salle } from '../../models/Salle';
import { SalleService } from '../../services/salle.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-salle',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class SalleComponent {
  private readonly service = inject(SalleService);

  readonly config: ScolariteConfig<Salle> = {
    section: 'Salles',
    eyebrow: 'Enseignant',
    title: 'Salles',
    subtitle: 'Parcours guidé pour ajouter une salle.',
    listTitle: 'Liste des salles',
    steps: [
      {
        key: 'salle',
        label: 'Salle',
        hint: 'Renseigner le nom et le bloc.',
        fields: [
          { key: 'nom', label: 'Nom', required: true },
          { key: 'bloc', label: 'Bloc' }
        ]
      }
    ],
    columns: [
      { label: 'Nom', value: (item) => item.nom },
      { label: 'Bloc', value: (item) => item.bloc, badge: () => 'badge-secondary' }
    ],
    itemLabel: (item) => item.nom,
    list: (forceRefresh) => this.service.getSalles(forceRefresh),
    create: (value) => this.service.createSalle(value),
    update: (id, value) => this.service.updateSalle(id, value),
    remove: (id) => this.service.deleteSalle(id)
  };
}
