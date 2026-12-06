import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';

import {
  AnomalyCategory,
  AnomalySeverity,
  AnomalyStatus,
  CATEGORIES,
  SEVERITIES,
  STATUSES,
} from '../../../../core/models/anomaly.model';
import { AnomalyService } from '../../../../core/services/anomaly.service';

@Component({
  selector: 'app-anomaly-filters',
  standalone: true,
  imports: [
    FormsModule,
    SelectModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
  ],
  templateUrl: './anomaly-filters.html',
})
export class AnomalyFilters {
  private readonly service = inject(AnomalyService);

  readonly filters = this.service.filters;

  // Les libellés sont identiques aux valeurs du JSON : pas de mapping à maintenir.
  readonly severities = SEVERITIES;
  readonly categories = CATEGORIES;
  readonly statuses = STATUSES;

  readonly resultCount = computed(() => this.service.filteredAnomalies().length);
  readonly totalCount = computed(() => this.service.anomalies().length);

  readonly hasActiveFilters = computed(() => {
    const f = this.filters();
    return !!(f.search.trim() || f.severity || f.category || f.status);
  });

  onSearch(value: string | null): void {
    this.service.patchFilters({ search: value ?? '' });
  }
  onSeverity(value: AnomalySeverity | null): void {
    this.service.patchFilters({ severity: value });
  }
  onCategory(value: AnomalyCategory | null): void {
    this.service.patchFilters({ category: value });
  }
  onStatus(value: AnomalyStatus | null): void {
    this.service.patchFilters({ status: value });
  }

  reset(): void {
    this.service.resetFilters();
  }
}
