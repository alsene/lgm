import { Eleve } from "./Eleve";
import { Enseignant } from "./Enseignant";
import { Semestre } from "./Semestre";
import { AnneeScolaire } from "./AnneeScolaire";
export class Retard {
  id: string = '';
  eleve: Eleve | null = null;
  enseignant: Enseignant | null = null;
  semestre: Semestre | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  periode: string = '';
  autorise: boolean = false;
  heure: string | null = null;
  date: string = '';
  dateRetard: string = '';
  duree: string = '';
  motif: string | null = null;
  decision: string | null = null;
  created_at: string = '';
}

