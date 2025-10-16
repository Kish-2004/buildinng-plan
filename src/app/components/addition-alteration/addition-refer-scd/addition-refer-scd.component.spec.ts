import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionReferScdComponent } from './addition-refer-scd.component';

describe('AdditionReferScdComponent', () => {
  let component: AdditionReferScdComponent;
  let fixture: ComponentFixture<AdditionReferScdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdditionReferScdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditionReferScdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
