import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenewalRegistrationDashboardComponent } from './renewal-registration-dashboard.component';

describe('RenewalRegistrationDashboardComponent', () => {
  let component: RenewalRegistrationDashboardComponent;
  let fixture: ComponentFixture<RenewalRegistrationDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RenewalRegistrationDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RenewalRegistrationDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
