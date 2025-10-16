import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionAlterationReferBackSubmitComponent } from './addition-alteration-refer-back-submit.component';

describe('AdditionAlterationReferBackSubmitComponent', () => {
  let component: AdditionAlterationReferBackSubmitComponent;
  let fixture: ComponentFixture<AdditionAlterationReferBackSubmitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdditionAlterationReferBackSubmitComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditionAlterationReferBackSubmitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
