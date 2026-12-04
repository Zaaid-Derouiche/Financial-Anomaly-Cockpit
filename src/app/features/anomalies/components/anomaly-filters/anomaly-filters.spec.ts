import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnomalyFilters } from './anomaly-filters';

describe('AnomalyFilters', () => {
  let component: AnomalyFilters;
  let fixture: ComponentFixture<AnomalyFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnomalyFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(AnomalyFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
