import { Component, inject } from '@angular/core';
import { CertificatScolarite } from '../../models/CertificatScolarite';
import { CertificatScolariteService } from '../../services/certificat-scolarite.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, formatDate, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-certificat-scolarite',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class CertificatScolariteComponent {
  private readonly service = inject(CertificatScolariteService);

  readonly config: ScolariteConfig<CertificatScolarite> = {
    section: 'Certificats de scolarité',
    eyebrow: 'Vie scolaire',
    title: 'Certificats de scolarité',
    subtitle: 'Parcours guidé pour établir un certificat.',
    listTitle: 'Liste des certificats',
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
        key: 'certificat',
        label: 'Certificat',
        hint: 'Renseigner le numéro et la validité du certificat.',
        fields: [
          { key: 'numero', label: 'Numéro', required: true },
          { key: 'dateEmission', label: "Date d'émission", type: 'date' },
          { key: 'dateExpiration', label: "Date d'expiration", type: 'date' }
        ]
      }
    ],
    columns: [
      { label: 'Élève', value: (item) => relationLabel(item.eleve) },
      { label: 'Numéro', value: (item) => item.numero },
      { label: 'Classe', value: (item) => relationLabel(item.classe) },
      { label: "Date d'émission", value: (item) => formatDate(item.dateEmission) },
      { label: "Date d'expiration", value: (item) => formatDate(item.dateExpiration) }
    ],
    itemLabel: (item) => relationLabel(item.eleve) || item.numero || '',
    list: (forceRefresh) => this.service.getCertificatsScolarite(forceRefresh),
    create: (value) => this.service.createCertificatScolarite(value),
    update: (id, value) => this.service.updateCertificatScolarite(id, value),
    remove: (id) => this.service.deleteCertificatScolarite(id)
  };
}
