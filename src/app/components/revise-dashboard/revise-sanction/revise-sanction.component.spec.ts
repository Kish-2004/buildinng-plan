import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviseSanctionComponent } from './revise-sanction.component';

describe('ReviseSanctionComponent', () => {
  let component: ReviseSanctionComponent;
  let fixture: ComponentFixture<ReviseSanctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReviseSanctionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviseSanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
