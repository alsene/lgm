import { Component, inject } from '@angular/core';
import { Classe } from '../../models/Classe';
import { ClasseService } from '../../services/classe.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-classe',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class ClasseComponent {
  private readonly service = inject(ClasseService);

  readonly config: ScolariteConfig<Classe> = {
    section: 'Classes',
    eyebrow: 'Gestion scolaire',
    title: 'Classes',
    subtitle: 'Parcours guidé pour ajouter une classe.',
    listTitle: 'Liste des classes',
    steps: [
      {
        key: 'classe',
        label: 'Classe',
        hint: 'Renseigner le nom et le niveau.',
        fields: [
          { key: 'nom', label: 'Nom', required: true },
          { key: 'niveau', label: 'Niveau' },
          { key: 'cycle', label: 'Cycle' },
          { key: 'serie', label: 'Série', type: 'relation', relation: 'serie' }
        ]
      },
      {
        key: 'parametres',
        label: 'Paramètres',
        hint: "Préciser la notation et l'ordre.",
        fields: [
          { key: 'note_sur', label: 'Note sur', type: 'number', min: 0 },
          { key: 'numero_ordre', label: "Numéro d'ordre", type: 'number', min: 0 }
        ]
      }
    ],
    columns: [
      { label: 'Nom', value: (item) => item.nom },
      { label: 'Niveau', value: (item) => item.niveau },
      { label: 'Cycle', value: (item) => item.cycle, badge: () => 'badge-secondary' },
      { label: 'Série', value: (item) => relationLabel(item.serie) },
      { label: 'Note sur', value: (item) => item.note_sur }
    ],
    itemLabel: (item) => item.nom,
    list: (forceRefresh) => this.service.getClasses(forceRefresh),
    create: (value) => this.service.createClasse(value),
    update: (id, value) => this.service.updateClasse(id, value),
    remove: (id) => this.service.deleteClasse(id)
  };
}
