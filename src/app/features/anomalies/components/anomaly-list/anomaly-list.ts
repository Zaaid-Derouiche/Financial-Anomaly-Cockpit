import { Component } from '@angular/core';

import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-anomaly-list',
  standalone: true,
  imports: [TableModule, TagModule],
  templateUrl: './anomaly-list.html',
  styleUrl: './anomaly-list.css',
})
export class AnomalyList {
  anomalies = [
    {
      id: 1,
      reference: 'FAC-FR-260041',
      supplier: 'Atlas Fournitures',
      entity: 'FLOWS France SAS',
      category: 'TVA',
      severity: 'Critique',
      severityColor: 'danger' as const,
      status: 'Ouverte',
      statusColor: 'warn' as const,
    },
    {
      id: 2,
      reference: 'INV-MA-260018',
      supplier: 'Maghreb Services',
      entity: 'FLOWS Maroc SARL',
      category: 'Référentiel',
      severity: 'Élevée',
      severityColor: 'warn' as const,
      status: 'En cours',
      statusColor: 'info' as const,
    },
    {
      id: 3,
      reference: 'FAC-FR-260042',
      supplier: 'Bureau Central',
      entity: 'FLOWS France SAS',
      category: 'Complétude',
      severity: 'Moyenne',
      severityColor: 'secondary' as const,
      status: 'Résolue',
      statusColor: 'success' as const,
    },
  ];

  selectedAnomaly: any = null;
}
