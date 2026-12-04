import { Component } from '@angular/core';

import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-anomaly-filters',
  standalone: true,
  imports: [SelectModule, InputTextModule, ButtonModule],
  templateUrl: './anomaly-filters.html',
  styleUrl: './anomaly-filters.css',
})
export class AnomalyFilters {
  severities = [
    { label: 'Critique', value: 'CRITICAL' },
    { label: 'Élevée', value: 'HIGH' },
    { label: 'Moyenne', value: 'MEDIUM' },
    { label: 'Faible', value: 'LOW' },
  ];

  categories = [
    { label: 'TVA', value: 'VAT' },
    { label: 'Référentiel', value: 'REFERENCE' },
    { label: 'Complétude', value: 'COMPLETENESS' },
    { label: 'Doublon', value: 'DUPLICATE' },
    { label: 'Montant', value: 'AMOUNT' },
    { label: 'Devise', value: 'CURRENCY' },
  ];

  statuses = [
    { label: 'Ouverte', value: 'OPEN' },
    { label: 'En cours', value: 'IN_PROGRESS' },
    { label: 'Résolue', value: 'RESOLVED' },
  ];
}
