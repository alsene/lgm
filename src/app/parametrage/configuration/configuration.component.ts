import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AppShellComponent } from '../../components/app-shell.component';
import { Etude } from '../../etude/etude';
import { Diplome } from '../../diplome/diplome';
import { RoleComponent } from '../../role/role';
import { DepartementComponent } from '../../departement/departement';

@Component({
  selector: 'app-configuration',
  standalone: true,
  imports: [
    CommonModule,
    AppShellComponent,
    Etude,
    Diplome,
    RoleComponent,
    DepartementComponent
  ],
  templateUrl: './configuration.component.html',
  styleUrl: './configuration.component.css'
})
export class ConfigurationComponent {
  activeSection = 'lot';
  auth = inject(AuthService);
  router = inject<any>(Router);

  constructor() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
    }
  }

  showSection(section: string): void {
    if (section === this.activeSection) {
      // Force la recreation du composant pour rejouer ngOnInit et recharger les donnees.
      this.activeSection = '';
      setTimeout(() => {
        this.activeSection = section;
      });
      return;
    }

    this.activeSection = section;
  }
}
