import { Classe } from "./Classe";
import { Matiere } from "./Matiere";
export class ClasseMatiere {
  id: string = '';
  classe: Classe | null = null;
  matiere: Matiere | null = null;
  coef: number = 0;
  created_at: string = '';
}

