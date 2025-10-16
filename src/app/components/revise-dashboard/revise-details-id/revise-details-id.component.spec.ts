import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviseDetailsIdComponent } from './revise-details-id.component';

describe('ReviseDetailsIdComponent', () => {
  let component: ReviseDetailsIdComponent;
  let fixture: ComponentFixture<ReviseDetailsIdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReviseDetailsIdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviseDetailsIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
