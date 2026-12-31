import { Component, inject } from '@angular/core';
import { AnneeScolaire } from '../../models/AnneeScolaire';
import { AnneeScolaireService } from '../../services/annee-scolaire.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-annee-scolaire',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class AnneeScolaireComponent {
  private readonly service = inject(AnneeScolaireService);

  readonly config: ScolariteConfig<AnneeScolaire> = {
    section: 'Années scolaires',
    eyebrow: 'Gestion scolaire',
    title: 'Années scolaires',
    subtitle: 'Parcours guidé pour ajouter une année scolaire.',
    listTitle: 'Liste des années scolaires',
    steps: [
      {
        key: 'annee',
        label: 'Année scolaire',
        hint: "Renseigner le libellé et l'ordre.",
        fields: [
          { key: 'libelle', label: 'Libellé', required: true, placeholder: 'Ex : 2026-2027' },
          { key: 'numeroOrdre', label: "Numéro d'ordre", type: 'number', min: 0 },
          { key: 'enCours', label: 'En cours', type: 'switch' }
        ]
      }
    ],
    columns: [
      { label: 'Libellé', value: (item) => item.libelle },
      { label: 'Ordre', value: (item) => item.numeroOrdre },
      { label: 'En cours', value: (item) => item.enCours ? 'Oui' : 'Non', badge: (item) => item.enCours ? 'badge-success' : 'badge-muted' }
    ],
    itemLabel: (item) => item.libelle,
    list: (forceRefresh) => this.service.getAnneesScolaires(forceRefresh),
    create: (value) => this.service.createAnneeScolaire(value),
    update: (id, value) => this.service.updateAnneeScolaire(id, value),
    remove: (id) => this.service.deleteAnneeScolaire(id)
  };
}
