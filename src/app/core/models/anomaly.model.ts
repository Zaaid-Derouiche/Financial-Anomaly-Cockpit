export type AnomalySeverity = 'Critique' | 'Élevée' | 'Moyenne' | 'Faible';

export type AnomalyStatus = 'Ouverte' | 'En cours' | 'Résolue';

export type AnomalyCurrency = 'EUR' | 'MAD';

export type AnomalyCategory =
  'TVA' | 'Référentiel' | 'Complétude' | 'Doublon' | 'Montant' | 'Devise';

export interface Anomaly {
  anomaly_id: string;
  invoice_ref: string;
  invoice_date: string;
  legal_entity: string;
  supplier: string;
  category: AnomalyCategory;
  severity: AnomalySeverity;
  status: AnomalyStatus;
  amount_ht: number;
  currency: AnomalyCurrency;
  description: string;
  rule_code: string;
}

export interface AnomalyDataset {
  notice: string;
  anomalies: Anomaly[];
}

export const SEVERITIES: AnomalySeverity[] = ['Critique', 'Élevée', 'Moyenne', 'Faible'];
export const STATUSES: AnomalyStatus[] = ['Ouverte', 'En cours', 'Résolue'];
export const CATEGORIES: AnomalyCategory[] = [
  'TVA',
  'Référentiel',
  'Complétude',
  'Doublon',
  'Montant',
  'Devise',
];

export interface AnomalyFilterCriteria {
  search: string;
  severity: AnomalySeverity | null;
  category: AnomalyCategory | null;
  status: AnomalyStatus | null;
}

export interface CurrencyAmount {
  currency: AnomalyCurrency;
  amount: number;
}
