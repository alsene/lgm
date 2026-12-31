import { Classe } from "./Classe";
import { Enseignant } from "./Enseignant";
import { Matiere } from "./Matiere";
import { AnneeScolaire } from "./AnneeScolaire";
export class ClasseEnseignantMatiere {
  id: string = '';
  classe: Classe | null = null;
  enseignant: Enseignant | null = null;
  matiere: Matiere | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  created_at: string = '';
}

