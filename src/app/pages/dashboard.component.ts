import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import { AppShellComponent } from '../components/app-shell.component';
import { EmployeeService } from '../services/employee.service';
import { AuthService } from '../services/auth.service';
import { Employe as EmployeModel } from '../model/Employe';


@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [AppShellComponent, FormsModule, RouterLink, LucideDynamicIcon],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  query = '';
  employes: EmployeModel[] = [];
  currentPage = 1;

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) {
      void this.router.navigate(['/login']);
      return;
    }
    this.chargerEmployes();
  }

  chargerEmployes(): void {
    this.employeeService.getEmployes().subscribe({
      next: (data) => {
        this.employes = (data || []).map((item) => this.normalizeFromApi(item));
        this.currentPage = 1;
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
  getInitialEmployes(prenom: string, nom: string): string {
    const name = (prenom + ' ' + nom).trim();
    return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  }
  getAdresse(numeroRue: string, rue: string, ville: string): string {
    return (numeroRue + ' ' + rue+ ', ' + ville).trim();
  }
  get firstName(): string {
    return this.auth.account()?.name.split(' ')[0] || '…';
  }

  get visibleEmployes() {
    const query = this.query.toLowerCase();
    return this.employes.filter((employe) =>
      `${employe.prenom} ${employe.nom} ${employe.role?.libelle ?? ''} ${employe.departement?.libelle ?? ''}`.toLowerCase().includes(query)
    );
  }

  get departements() {
    const counts = this.employes.reduce<Record<string, number>>((result, employe) => {
      result[employe.departement?.libelle ?? ''] = (result[employe.departement?.libelle ?? ''] ?? 0) + 1;
      return result;
    }, {});
    return Object.entries(counts).map(([libelle, count]) => ({ libelle, count })).sort((a, b) => b.count - a.count);
  }

  get maxDepartementCount(): number {
    return Math.max(...this.departements.map((departement) => departement.count), 1);
  }

  get stats() {
    const total = this.employes.length;
    const leave = this.employes.filter((employe) => employe.status === 'En congé').length;
    const active = total - leave;
    return [
      { icon: 'users', label: 'Employés actifs', value: String(active), delta: `${total} collaborateurs au total` },
      { icon: 'user-plus', label: 'Nouvelles recrues', value: '2', delta: 'Depuis septembre 2026' },
      { icon: 'calendar-days', label: 'En congé aujourd\'hui', value: String(leave), delta: `${Math.round((leave / total) * 100)} % de l'effectif` },
      { icon: 'clock', label: 'Taux de présence', value: `${Math.round((active / total) * 100)} %`, delta: 'Sur l\'effectif affiché' },
    ];
  }
}
