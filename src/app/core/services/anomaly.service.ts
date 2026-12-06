import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import {
  Anomaly,
  AnomalyDataset,
  AnomalyFilterCriteria,
  AnomalyStatus,
  CurrencyAmount,
} from '../models/anomaly.model';

const DATA_URL = 'data/02_Dataset_Anomalies.json';

const EMPTY_FILTERS: AnomalyFilterCriteria = {
  search: '',
  severity: null,
  category: null,
  status: null,
};

/** Minuscules + sans accents, pour une recherche tolérante ("Élevée" = "elevee"). */
const normalize = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

@Injectable({ providedIn: 'root' })
export class AnomalyService {
  private readonly http = inject(HttpClient);

  // ---- État ----
  private readonly _anomalies = signal<Anomaly[]>([]);
  private readonly _filters = signal<AnomalyFilterCriteria>({ ...EMPTY_FILTERS });
  private readonly _selectedId = signal<string | null>(null);
  private readonly _loading = signal(true);
  private readonly _error = signal<string | null>(null);

  // ---- Lecture seule pour les composants ----
  readonly anomalies = this._anomalies.asReadonly();
  readonly filters = this._filters.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  /** Liste après application combinée des filtres (ET logique) et de la recherche. */
  readonly filteredAnomalies = computed(() => {
    const { search, severity, category, status } = this._filters();
    const term = normalize(search);

    return this._anomalies().filter(
      (a) =>
        (!severity || a.severity === severity) &&
        (!category || a.category === category) &&
        (!status || a.status === status) &&
        (!term || normalize(a.invoice_ref).includes(term) || normalize(a.supplier).includes(term)),
    );
  });

  /** Dérivé de l'id : reflète automatiquement un changement de statut. */
  readonly selectedAnomaly = computed(
    () => this._anomalies().find((a) => a.anomaly_id === this._selectedId()) ?? null,
  );

  /** Indicateurs calculés sur l'ensemble des anomalies. */
  readonly kpis = computed(() => {
    const all = this._anomalies();

    // Montants HT regroupés par devise : EUR et MAD ne sont jamais additionnés.
    const byCurrency = new Map<string, number>();
    for (const a of all) {
      byCurrency.set(a.currency, (byCurrency.get(a.currency) ?? 0) + a.amount_ht);
    }
    const amounts = [...byCurrency.entries()]
      .map(([currency, amount]) => ({ currency, amount }) as CurrencyAmount)
      .sort((x, y) => x.currency.localeCompare(y.currency));

    const total = all.length;
    const critical = all.filter((a) => a.severity === 'Critique').length;

    return {
      total,
      critical,
      criticalShare: total ? Math.round((critical / total) * 100) : 0,
      amounts,
    };
  });

  constructor() {
    this.load();
  }

  // ---- Actions ----
  private load(): void {
    this.http.get<AnomalyDataset>(DATA_URL).subscribe({
      next: (dataset) => {
        this._anomalies.set(dataset.anomalies);
        this._loading.set(false);
      },
      error: () => {
        this._error.set('Impossible de charger le jeu de données.');
        this._loading.set(false);
      },
    });
  }

  patchFilters(patch: Partial<AnomalyFilterCriteria>): void {
    this._filters.update((current) => ({ ...current, ...patch }));
  }

  resetFilters(): void {
    this._filters.set({ ...EMPTY_FILTERS });
  }

  select(id: string | null): void {
    this._selectedId.set(id);
  }

  /** Modification locale uniquement (aucun backend). */
  updateStatus(id: string, status: AnomalyStatus): void {
    this._anomalies.update((list) => list.map((a) => (a.anomaly_id === id ? { ...a, status } : a)));
  }
}
