import { Component, inject } from '@angular/core';
import { ClasseMatiere } from '../../models/ClasseMatiere';
import { ClasseMatiereService } from '../../services/classe-matiere.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-classe-matiere',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class ClasseMatiereComponent {
  private readonly service = inject(ClasseMatiereService);

  readonly config: ScolariteConfig<ClasseMatiere> = {
    section: 'Matières par classe',
    eyebrow: 'Gestion scolaire',
    title: 'Matières par classe',
    subtitle: 'Parcours guidé pour associer une matière à une classe.',
    listTitle: 'Liste des matières par classe',
    steps: [
      {
        key: 'association',
        label: 'Association',
        hint: 'Sélectionner la classe, la matière et le coefficient.',
        fields: [
          { key: 'classe', label: 'Classe', type: 'relation', relation: 'classe', required: true },
          { key: 'matiere', label: 'Matière', type: 'relation', relation: 'matiere', required: true },
          { key: 'coef', label: 'Coefficient', type: 'number', min: 0 }
        ]
      }
    ],
    columns: [
      { label: 'Classe', value: (item) => relationLabel(item.classe) },
      { label: 'Matière', value: (item) => relationLabel(item.matiere) },
      { label: 'Coefficient', value: (item) => item.coef }
    ],
    itemLabel: (item) => [relationLabel(item.classe), relationLabel(item.matiere)].filter(Boolean).join(' '),
    list: (forceRefresh) => this.service.getClassesMatieres(forceRefresh),
    create: (value) => this.service.createClasseMatiere(value),
    update: (id, value) => this.service.updateClasseMatiere(id, value),
    remove: (id) => this.service.deleteClasseMatiere(id)
  };
}
