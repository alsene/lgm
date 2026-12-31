import { Component, inject } from '@angular/core';
import { Enseignant } from '../../models/Enseignant';
import { EnseignantService } from '../../services/enseignant.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-enseignant',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class EnseignantComponent {
  private readonly service = inject(EnseignantService);

  readonly config: ScolariteConfig<Enseignant> = {
    section: 'Enseignants',
    eyebrow: 'Enseignant',
    title: 'Dossier enseignant',
    subtitle: "Parcours guidé pour compléter toutes les informations de l'enseignant.",
    listTitle: 'Liste des enseignants',
    steps: [
      {
        key: 'identite',
        label: 'Identité',
        hint: 'Renseigner les informations personnelles de base.',
        fields: [
          { key: 'numero', label: 'Numéro' },
          { key: 'nom', label: 'Nom', required: true },
          { key: 'prenom', label: 'Prénom', required: true },
          { key: 'sexe', label: 'Sexe', type: 'select', options: [{ value: 'M', label: 'Masculin' }, { value: 'F', label: 'Féminin' }] },
          { key: 'dateNaissance', label: 'Date de naissance', type: 'date' },
          { key: 'lieuNaissance', label: 'Lieu de naissance' },
          { key: 'actif', label: 'Actif', type: 'switch', defaultValue: true }
        ]
      },
      {
        key: 'coordonnees',
        label: 'Coordonnées',
        hint: "Compléter les coordonnées de l'enseignant.",
        fields: [
          { key: 'email', label: 'Email', type: 'email' },
          { key: 'telephone', label: 'Téléphone', type: 'tel' },
          { key: 'portable', label: 'Portable', type: 'tel' },
          { key: 'adresse', label: 'Adresse' }
        ]
      },
      {
        key: 'profession',
        label: 'Profession',
        hint: 'Renseigner le parcours professionnel.',
        fields: [
          { key: 'specialite', label: 'Spécialité' },
          { key: 'diplome', label: 'Diplôme' },
          { key: 'statut', label: 'Statut' },
          { key: 'cycle', label: 'Cycle' },
          { key: 'dateArrivee', label: "Date d'arrivée", type: 'date' }
        ]
      }
    ],
    columns: [
      { label: 'Nom', value: (item) => relationLabel(item) },
      { label: 'Email', value: (item) => item.email },
      { label: 'Téléphone', value: (item) => item.telephone },
      { label: 'Spécialité', value: (item) => item.specialite },
      { label: 'Statut', value: (item) => item.actif ? 'Actif' : 'Inactif', badge: (item) => item.actif ? 'badge-success' : 'badge-muted' }
    ],
    itemLabel: (item) => relationLabel(item),
    list: (forceRefresh) => this.service.getEnseignants(forceRefresh),
    create: (value) => this.service.createEnseignant(value),
    update: (id, value) => this.service.updateEnseignant(id, value),
    remove: (id) => this.service.deleteEnseignant(id)
  };
}
