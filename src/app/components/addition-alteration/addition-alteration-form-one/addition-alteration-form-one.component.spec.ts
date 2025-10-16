import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionAlterationFormOneComponent } from './addition-alteration-form-one.component';

describe('AdditionAlterationFormOneComponent', () => {
  let component: AdditionAlterationFormOneComponent;
  let fixture: ComponentFixture<AdditionAlterationFormOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdditionAlterationFormOneComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditionAlterationFormOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
