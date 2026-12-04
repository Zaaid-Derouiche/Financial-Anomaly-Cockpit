import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnomalyDetail } from './anomaly-detail';

describe('AnomalyDetail', () => {
  let component: AnomalyDetail;
  let fixture: ComponentFixture<AnomalyDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnomalyDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(AnomalyDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
