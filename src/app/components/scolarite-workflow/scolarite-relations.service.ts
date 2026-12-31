import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AnneeScolaireService } from '../../services/annee-scolaire.service';
import { ClasseService } from '../../services/classe.service';
import { EleveService } from '../../services/eleve.service';
import { EnseignantService } from '../../services/enseignant.service';
import { MatiereService } from '../../services/matiere.service';
import { PersonnelService } from '../../services/personnel.service';
import { SalleService } from '../../services/salle.service';
import { SemestreService } from '../../services/semestre.service';
import { SerieService } from '../../services/serie.service';
import { RelationName } from './scolarite-workflow.model';

/** Fournit les listes de choix des champs liés à une autre entité. */
@Injectable({ providedIn: 'root' })
export class ScolariteRelationsService {
  private readonly eleves = inject(EleveService);
  private readonly classes = inject(ClasseService);
  private readonly enseignants = inject(EnseignantService);
  private readonly matieres = inject(MatiereService);
  private readonly salles = inject(SalleService);
  private readonly semestres = inject(SemestreService);
  private readonly annees = inject(AnneeScolaireService);
  private readonly personnels = inject(PersonnelService);
  private readonly series = inject(SerieService);

  getOptions(name: RelationName): Observable<any[]> {
    switch (name) {
      case 'eleve': return this.eleves.getEleves();
      case 'classe': return this.classes.getClasses();
      case 'enseignant': return this.enseignants.getEnseignants();
      case 'matiere': return this.matieres.getMatieres();
      case 'salle': return this.salles.getSalles();
      case 'semestre': return this.semestres.getSemestres();
      case 'anneeScolaire': return this.annees.getAnneesScolaires();
      case 'personnel': return this.personnels.getPersonnels();
      case 'serie': return this.series.getSeries();
    }
  }
}

