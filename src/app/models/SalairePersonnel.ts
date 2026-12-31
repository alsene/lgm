import { Personnel } from "./Personnel";
import { AnneeScolaire } from "./AnneeScolaire";
export class SalairePersonnel {
  id: string = '';
  personnel: Personnel | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  mois: string = '';
  montant: number = 0;
  avance: number = 0;
  datePaiement: string = '';
  created_at: string = '';
}

