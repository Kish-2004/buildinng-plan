import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TempDashboardPopupComponent } from './temp-dashboard-popup.component';

describe('TempDashboardPopupComponent', () => {
  let component: TempDashboardPopupComponent;
  let fixture: ComponentFixture<TempDashboardPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TempDashboardPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TempDashboardPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
