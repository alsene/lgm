import { Component, inject } from '@angular/core';
import { Inscription } from '../../models/Inscription';
import { InscriptionService } from '../../services/inscription.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, formatMontant, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class InscriptionComponent {
  private readonly service = inject(InscriptionService);

  readonly config: ScolariteConfig<Inscription> = {
    section: 'Inscriptions',
    eyebrow: 'Élève',
    title: "Dossier d'inscription",
    subtitle: 'Parcours guidé pour inscrire un élève.',
    listTitle: 'Liste des inscriptions',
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
        key: 'inscription',
        label: 'Inscription',
        hint: "Renseigner les informations de l'inscription.",
        fields: [
          { key: 'numInscription', label: "Numéro d'inscription" },
          { key: 'dateInscription', label: "Date d'inscription", type: 'date' },
          { key: 'status', label: 'Statut' }
        ]
      },
      {
        key: 'paiement',
        label: 'Paiement',
        hint: "Renseigner le règlement de l'inscription.",
        fields: [
          { key: 'montant', label: 'Montant (CFA)', type: 'number', min: 0 },
          { key: 'avance', label: 'Avance (CFA)', type: 'number', min: 0 },
          { key: 'datePaiement', label: 'Date de paiement', type: 'date' }
        ]
      }
    ],
    columns: [
      { label: 'Élève', value: (item) => relationLabel(item.eleve) },
      { label: 'Classe', value: (item) => relationLabel(item.classe) },
      { label: 'Numéro', value: (item) => item.numInscription },
      { label: 'Date', value: (item) => formatDate(item.dateInscription) },
      { label: 'Montant', value: (item) => formatMontant(item.montant) },
      { label: 'Statut', value: (item) => item.status, badge: () => 'badge-secondary' }
    ],
    itemLabel: (item) => relationLabel(item.eleve) || item.numInscription,
    list: (forceRefresh) => this.service.getInscriptions(forceRefresh),
    create: (value) => this.service.createInscription(value),
    update: (id, value) => this.service.updateInscription(id, value),
    remove: (id) => this.service.deleteInscription(id)
  };
}
