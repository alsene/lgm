import { Component, inject } from '@angular/core';
import { Mensualite } from '../../models/Mensualite';
import { MensualiteService } from '../../services/mensualite.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, formatMontant, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-mensualite',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class MensualiteComponent {
  private readonly service = inject(MensualiteService);

  readonly config: ScolariteConfig<Mensualite> = {
    section: 'Mensualités',
    eyebrow: 'Élève',
    title: 'Mensualités',
    subtitle: 'Parcours guidé pour enregistrer les mensualités payées par les élèves.',
    listTitle: 'Liste des mensualités',
    steps: [
      {
        key: 'eleve',
        label: 'Élève et classe',
        hint: "Sélectionner l'élève, la classe et l'année scolaire.",
        fields: [
          { key: 'eleve', label: 'Élève', type: 'relation', relation: 'eleve' },
          { key: 'classe', label: 'Classe', type: 'relation', relation: 'classe' },
          { key: 'anneeScolaire', label: 'Année scolaire', type: 'relation', relation: 'anneeScolaire' }
        ]
      },
      {
        key: 'paiement',
        label: 'Paiement',
        hint: 'Renseigner les informations du règlement.',
        fields: [
          { key: 'numero', label: 'Numéro de reçu', placeholder: 'Ex : 001' },
          { key: 'mois', label: 'Mois', required: true, placeholder: 'Ex : Janvier' },
          { key: 'montant', label: 'Montant (CFA)', type: 'number', required: true, min: 0, defaultValue: 0 },
          { key: 'avance', label: 'Avance (CFA)', type: 'number', required: true, min: 0, defaultValue: 0 },
          { key: 'datePaiement', label: 'Date de paiement', type: 'date', required: true }
        ]
      }
    ],
    columns: [
      { label: 'Élève', value: (item) => relationLabel(item.eleve) },
      { label: 'Numéro de reçu', value: (item) => item.numero },
      { label: 'Mois', value: (item) => item.mois },
      { label: 'Montant', value: (item) => formatMontant(item.montant) },
      { label: 'Avance', value: (item) => formatMontant(item.avance) },
      { label: 'Restant', value: (item) => formatMontant(item.montant - item.avance), badge: (item) => item.montant - item.avance > 0 ? 'badge-warning' : 'badge-success' },
      { label: 'Date de paiement', value: (item) => formatDate(item.datePaiement) }
    ],
    itemLabel: (item) => relationLabel(item.eleve) || item.mois,
    list: (forceRefresh) => this.service.getMensualites(forceRefresh),
    create: (value) => this.service.createMensualite(value),
    update: (id, value) => this.service.updateMensualite(id, value),
    remove: (id) => this.service.deleteMensualite(id)
  };
}
