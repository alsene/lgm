import { Employe } from "./Employe";

export enum LeaveStatus {
  EN_ATTENTE = 'En attente',
  APPROUVE = 'Approuvé',
  REFUSE = 'Refusé'
}
export enum LeaveType {
  CONGE_PAYES = 'Congés payés',
  CONGE_SANS_SOLDE = 'Congé sans solde',
  CONGE_ABSENCE = 'Absence'
}

export class DemandeConge {
  id: number = 0;
  employe: Employe | null = null;
  dateDebut: string = '';
  dateFin: string = '';
  motif: string = '';
  nombreJours: string = '';
  dateDemande: string = '';
  typeConge: LeaveType = LeaveType.CONGE_PAYES;
  status: LeaveStatus = LeaveStatus.EN_ATTENTE;
}
