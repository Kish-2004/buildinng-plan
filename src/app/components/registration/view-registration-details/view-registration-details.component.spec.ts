import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewRegistrationDetailsComponent } from './view-registration-details.component';

describe('ViewRegistrationDetailsComponent', () => {
  let component: ViewRegistrationDetailsComponent;
  let fixture: ComponentFixture<ViewRegistrationDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewRegistrationDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewRegistrationDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
