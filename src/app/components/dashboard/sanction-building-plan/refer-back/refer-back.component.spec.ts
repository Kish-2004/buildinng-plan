import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferBackComponent } from './refer-back.component';

describe('ReferBackComponent', () => {
  let component: ReferBackComponent;
  let fixture: ComponentFixture<ReferBackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReferBackComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReferBackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
