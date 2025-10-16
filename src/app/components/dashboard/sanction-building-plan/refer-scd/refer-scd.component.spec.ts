import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferSCDComponent } from './refer-scd.component';

describe('ReferSCDComponent', () => {
  let component: ReferSCDComponent;
  let fixture: ComponentFixture<ReferSCDComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReferSCDComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReferSCDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
