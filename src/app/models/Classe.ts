import { Serie } from "./Serie";
export class Classe {
  id: string = '';
  nom: string = '';
  cycle: string | null = null;
  niveau: string | null = null;
  serie: Serie | null = null;
  note_sur: number = 0;
  numero_ordre: number = 0;
  created_at: string = '';
}

