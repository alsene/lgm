import { Component, inject } from '@angular/core';
import { ClasseEleve } from '../../models/ClasseEleve';
import { ClasseEleveService } from '../../services/classe-eleve.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-classe-eleve',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class ClasseEleveComponent {
  private readonly service = inject(ClasseEleveService);

  readonly config: ScolariteConfig<ClasseEleve> = {
    section: 'Affectation / Passage',
    eyebrow: 'Élève',
    title: 'Affectation / Passage',
    subtitle: 'Parcours guidé pour affecter un élève à une classe.',
    listTitle: 'Liste des affectations',
    steps: [
      {
        key: 'affectation',
        label: 'Affectation',
        hint: "Sélectionner l'élève, la classe et l'année scolaire.",
        fields: [
          { key: 'eleve', label: 'Élève', type: 'relation', relation: 'eleve' },
          { key: 'classe', label: 'Classe', type: 'relation', relation: 'classe' },
          { key: 'anneeScolaire', label: 'Année scolaire', type: 'relation', relation: 'anneeScolaire' },
          { key: 'etat', label: 'État' }
        ]
      },
      {
        key: 'periode',
        label: 'Période',
        hint: "Renseigner la période d'affectation.",
        fields: [
          { key: 'dateDebut', label: 'Date de début', type: 'date' },
          { key: 'dateFin', label: 'Date de fin', type: 'date' }
        ]
      }
    ],
    columns: [
      { label: 'Élève', value: (item) => relationLabel(item.eleve) },
      { label: 'Classe', value: (item) => relationLabel(item.classe) },
      { label: 'Année scolaire', value: (item) => relationLabel(item.anneeScolaire) },
      { label: 'Date de début', value: (item) => formatDate(item.dateDebut) },
      { label: 'Date de fin', value: (item) => formatDate(item.dateFin) },
      { label: 'État', value: (item) => item.etat, badge: () => 'badge-secondary' }
    ],
    itemLabel: (item) => relationLabel(item.eleve),
    list: () => this.service.getClassesEleves(),
    create: (value) => this.service.createClasseEleve(value),
    update: (id, value) => this.service.updateClasseEleve(id, value),
    remove: (id) => this.service.deleteClasseEleve(id)
  };
}
