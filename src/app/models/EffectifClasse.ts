import { Classe } from "./Classe";
import { AnneeScolaire } from "./AnneeScolaire";

export class EffectifClasse {
  classe: Classe | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  effectif: number = 0;
}

