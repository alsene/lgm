import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { appConfig } from '../../app.config';
import { routes } from '../../app.routes';
import { AuthService } from '../../services/auth.service';
import { ScolariteWorkflowComponent } from './scolarite-workflow.component';
import { ScolariteConfig } from './scolarite-workflow.model';

const providers = [
  ...appConfig.providers,
  provideHttpClientTesting(),
  { provide: AuthService, useValue: { account: signal(null) } }
];

describe('ScolariteWorkflowComponent', () => {
  let fixture: ComponentFixture<ScolariteWorkflowComponent>;
  let component: ScolariteWorkflowComponent;
  let config: ScolariteConfig;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [ScolariteWorkflowComponent], providers });
    config = {
      section: 'Test', eyebrow: 'Test', title: 'Test', subtitle: '', listTitle: 'Liste',
      steps: [
        { key: 'a', label: 'A', hint: '', fields: [{ key: 'nom', label: 'Nom', required: true }, { key: 'bloc', label: 'Bloc' }] },
        { key: 'b', label: 'B', hint: '', fields: [
          { key: 'date', label: 'Date', type: 'date' },
          { key: 'montant', label: 'Montant', type: 'number', min: 0 },
          { key: 'classe', label: 'Classe', type: 'relation', relation: 'classe' }
        ] }
      ],
      columns: [{ label: 'Nom', value: (item) => item.nom }],
      itemLabel: (item) => item.nom,
      list: jasmine.createSpy('list').and.returnValue(of([{ id: '1', nom: 'Salle A', bloc: 'B1', date: '2026-01-02T00:00:00' }])),
      create: jasmine.createSpy('create').and.returnValue(of({})),
      update: jasmine.createSpy('update').and.returnValue(of({})),
      remove: jasmine.createSpy('remove').and.returnValue(of(null))
    };
    fixture = TestBed.createComponent(ScolariteWorkflowComponent);
    component = fixture.componentInstance;
    component.config = config;
    fixture.detectChanges();
  });

  it('bloque le parcours tant que les champs obligatoires sont vides', () => {
    component.nextStep();
    expect(component.currentStep).toBe(0);
    expect(component.isStepAccessible(2)).toBeFalse();
  });

  it('crée uniquement depuis le récapitulatif puis recharge la liste', async () => {
    component.payload['nom'] = 'Salle B';
    await component.submit();
    expect(config.create).not.toHaveBeenCalled();

    component.goToStep(2);
    await component.submit();
    expect(config.create).toHaveBeenCalledOnceWith({ nom: 'Salle B' });
    expect(config.list).toHaveBeenCalledWith(true);
    expect(component.currentStep).toBe(0);
  });

  it('refuse un nombre inférieur au minimum', () => {
    component.payload['nom'] = 'Salle B';
    component.payload['montant'] = -1;
    expect(component.areAllStepsValid()).toBeFalse();
  });

  it("n'efface que les valeurs vidées par l'utilisateur", async () => {
    component.edit(component.items[0]);
    expect(component.payload['date']).toBe('2026-01-02');
    component.payload['bloc'] = '';
    await component.submit();
    expect(config.update).toHaveBeenCalledOnceWith('1', { nom: 'Salle A', bloc: null, date: '2026-01-02' });
  });

  it('supprime après confirmation', async () => {
    spyOn(window, 'confirm').and.returnValue(true);
    await component.remove(component.items[0]);
    expect(config.remove).toHaveBeenCalledOnceWith('1');
  });
});

describe('Pages de scolarité', () => {
  const pages = routes.filter((route) => String(route.title).includes('LGM Scolarité'));

  for (const page of pages) {
    it(`affiche /${page.path} avec le design du workflow`, async () => {
      TestBed.configureTestingModule({ providers });
      const type = await (page.loadComponent as () => Promise<any>)();
      const fixture = TestBed.createComponent<any>(type);
      fixture.detectChanges();
      TestBed.inject(HttpTestingController).match(() => true).forEach((request) => request.flush([{ id: '1' }]));
      fixture.detectChanges();
      await fixture.whenStable();

      const element: HTMLElement = fixture.nativeElement;
      const hasSteps = fixture.componentInstance.config.steps.length > 0;
      expect(element.querySelector('app-shell .page-title')?.textContent).toBeTruthy();
      expect(element.querySelector('.dossiers-table tbody tr')).not.toBeNull();
      expect(element.querySelector('.workflow-page') !== null).toBe(hasSteps);
      expect(element.querySelector('.alert-error')).toBeNull();
    });
  }
});

