import { Eleve } from "./Eleve";
import { Classe } from "./Classe";
import { AnneeScolaire } from "./AnneeScolaire";
export class Mensualite {
  id: string = '';
  eleve: Eleve | null = null;
  classe: Classe | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  numero: string | null = null;
  mois: string = '';
  montant: number = 0;
  avance: number = 0;
  datePaiement: string = '';
  created_at: string = '';
}

