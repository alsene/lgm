import { Component, inject } from '@angular/core';
import { Ecole } from '../../models/Ecole';
import { EcoleService } from '../../services/ecole.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-ecole',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class EcoleComponent {
  private readonly service = inject(EcoleService);

  readonly config: ScolariteConfig<Ecole> = {
    section: 'Écoles',
    eyebrow: 'Gestion scolaire',
    title: 'Écoles',
    subtitle: "Parcours guidé pour compléter les informations de l'école.",
    listTitle: 'Liste des écoles',
    steps: [
      {
        key: 'identification',
        label: 'Identification',
        hint: "Renseigner l'établissement et son rattachement.",
        fields: [
          { key: 'libelle', label: 'Libellé', required: true },
          { key: 'localite', label: 'Localité' },
          { key: 'ia', label: 'IA' },
          { key: 'ide', label: 'IDE' },
          { key: 'en_cours', label: 'En cours', type: 'switch', defaultValue: true }
        ]
      },
      {
        key: 'coordonnees',
        label: 'Coordonnées',
        hint: "Compléter les coordonnées de l'école.",
        fields: [
          { key: 'telephone', label: 'Téléphone', type: 'tel' },
          { key: 'adresse', label: 'Adresse', type: 'textarea' }
        ]
      }
    ],
    columns: [
      { label: 'Libellé', value: (item) => item.libelle },
      { label: 'Localité', value: (item) => item.localite },
      { label: 'Adresse', value: (item) => item.adresse },
      { label: 'Téléphone', value: (item) => item.telephone },
      { label: 'En cours', value: (item) => item.en_cours ? 'Oui' : 'Non', badge: (item) => item.en_cours ? 'badge-success' : 'badge-muted' }
    ],
    itemLabel: (item) => item.libelle,
    list: (forceRefresh) => this.service.getEcoles(forceRefresh),
    create: (value) => this.service.createEcole(value),
    update: (id, value) => this.service.updateEcole(id, value),
    remove: (id) => this.service.deleteEcole(id)
  };
}
