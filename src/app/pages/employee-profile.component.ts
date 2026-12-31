import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import { AuthService } from '../services/auth.service';
import { AppShellComponent } from '../components/app-shell.component';
import { EmployeeService } from '../services/employee.service';
import { ToastService } from '../services/toast.service';
import { Employe as EmployeModel } from '../model/Employe';

@Component({
  standalone: true,
  selector: 'app-employee-profile',
  imports: [AppShellComponent, FormsModule, RouterLink, LucideDynamicIcon, CommonModule],
  templateUrl: './employee-profile.component.html'
})
export class EmployeeProfileComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly employeeService = inject(EmployeeService);
  private readonly toast = inject(ToastService);

  employeId: string | null = null;
  employe: EmployeModel | undefined;
  employes: EmployeModel[] = [];

  dialogOpen = false;
  editModel = {
    name: '',
    role: '',
    email: '',
    phone: '',
    location: '',
    department: '',
    status: 'Actif'
  };

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) {
      void this.router.navigate(['/login']);
      return;
    }

    // Récupère l'ID depuis la route
    this.activatedRoute.paramMap.subscribe((params) => {
      this.employeId = params.get('employeeId');
      console.log('Route param employeeId:', this.employeId);
    });

    this.chargerEmployes();
  }

  chargerEmployes(): void {
    this.employeeService.getEmployes().subscribe({
      next: (data) => {
        this.employes = (data || []).map((item) => this.normalizeFromApi(item));
        // Cherche l'employé avec l'ID actuel
        if (this.employeId) {
          this.employe = this.getEmployeById(this.employeId);
          console.log('Loaded employees, found:', this.employe, 'for ID:', this.employeId);
        }
      },
      error: (erreur) => {
        console.error('Erreur lors du chargement des employes :', erreur);
      }
    });
  }

  private normalizeFromApi(item: any): EmployeModel {
    return {
      id: item?.id ?? 0,
      numero: item?.numero ?? '',
      nom: item?.nom ?? '',
      prenom: item?.prenom ?? '',
      email: item?.email ?? '',
      dateNaissance: item?.dateNaissance ?? '',
      telephone: item?.telephone ?? '',
      soldeConges: item?.soldeConges ?? '',
      numeroRue: item?.numeroRue ?? '',
      rue: item?.rue ?? '',
      ville: item?.ville ?? '',
      province: item?.province ?? '',
      pays: item?.pays ?? '',
      codePostale: item?.codePostale ?? '',
      residant: item?.residant ?? false,
      etudiant: item?.etudiant ?? false,
      visiteur: item?.visiteur ?? false,
      travailleur: item?.travailleur ?? false,
      citoyen: item?.citoyen ?? false,
      passport: item?.passport ?? '',
      carteResident: item?.carteResident ?? '',
      permisTravaille: item?.permisTravaille ?? '',
      piece: item?.piece ?? '',
      cvData: item?.cvData ?? null,
      diplome: item?.diplome ? { ...item.diplome } : null,
      etude: item?.etude ? { ...item.etude } : null,
      dateEmbauche: item?.dateEmbauche ?? '',
      manager: item?.manager ?? false,
      status: item?.status ?? '',
      typeContrat: item?.typeContrat ?? '',
      role: item?.role ? { ...item.role } : null,
      departement: item?.departement ? { ...item.departement } : null,
      employeur: item?.employeur ? { ...item.employeur } : null
    };
  }

  readonly events = [
    {
      title: 'Fiche employé mise à jour',
      text: 'Les coordonnées professionnelles ont été vérifiées.',
      date: '18 nov. 2026'
    },
    {
      title: 'Entretien annuel complété',
      text: 'Entretien annuel réalisé avec le responsable.',
      date: '4 nov. 2026'
    },
    {
      title: 'Document ajouté',
      text: 'Une nouvelle version du contrat est disponible.',
      date: '12 oct. 2026'
    },
  ];
  readonly documents = ['Contrat de travail', 'Dernier entretien annuel', 'Attestation employeur'];

  getInitialEmployes(prenom: string, nom: string): string {
    const name = (prenom + ' ' + nom).trim();
    return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  }

  getAdresse(numeroRue: string, rue: string, ville: string): string {
    return (numeroRue + ' ' + rue+ ', ' + ville).trim();
  }

  toNumber(value: any): number {
    return Number(value) || 0;
  }

  get departements(): string[] {
    return Array.from(new Set(this.employes.map((employe) => employe.departement?.libelle ?? '-'))).sort();
  }

  getEmployeById(id: any): EmployeModel | undefined {
    if (!id || this.employes.length === 0) return undefined;

    console.log('Searching for ID:', id, 'Type:', typeof id);
    console.log('Available IDs:', this.employes.map(e => ({ id: e.id, type: typeof e.id })));

    const result = this.employes.find((emp) => String(emp.id) === String(id));
    console.log('Search result:', result);
    return result;
  }

  openEdit(): void {
    console.log('Opening edit dialog for employe:', this.employe);
    if (!this.employe) return;
    this.editModel = {
      name: this.employe.prenom + ' ' + this.employe.nom,
      role: this.employe.role?.libelle ?? '',
      email: this.employe.email,
      phone: this.employe.telephone,
      location: this.employe.numeroRue + ' ' + this.employe.rue+ ' ' + this.employe.ville,
      department: this.employe.departement?.libelle ?? '',
      status: this.employe.status
    };
    this.dialogOpen = true;
  }

  save(): void {
    this.dialogOpen = false;
    this.toast.success('Profil mis à jour');
  }
}
