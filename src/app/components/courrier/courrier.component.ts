import { Component, inject } from '@angular/core';
import { Courrier } from '../../models/Courrier';
import { CourrierService } from '../../services/courrier.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-courrier',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class CourrierComponent {
  private readonly service = inject(CourrierService);

  readonly config: ScolariteConfig<Courrier> = {
    section: 'Courriers',
    eyebrow: 'Gestion scolaire',
    title: 'Courriers',
    subtitle: 'Parcours guidé pour enregistrer un courrier.',
    listTitle: 'Liste des courriers',
    steps: [
      {
        key: 'courrier',
        label: 'Courrier',
        hint: 'Renseigner les informations du courrier.',
        fields: [
          { key: 'numero', label: 'Numéro' },
          { key: 'nature', label: 'Nature' },
          { key: 'objet', label: 'Objet', required: true },
          { key: 'date_enregistrement', label: "Date d'enregistrement", type: 'date' }
        ]
      },
      {
        key: 'correspondants',
        label: 'Correspondants',
        hint: "Renseigner l'expéditeur et le destinataire.",
        fields: [
          { key: 'expediteur', label: 'Expéditeur' },
          { key: 'destinataire', label: 'Destinataire' },
          { key: 'telephone', label: 'Téléphone', type: 'tel' }
        ]
      },
      {
        key: 'suivi',
        label: 'Suivi',
        hint: 'Préciser le traitement du courrier.',
        fields: [
          { key: 'traite', label: 'Traité', type: 'switch' },
          { key: 'observation', label: 'Observation', type: 'textarea' }
        ]
      }
    ],
    columns: [
      { label: 'Objet', value: (item) => item.objet },
      { label: 'Numéro', value: (item) => item.numero },
      { label: 'Expéditeur', value: (item) => item.expediteur },
      { label: 'Destinataire', value: (item) => item.destinataire },
      { label: 'Date', value: (item) => formatDate(item.date_enregistrement) },
      { label: 'Traité', value: (item) => item.traite ? 'Oui' : 'Non', badge: (item) => item.traite ? 'badge-success' : 'badge-muted' }
    ],
    itemLabel: (item) => item.objet,
    list: (forceRefresh) => this.service.getCourriers(forceRefresh),
    create: (value) => this.service.createCourrier(value),
    update: (id, value) => this.service.updateCourrier(id, value),
    remove: (id) => this.service.deleteCourrier(id)
  };
}
