import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymemtSuccessComponent } from './paymemt-success.component';

describe('PaymemtSuccessComponent', () => {
  let component: PaymemtSuccessComponent;
  let fixture: ComponentFixture<PaymemtSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymemtSuccessComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymemtSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
