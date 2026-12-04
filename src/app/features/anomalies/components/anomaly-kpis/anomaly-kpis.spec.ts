import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnomalyKpis } from './anomaly-kpis';

describe('AnomalyKpis', () => {
  let component: AnomalyKpis;
  let fixture: ComponentFixture<AnomalyKpis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnomalyKpis],
    }).compileComponents();

    fixture = TestBed.createComponent(AnomalyKpis);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
