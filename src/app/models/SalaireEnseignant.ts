import { Enseignant } from "./Enseignant";
import { AnneeScolaire } from "./AnneeScolaire";
export class SalaireEnseignant {
  id: string = '';
  enseignant: Enseignant | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  mois: string = '';
  montant: number = 0;
  avance: number = 0;
  datePaiement: string = '';
  created_at: string = '';
}

