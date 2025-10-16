import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionAlterationFormOneViewComponent } from './addition-alteration-form-one-view.component';

describe('AdditionAlterationFormOneViewComponent', () => {
  let component: AdditionAlterationFormOneViewComponent;
  let fixture: ComponentFixture<AdditionAlterationFormOneViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdditionAlterationFormOneViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditionAlterationFormOneViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
