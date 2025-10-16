import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralFormSuccessComponent } from './saral-revise-success.component';

describe('SaralFormSuccessComponent', () => {
  let component: SaralFormSuccessComponent;
  let fixture: ComponentFixture<SaralFormSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralFormSuccessComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralFormSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
