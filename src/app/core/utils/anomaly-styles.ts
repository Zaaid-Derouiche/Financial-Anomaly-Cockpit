import { AnomalySeverity, AnomalyStatus } from '../models/anomaly.model';

export interface BadgeStyle {
  pill: string;
  dot: string;
}

export const SEVERITY_STYLES: Record<AnomalySeverity, BadgeStyle> = {
  Critique: { pill: 'bg-red-50 text-red-700 ring-red-200', dot: 'bg-red-500' },
  Élevée: { pill: 'bg-orange-50 text-orange-700 ring-orange-200', dot: 'bg-orange-500' },
  Moyenne: { pill: 'bg-amber-50 text-amber-700 ring-amber-200', dot: 'bg-amber-500' },
  Faible: { pill: 'bg-slate-50 text-slate-600 ring-slate-200', dot: 'bg-slate-400' },
};

export const STATUS_STYLES: Record<AnomalyStatus, BadgeStyle> = {
  Ouverte: { pill: 'bg-sky-50 text-sky-700 ring-sky-200', dot: 'bg-sky-500' },
  'En cours': { pill: 'bg-violet-50 text-violet-700 ring-violet-200', dot: 'bg-violet-500' },
  Résolue: { pill: 'bg-emerald-50 text-emerald-700 ring-emerald-200', dot: 'bg-emerald-500' },
};
