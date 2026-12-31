
import { Classe } from "./Classe";
import { Enseignant } from "./Enseignant";
import { Matiere } from "./Matiere";
import { Salle } from "./Salle";
import { AnneeScolaire } from "./AnneeScolaire";
export class Emploi {
  id: string = '';
  classe: Classe | null = null;
  enseignant: Enseignant | null = null;
  matiere: Matiere | null = null;
  salle: Salle | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  titre: string = '';
  jour: string = '';
  heureDebut: string = '';
  heureFin: string = '';
  dateDebut: string = '';
  dateFin: string = '';
  created_at: string = '';
}

