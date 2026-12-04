import { Component } from '@angular/core';

import { ButtonModule } from 'primeng/button';

import { AnomalyKpis } from '../../components/anomaly-kpis/anomaly-kpis';
import { AnomalyFilters } from '../../components/anomaly-filters/anomaly-filters';
import { AnomalyList } from '../../components/anomaly-list/anomaly-list';
import { AnomalyDetail } from '../../components/anomaly-detail/anomaly-detail';

@Component({
  selector: 'app-anomaly-dashboard',
  imports: [ButtonModule, AnomalyKpis, AnomalyFilters, AnomalyList, AnomalyDetail],
  templateUrl: './anomaly-dashboard.html',
  styleUrl: './anomaly-dashboard.css',
})
export class AnomalyDashboard {}
