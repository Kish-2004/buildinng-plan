import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormOneSuccessComponent } from './form-one-success.component';

describe('FormOneSuccessComponent', () => {
  let component: FormOneSuccessComponent;
  let fixture: ComponentFixture<FormOneSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormOneSuccessComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormOneSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
