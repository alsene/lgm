import { Component, inject } from '@angular/core';
import { Serie } from '../../models/Serie';
import { SerieService } from '../../services/serie.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-serie',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class SerieComponent {
  private readonly service = inject(SerieService);

  readonly config: ScolariteConfig<Serie> = {
    section: 'Séries',
    eyebrow: 'Gestion scolaire',
    title: 'Séries',
    subtitle: "Parcours guidé pour ajouter une série d'études.",
    listTitle: 'Liste des séries',
    steps: [
      {
        key: 'serie',
        label: 'Série',
        hint: 'Renseigner les informations de la série.',
        fields: [
          { key: 'libelle', label: 'Libellé', required: true, placeholder: 'Ex : Littéraire, Scientifique' },
          { key: 'cycle', label: 'Cycle' },
          { key: 'description', label: 'Description', type: 'textarea' }
        ]
      }
    ],
    columns: [
      { label: 'Libellé', value: (item) => item.libelle },
      { label: 'Cycle', value: (item) => item.cycle, badge: () => 'badge-secondary' },
      { label: 'Description', value: (item) => item.description },
      { label: 'Date de création', value: (item) => formatDate(item.created_at) }
    ],
    itemLabel: (item) => item.libelle,
    list: (forceRefresh) => this.service.getSeries(forceRefresh),
    create: (value) => this.service.createSerie(value),
    update: (id, value) => this.service.updateSerie(id, value),
    remove: (id) => this.service.deleteSerie(id)
  };
}
