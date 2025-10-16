import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CafTwoSubmitComponent } from './caf-two-submit.component';

describe('CafTwoSubmitComponent', () => {
  let component: CafTwoSubmitComponent;
  let fixture: ComponentFixture<CafTwoSubmitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CafTwoSubmitComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CafTwoSubmitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
