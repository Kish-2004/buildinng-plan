import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AirPortAuthNOCComponent } from './air-port-auth-noc.component';

describe('AirPortAuthNOCComponent', () => {
  let component: AirPortAuthNOCComponent;
  let fixture: ComponentFixture<AirPortAuthNOCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AirPortAuthNOCComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AirPortAuthNOCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
