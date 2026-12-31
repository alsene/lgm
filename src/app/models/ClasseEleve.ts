import { Eleve } from "./Eleve";
import { Classe } from "./Classe";
import { AnneeScolaire } from "./AnneeScolaire";
export class ClasseEleve {
  id: string = '';
  eleve: Eleve | null = null;
  classe: Classe | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  etat: string = '';
  dateDebut: string = '';
  dateFin: string = '';
  created_at: string = '';
}

