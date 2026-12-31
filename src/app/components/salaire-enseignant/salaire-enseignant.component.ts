import { Component, inject } from '@angular/core';
import { SalaireEnseignant } from '../../models/SalaireEnseignant';
import { SalaireEnseignantService } from '../../services/salaire-enseignant.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, formatMontant, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-salaire-enseignant',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class SalaireEnseignantComponent {
  private readonly service = inject(SalaireEnseignantService);

  readonly config: ScolariteConfig<SalaireEnseignant> = {
    section: 'Salaires des enseignants',
    eyebrow: 'Gestion scolaire',
    title: 'Salaires des enseignants',
    subtitle: 'Parcours guidé pour enregistrer un salaire.',
    listTitle: 'Liste des salaires',
    steps: [
      {
        key: 'beneficiaire',
        label: 'Bénéficiaire',
        hint: "Sélectionner le bénéficiaire et l'année scolaire.",
        fields: [
          { key: 'enseignant', label: 'Enseignant', type: 'relation', relation: 'enseignant' },
          { key: 'anneeScolaire', label: 'Année scolaire', type: 'relation', relation: 'anneeScolaire' }
        ]
      },
      {
        key: 'paiement',
        label: 'Paiement',
        hint: 'Renseigner les informations du règlement.',
        fields: [
          { key: 'mois', label: 'Mois', required: true, placeholder: 'Ex : Janvier' },
          { key: 'montant', label: 'Montant (CFA)', type: 'number', required: true, min: 0, defaultValue: 0 },
          { key: 'avance', label: 'Avance (CFA)', type: 'number', required: true, min: 0, defaultValue: 0 },
          { key: 'datePaiement', label: 'Date de paiement', type: 'date', required: true }
        ]
      }
    ],
    columns: [
      { label: 'Enseignant', value: (item) => relationLabel(item.enseignant) },
      { label: 'Mois', value: (item) => item.mois },
      { label: 'Montant', value: (item) => formatMontant(item.montant) },
      { label: 'Avance', value: (item) => formatMontant(item.avance) },
      { label: 'Restant', value: (item) => formatMontant(item.montant - item.avance), badge: (item) => item.montant - item.avance > 0 ? 'badge-warning' : 'badge-success' },
      { label: 'Date de paiement', value: (item) => formatDate(item.datePaiement) }
    ],
    itemLabel: (item) => relationLabel(item.enseignant) || item.mois,
    list: (forceRefresh) => this.service.getSalairesEnseignants(forceRefresh),
    create: (value) => this.service.createSalaireEnseignant(value),
    update: (id, value) => this.service.updateSalaireEnseignant(id, value),
    remove: (id) => this.service.deleteSalaireEnseignant(id)
  };
}
