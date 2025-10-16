import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DebarProfessionalDashboardComponent } from './debar-professional-dashboard.component';

describe('DebarProfessionalDashboardComponent', () => {
  let component: DebarProfessionalDashboardComponent;
  let fixture: ComponentFixture<DebarProfessionalDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DebarProfessionalDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DebarProfessionalDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
