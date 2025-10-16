import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationPaymentSuccessComponent } from './registration-payment-success.component';

describe('RegistrationPaymentSuccessComponent', () => {
  let component: RegistrationPaymentSuccessComponent;
  let fixture: ComponentFixture<RegistrationPaymentSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegistrationPaymentSuccessComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrationPaymentSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
