import { Eleve } from "./Eleve";
import { Classe } from "./Classe";
import { AnneeScolaire } from "./AnneeScolaire";
export class CertificatScolarite {
  id: string = '';
  numero: string | null = null;
  eleve: Eleve | null = null;
  classe: Classe | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  date_certificat: string = '';
  dateEmission: string = '';
  dateExpiration: string = '';
  created_at: string = '';
}

