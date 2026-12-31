import { Component, inject } from '@angular/core';
import { EffectifClasse } from '../../models/EffectifClasse';
import { EffectifClasseService } from '../../services/effectif-classe.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-effectif-classe',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class EffectifClasseComponent {
  private readonly service = inject(EffectifClasseService);

  readonly config: ScolariteConfig<EffectifClasse> = {
    section: 'Effectifs par classe',
    eyebrow: 'Gestion scolaire',
    title: 'Effectifs par classe',
    subtitle: "Nombre d'élèves par classe et par année scolaire.",
    listTitle: 'Liste des effectifs',
    steps: [],
    columns: [
      { label: 'Classe', value: (item) => relationLabel(item.classe) },
      { label: 'Année scolaire', value: (item) => relationLabel(item.anneeScolaire) },
      { label: 'Effectif', value: (item) => item.effectif, badge: () => 'badge-secondary' }
    ],
    itemLabel: (item) => relationLabel(item.classe),
    list: (forceRefresh) => this.service.getEffectifsClasses(forceRefresh)
  };
}
