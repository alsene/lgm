import { Component, inject } from '@angular/core';
import { Eleve } from '../../models/Eleve';
import { EleveService } from '../../services/eleve.service';
import { ScolariteWorkflowComponent } from '../scolarite-workflow/scolarite-workflow.component';
import { ScolariteConfig, relationLabel } from '../scolarite-workflow/scolarite-workflow.model';

@Component({
  selector: 'app-eleve-gestion',
  standalone: true,
  imports: [ScolariteWorkflowComponent],
  template: '<app-scolarite-workflow [config]="config" />'
})
export class EleveComponentGestion {
  private readonly service = inject(EleveService);

  readonly config: ScolariteConfig<Eleve> = {
    section: 'Élèves',
    eyebrow: 'Élève',
    title: 'Dossier élève',
    subtitle: "Parcours guidé pour compléter toutes les informations de l'élève.",
    listTitle: 'Liste des élèves',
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
          { key: 'nationalite', label: 'Nationalité' },
          { key: 'actif', label: 'Actif', type: 'switch', defaultValue: true }
        ]
      },
      {
        key: 'coordonnees',
        label: 'Coordonnées',
        hint: "Compléter les coordonnées de l'élève.",
        fields: [
          { key: 'email', label: 'Email', type: 'email' },
          { key: 'telephone', label: 'Téléphone', type: 'tel' },
          { key: 'portable', label: 'Portable', type: 'tel' },
          { key: 'adresse', label: 'Adresse' },
          { key: 'ecoleSortante', label: 'École sortante' }
        ]
      },
      {
        key: 'tuteur',
        label: 'Tuteur',
        hint: 'Renseigner le responsable à contacter.',
        fields: [
          { key: 'nomTuteur', label: 'Nom du tuteur' },
          { key: 'prenomTuteur', label: 'Prénom du tuteur' },
          { key: 'parenteTuteur', label: 'Parenté' },
          { key: 'portableTuteur', label: 'Portable du tuteur', type: 'tel' }
        ]
      }
    ],
    columns: [
      { label: 'Nom', value: (item) => relationLabel(item) },
      { label: 'Numéro', value: (item) => item.numero },
      { label: 'Email', value: (item) => item.email },
      { label: 'Portable', value: (item) => item.portable },
      { label: 'Statut', value: (item) => item.actif ? 'Actif' : 'Inactif', badge: (item) => item.actif ? 'badge-success' : 'badge-muted' }
    ],
    itemLabel: (item) => relationLabel(item),
    list: (forceRefresh) => this.service.getEleves(forceRefresh),
    create: (value) => this.service.createEleve(value),
    update: (id, value) => this.service.updateEleve(id, value),
    remove: (id) => this.service.deleteEleve(id)
  };
}
