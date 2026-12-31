import { Eleve } from "./Eleve";
import { Classe } from "./Classe";
import { AnneeScolaire } from "./AnneeScolaire";
export class Admis {
  id: string = '';
  eleve: Eleve | null = null;
  classe: Classe | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  diplome: string = '';
  cycle: string | null = null;
  created_at: string = '';
}

