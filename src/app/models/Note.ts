import { Eleve } from "./Eleve";
import { Classe } from "./Classe";
import { AnneeScolaire } from "./AnneeScolaire";
import { Matiere } from "./Matiere";
import { Semestre } from "./Semestre";
export class Note {
  id: string = '';
  eleve: Eleve | null = null;
  classe: Classe | null = null;
  semestre: Semestre | null = null;
  matiere: Matiere | null = null;
  anneeScolaire: AnneeScolaire | null = null;
  valeur: number | null = null;
  date: string = '';
  trimestre: string = '';
  controle1: number | null = null;
  controle2: number | null = null;
  controle3: number | null = null;
  composition: number | null = null;
  created_at: string = '';
}

