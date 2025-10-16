import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferBackSubmitComponent } from './refer-back-submit.component';

describe('ReferBackSubmitComponent', () => {
  let component: ReferBackSubmitComponent;
  let fixture: ComponentFixture<ReferBackSubmitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReferBackSubmitComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReferBackSubmitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
