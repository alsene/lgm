import { Component, inject } from '@angular/core';
import { Personnel } from '../../models/Personnel';
import { PersonnelService } from '../../services/personnel.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-personnel',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class PersonnelComponent {
  private readonly service = inject(PersonnelService);

  readonly config: ScolariteConfig<Personnel> = {
    section: 'Personnel',
    eyebrow: 'Gestion scolaire',
    title: 'Dossier du personnel',
    subtitle: 'Parcours guidé pour compléter toutes les informations du personnel.',
    listTitle: 'Liste du personnel',
    steps: [
      {
        key: 'identite',
        label: 'Identité',
        hint: 'Renseigner les informations personnelles de base.',
        fields: [
          { key: 'nom', label: 'Nom', required: true },
          { key: 'prenom', label: 'Prénom', required: true },
          { key: 'dateNaissance', label: 'Date de naissance', type: 'date' },
          { key: 'profession', label: 'Profession' }
        ]
      },
      {
        key: 'coordonnees',
        label: 'Coordonnées',
        hint: 'Compléter les coordonnées.',
        fields: [
          { key: 'email', label: 'Email', type: 'email' },
          { key: 'telephone', label: 'Téléphone', type: 'tel' },
          { key: 'portable', label: 'Portable', type: 'tel' },
          { key: 'adresse', label: 'Adresse' }
        ]
      }
    ],
    columns: [
      { label: 'Nom', value: (item) => relationLabel(item) },
      { label: 'Profession', value: (item) => item.profession, badge: () => 'badge-secondary' },
      { label: 'Email', value: (item) => item.email },
      { label: 'Téléphone', value: (item) => item.telephone }
    ],
    itemLabel: (item) => relationLabel(item),
    list: (forceRefresh) => this.service.getPersonnels(forceRefresh),
    create: (value) => this.service.createPersonnel(value),
    update: (id, value) => this.service.updatePersonnel(id, value),
    remove: (id) => this.service.deletePersonnel(id)
  };
}
