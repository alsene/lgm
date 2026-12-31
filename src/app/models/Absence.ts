import { Eleve } from "./Eleve";
import { Enseignant } from "./Enseignant";
import { Semestre } from "./Semestre";
import { AnneeScolaire } from "./AnneeScolaire";

export class Absence {
  id: string = '';
  eleve: Eleve | null = null;
  enseignant: Enseignant | null = null;
  semestre: Semestre | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  periode: string = '';
  autorisee: boolean = false;
  heure: string | null = null;
  date_debut: string = '';
  date_fin: string = '';
  motif: string | null = null;
  decision: string | null = null;
  created_at: string = '';
}

