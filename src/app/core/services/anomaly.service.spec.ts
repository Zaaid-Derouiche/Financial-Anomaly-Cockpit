import { HttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { Anomaly, AnomalyDataset } from '../models/anomaly.model';
import { AnomalyService } from './anomaly.service';

const make = (over: Partial<Anomaly>): Anomaly => ({
  anomaly_id: 'AN-X',
  invoice_ref: 'FAC-X',
  invoice_date: '2026-11-01',
  legal_entity: 'Entité test',
  supplier: 'Fournisseur',
  category: 'TVA',
  severity: 'Faible',
  status: 'Ouverte',
  amount_ht: 0,
  currency: 'EUR',
  description: 'test',
  rule_code: 'TEST',
  ...over,
});

const DATASET: AnomalyDataset = {
  notice: 'test',
  anomalies: [
    make({
      anomaly_id: 'A1',
      invoice_ref: 'FAC-001',
      supplier: 'Atlas Fournitures',
      severity: 'Critique',
      category: 'TVA',
      status: 'Ouverte',
      amount_ht: 100,
      currency: 'EUR',
    }),
    make({
      anomaly_id: 'A2',
      invoice_ref: 'FAC-002',
      supplier: 'Société Générale Maroc',
      severity: 'Élevée',
      category: 'Doublon',
      status: 'En cours',
      amount_ht: 1000,
      currency: 'MAD',
    }),
    make({
      anomaly_id: 'A3',
      invoice_ref: 'FAC-003',
      supplier: 'Électro Média',
      severity: 'Critique',
      category: 'Montant',
      status: 'Ouverte',
      amount_ht: 50,
      currency: 'EUR',
    }),
    make({
      anomaly_id: 'A4',
      invoice_ref: 'FAC-004',
      supplier: 'Atlas Maroc',
      severity: 'Faible',
      category: 'TVA',
      status: 'Résolue',
      amount_ht: 500,
      currency: 'MAD',
    }),
  ],
};

describe('AnomalyService', () => {
  let service: AnomalyService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // Faux HttpClient : renvoie directement le jeu de données de test.
      providers: [{ provide: HttpClient, useValue: { get: () => of(DATASET) } }],
    });
    service = TestBed.inject(AnomalyService);
  });

  const ids = () => service.filteredAnomalies().map((a) => a.anomaly_id);

  it('charge le jeu de données', () => {
    expect(service.anomalies().length).toBe(4);
    expect(service.loading()).toBe(false);
    expect(service.error()).toBeNull();
  });

  it('calcule les KPI avec les devises séparées', () => {
    const k = service.kpis();
    expect(k.total).toBe(4);
    expect(k.critical).toBe(2);
    expect(k.amounts).toEqual([
      { currency: 'EUR', amount: 150 },
      { currency: 'MAD', amount: 1500 },
    ]);
  });

  it('combine gravité, catégorie et statut', () => {
    service.patchFilters({ severity: 'Critique' });
    expect(ids()).toEqual(['A1', 'A3']);

    service.patchFilters({ status: 'Ouverte' });
    expect(ids()).toEqual(['A1', 'A3']);

    service.patchFilters({ category: 'TVA' });
    expect(ids()).toEqual(['A1']);
  });

  it('recherche par référence ou fournisseur, sans accents ni casse', () => {
    service.patchFilters({ search: 'fac-002' });
    expect(ids()).toEqual(['A2']);

    service.patchFilters({ search: 'electro' });
    expect(ids()).toEqual(['A3']);

    service.patchFilters({ search: 'ATLAS' });
    expect(ids()).toEqual(['A1', 'A4']);
  });

  it('réinitialise les filtres', () => {
    service.patchFilters({ severity: 'Faible', search: 'atlas' });
    service.resetFilters();
    expect(service.filteredAnomalies().length).toBe(4);
  });

  it('modifie le statut localement', () => {
    service.updateStatus('A1', 'Résolue');
    expect(service.anomalies().find((a) => a.anomaly_id === 'A1')?.status).toBe('Résolue');
  });

  it("garde l'anomalie sélectionnée quand un filtre la masque après changement de statut", () => {
    service.patchFilters({ status: 'Ouverte' });
    service.select('A1');
    service.updateStatus('A1', 'Résolue');

    expect(ids()).not.toContain('A1');
    expect(service.selectedAnomaly()?.status).toBe('Résolue');
  });
});

describe('AnomalyService (erreur de chargement)', () => {
  it('expose un message d’erreur si le JSON ne se charge pas', () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: HttpClient,
          useValue: { get: () => throwError(() => new Error('404')) },
        },
      ],
    });
    const service = TestBed.inject(AnomalyService);

    expect(service.error()).toBeTruthy();
    expect(service.loading()).toBe(false);
    expect(service.anomalies()).toEqual([]);
  });
});
