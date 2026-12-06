import { Component, inject } from '@angular/core';
import { AnomalyService } from '../../../../core/services/anomaly.service';

@Component({
  standalone: true,
  selector: 'app-anomaly-kpis',
  templateUrl: './anomaly-kpis.html',
})
export class AnomalyKpis {
  readonly kpis = inject(AnomalyService).kpis;

  formatAmount(amount: number, currency: string): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  }
}
