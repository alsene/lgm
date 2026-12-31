import { Eleve } from "./Eleve";
import { Classe } from "./Classe";
import { AnneeScolaire } from "./AnneeScolaire";
export class Inscription {
  id: string = '';
  eleve: Eleve | null = null;
  classe: Classe | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  numero: string | null = null;
  numInscription: string = '';
  dateInscription: string = '';
  montant: number = 0;
  avance: number = 0;
  datePaiement: string = '';
  status: string = '';
  created_at: string = '';
}

