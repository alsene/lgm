import { Component, HostListener, OnDestroy, inject, input } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';
import { getInitials } from '../models/employee';
import { Subscription } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, LucideDynamicIcon],
  templateUrl: './app-shell.component.html',
})
export class AppShellComponent implements OnDestroy {
  readonly section = input.required<string>();
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly routerEventsSubscription: Subscription;
  isMobileMenuOpen = false;
   readonly navigation = [
     {
       title: 'ACCUEIL',
       items: [
         { icon: 'layout-dashboard', label: 'Tableau de bord', to: '/', exact: true },
       ],
     },
     {
       title: 'ÉLÈVE',
       items: [
         { icon: 'users', label: 'Élèves', to: '/eleves', exact: false },
         { icon: 'arrow-right-left', label: 'Affectation / Passage', to: '/affectations', exact: false },
         { icon: 'clipboard-check', label: 'Inscriptions', to: '/inscriptions', exact: false },
         { icon: 'banknote', label: 'Mensualités', to: '/mensualites', exact: false },
         { icon: 'book-open', label: 'Notes', to: '/notes', exact: false },
         { icon: 'file-text', label: 'Bulletins', to: '/bulletins', exact: false },
         { icon: 'bar-chart-3', label: 'Statistiques de notes', to: '/statistiques-notes', exact: false },
       ],
     },
     {
       title: 'VIE SCOLAIRE',
       items: [
         { icon: 'clock', label: 'Absences', to: '/absences', exact: false },
         { icon: 'alert-circle', label: 'Retards', to: '/retards', exact: false },
         { icon: 'check-circle-2', label: 'Admis aux examens', to: '/admis', exact: false },
         { icon: 'award', label: 'Certificats de scolarité', to: '/certificats-scolarite', exact: false },
       ],
     },
     {
       title: 'ENSEIGNANT',
       items: [
         { icon: 'users', label: 'Enseignants', to: '/enseignants', exact: false },
         { icon: 'book', label: 'Matières', to: '/matieres', exact: false },
         { icon: 'door-open', label: 'Salles', to: '/salles', exact: false },
         { icon: 'calendar', label: 'Emplois du temps', to: '/emplois', exact: false },
       ],
     },
     {
       title: 'GESTION SCOLAIRE',
       items: [
         { icon: 'calendar-days', label: 'Années scolaires', to: '/annees-scolaires', exact: false },
         { icon: 'calendar-clock', label: 'Semestres', to: '/semestres', exact: false },
         { icon: 'layers', label: 'Séries', to: '/series', exact: false },
         { icon: 'school', label: 'Classes', to: '/classes', exact: false },
         { icon: 'book', label: 'Matières par classe', to: '/classes-matieres', exact: false },
         { icon: 'users-round', label: 'Enseignants par classe', to: '/classes-enseignants-matieres', exact: false },
         { icon: 'chart-column', label: 'Effectifs par classe', to: '/effectifs-classes', exact: false },
         { icon: 'building-2', label: 'Écoles', to: '/ecoles', exact: false },
         { icon: 'id-card', label: 'Personnel', to: '/personnels', exact: false },
         { icon: 'wallet', label: 'Salaires des enseignants', to: '/salaires-enseignants', exact: false },
         { icon: 'banknote', label: 'Salaires du personnel', to: '/salaires-personnels', exact: false },
         { icon: 'mail', label: 'Courriers', to: '/courriers', exact: false },
       ],
     },
     {
       title: 'Administration',
       items: [
         { icon: 'settings', label: 'Paramètres', to: '/parametres', exact: false },
         { icon: 'sliders-horizontal', label: 'Configuration', to: '/configuration', exact: false },
         { icon: 'briefcase-business', label: 'Employeurs', to: '/employeurs', exact: false },
         { icon: 'calendar-check', label: 'Demandes de congé', to: '/demandes-conge', exact: false },
         { icon: 'id-card', label: 'Profils', to: '/profils', exact: false },
         { icon: 'users-round', label: 'Utilisateurs', to: '/utilisateurs', exact: false },
       ],
     },
   ];

  constructor() {
    this.routerEventsSubscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.closeMobileMenu();
      }
    });
  }

  ngOnDestroy(): void {
    this.routerEventsSubscription.unsubscribe();
  }

  @HostListener('document:keydown.escape')
  onEscapePressed(): void {
    this.closeMobileMenu();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  initials(): string { return getInitials(this.auth.account()?.name ?? '…'); }

  async signOut(): Promise<void> {
    this.closeMobileMenu();
    try {
      await this.auth.signOut();
      await this.router.navigate(['/auth'], { replaceUrl: true });
      this.auth.reloadApplication();
    } catch {
      this.toast.error('La déconnexion a échoué. Réessayez.');
    }
  }

  notifications(): void { this.toast.info('Vous avez 3 notifications non lues.'); }
  settings(): void { this.toast.info('Les paramètres seront disponibles prochainement.'); }
}
