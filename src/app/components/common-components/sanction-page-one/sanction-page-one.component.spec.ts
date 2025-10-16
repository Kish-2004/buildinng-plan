import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SanctionPageOneComponent } from './sanction-page-one.component';

describe('SanctionPageOneComponent', () => {
  let component: SanctionPageOneComponent;
  let fixture: ComponentFixture<SanctionPageOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SanctionPageOneComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SanctionPageOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
