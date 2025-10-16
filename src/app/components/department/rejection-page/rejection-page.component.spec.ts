import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectionPageComponent } from './rejection-page.component';

describe('RejectionPageComponent', () => {
  let component: RejectionPageComponent;
  let fixture: ComponentFixture<RejectionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectionPageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejectionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
