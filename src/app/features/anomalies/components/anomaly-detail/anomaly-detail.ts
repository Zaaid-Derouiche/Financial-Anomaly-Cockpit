import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';

import { AnomalySeverity, AnomalyStatus, STATUSES } from '../../../../core/models/anomaly.model';
import { AnomalyService } from '../../../../core/services/anomaly.service';
import { BadgeStyle, SEVERITY_STYLES, STATUS_STYLES } from '../../../../core/utils/anomaly-styles';

@Component({
  selector: 'app-anomaly-detail',
  standalone: true,
  imports: [DialogModule, ButtonModule, DatePipe],
  templateUrl: './anomaly-detail.html',
})
export class AnomalyDetail {
  private readonly service = inject(AnomalyService);

  readonly anomaly = this.service.selectedAnomaly;
  readonly statuses = STATUSES;

  severityStyle(s: AnomalySeverity): BadgeStyle {
    return SEVERITY_STYLES[s];
  }

  statusStyle(s: AnomalyStatus): BadgeStyle {
    return STATUS_STYLES[s];
  }

  close(): void {
    this.service.select(null);
  }

  onVisibleChange(visible: boolean): void {
    if (!visible) this.close();
  }

  setStatus(status: AnomalyStatus): void {
    const a = this.anomaly();
    if (a && a.status !== status) {
      this.service.updateStatus(a.anomaly_id, status);
    }
  }

  formatAmount(amount: number, currency: string): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(amount);
  }
}
