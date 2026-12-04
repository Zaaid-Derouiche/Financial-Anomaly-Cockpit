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
