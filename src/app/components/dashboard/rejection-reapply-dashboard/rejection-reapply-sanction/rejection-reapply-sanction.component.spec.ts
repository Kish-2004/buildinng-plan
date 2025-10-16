import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectionReapplySanctionComponent } from './rejection-reapply-sanction.component';

describe('RejectionReapplySanctionComponent', () => {
  let component: RejectionReapplySanctionComponent;
  let fixture: ComponentFixture<RejectionReapplySanctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectionReapplySanctionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejectionReapplySanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
