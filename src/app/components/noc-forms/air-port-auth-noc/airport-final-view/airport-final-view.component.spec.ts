import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AirportFinalViewComponent } from './airport-final-view.component';

describe('AirportFinalViewComponent', () => {
  let component: AirportFinalViewComponent;
  let fixture: ComponentFixture<AirportFinalViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AirportFinalViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AirportFinalViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
