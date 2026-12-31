import { Component, inject } from '@angular/core';
import { SalairePersonnel } from '../../models/SalairePersonnel';
import { SalairePersonnelService } from '../../services/salaire-personnel.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, formatMontant, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-salaire-personnel',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class SalairePersonnelComponent {
  private readonly service = inject(SalairePersonnelService);

  readonly config: ScolariteConfig<SalairePersonnel> = {
    section: 'Salaires du personnel',
    eyebrow: 'Gestion scolaire',
    title: 'Salaires du personnel',
    subtitle: 'Parcours guidé pour enregistrer un salaire.',
    listTitle: 'Liste des salaires',
    steps: [
      {
        key: 'beneficiaire',
        label: 'Bénéficiaire',
        hint: "Sélectionner le bénéficiaire et l'année scolaire.",
        fields: [
          { key: 'personnel', label: 'Personnel', type: 'relation', relation: 'personnel' },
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
      { label: 'Personnel', value: (item) => relationLabel(item.personnel) },
      { label: 'Mois', value: (item) => item.mois },
      { label: 'Montant', value: (item) => formatMontant(item.montant) },
      { label: 'Avance', value: (item) => formatMontant(item.avance) },
      { label: 'Restant', value: (item) => formatMontant(item.montant - item.avance), badge: (item) => item.montant - item.avance > 0 ? 'badge-warning' : 'badge-success' },
      { label: 'Date de paiement', value: (item) => formatDate(item.datePaiement) }
    ],
    itemLabel: (item) => relationLabel(item.personnel) || item.mois,
    list: (forceRefresh) => this.service.getSalairesPersonnels(forceRefresh),
    create: (value) => this.service.createSalairePersonnel(value),
    update: (id, value) => this.service.updateSalairePersonnel(id, value),
    remove: (id) => this.service.deleteSalairePersonnel(id)
  };
}
