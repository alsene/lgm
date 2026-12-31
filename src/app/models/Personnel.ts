export interface Personnel {
  id: string;
  nom: string;
  prenom: string;
  profession: string | null;
  portable: string | null;
  telephone: string | null;
  email: string | null;
  adresse: string | null;
  dateNaissance: string | null;
  created_at: string;
}

