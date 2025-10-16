import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResponseRegistrationPaymentComponent } from './response-registration-payment.component';

describe('ResponseRegistrationPaymentComponent', () => {
  let component: ResponseRegistrationPaymentComponent;
  let fixture: ComponentFixture<ResponseRegistrationPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResponseRegistrationPaymentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResponseRegistrationPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
