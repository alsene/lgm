import { Component, inject } from '@angular/core';
import { ClasseEnseignantMatiere } from '../../models/ClasseEnseignantMatiere';
import { ClasseEnseignantMatiereService } from '../../services/classe-enseignant-matiere.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-classe-enseignant-matiere',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class ClasseEnseignantMatiereComponent {
  private readonly service = inject(ClasseEnseignantMatiereService);

  readonly config: ScolariteConfig<ClasseEnseignantMatiere> = {
    section: 'Enseignants par classe',
    eyebrow: 'Gestion scolaire',
    title: 'Enseignants par classe',
    subtitle: 'Parcours guidé pour affecter un enseignant à une classe et une matière.',
    listTitle: 'Liste des affectations des enseignants',
    steps: [
      {
        key: 'affectation',
        label: 'Affectation',
        hint: "Sélectionner l'enseignant, la classe et la matière.",
        fields: [
          { key: 'enseignant', label: 'Enseignant', type: 'relation', relation: 'enseignant', required: true },
          { key: 'classe', label: 'Classe', type: 'relation', relation: 'classe', required: true },
          { key: 'matiere', label: 'Matière', type: 'relation', relation: 'matiere', required: true },
          { key: 'anneeScolaire', label: 'Année scolaire', type: 'relation', relation: 'anneeScolaire' }
        ]
      }
    ],
    columns: [
      { label: 'Enseignant', value: (item) => relationLabel(item.enseignant) },
      { label: 'Classe', value: (item) => relationLabel(item.classe) },
      { label: 'Matière', value: (item) => relationLabel(item.matiere) },
      { label: 'Année scolaire', value: (item) => relationLabel(item.anneeScolaire) }
    ],
    itemLabel: (item) => relationLabel(item.enseignant),
    list: (forceRefresh) => this.service.getClassesEnseignantsMatieres(forceRefresh),
    create: (value) => this.service.createClasseEnseignantMatiere(value),
    update: (id, value) => this.service.updateClasseEnseignantMatiere(id, value),
    remove: (id) => this.service.deleteClasseEnseignantMatiere(id)
  };
}
