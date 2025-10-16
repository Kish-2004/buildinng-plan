import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionAlterationFormTwoComponent } from './addition-alteration-form-two.component';

describe('AdditionAlterationFormTwoComponent', () => {
  let component: AdditionAlterationFormTwoComponent;
  let fixture: ComponentFixture<AdditionAlterationFormTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdditionAlterationFormTwoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditionAlterationFormTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
