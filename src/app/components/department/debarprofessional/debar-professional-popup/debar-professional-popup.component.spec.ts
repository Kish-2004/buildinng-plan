import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DebarProfessionalPopupComponent } from './debar-professional-popup.component';

describe('DebarProfessionalPopupComponent', () => {
  let component: DebarProfessionalPopupComponent;
  let fixture: ComponentFixture<DebarProfessionalPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DebarProfessionalPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DebarProfessionalPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
