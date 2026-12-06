import { Component, effect, inject, signal } from '@angular/core';
import { TableModule } from 'primeng/table';

import { Anomaly, AnomalySeverity, AnomalyStatus } from '../../../../core/models/anomaly.model';
import { AnomalyService } from '../../../../core/services/anomaly.service';
import { BadgeStyle, SEVERITY_STYLES, STATUS_STYLES } from '../../../../core/utils/anomaly-styles';
@Component({
  selector: 'app-anomaly-list',
  standalone: true,
  imports: [TableModule],
  templateUrl: './anomaly-list.html',
})
export class AnomalyList {
  private readonly service = inject(AnomalyService);

  readonly anomalies = this.service.filteredAnomalies;
  readonly total = this.service.anomalies;
  readonly selected = this.service.selectedAnomaly;
  readonly loading = this.service.loading;
  readonly error = this.service.error;

  /** Index du premier élément affiché : on le remet à 0 quand les filtres changent. */
  readonly first = signal(0);

  constructor() {
    effect(() => {
      this.service.filters();
      this.first.set(0);
    });
  }

  onSelect(anomaly: Anomaly | null | undefined): void {
    this.service.select(anomaly?.anomaly_id ?? null);
  }

  severityStyle(s: AnomalySeverity): BadgeStyle {
    return SEVERITY_STYLES[s];
  }

  statusStyle(s: AnomalyStatus): BadgeStyle {
    return STATUS_STYLES[s];
  }

  formatAmount(amount: number, currency: string): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  }
}
