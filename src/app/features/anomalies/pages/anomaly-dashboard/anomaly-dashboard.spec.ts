import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnomalyDashboard } from './anomaly-dashboard';

describe('AnomalyDashboard', () => {
  let component: AnomalyDashboard;
  let fixture: ComponentFixture<AnomalyDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnomalyDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(AnomalyDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
