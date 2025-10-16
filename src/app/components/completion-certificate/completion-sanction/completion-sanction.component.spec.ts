import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletionSanctionComponent } from './completion-sanction.component';

describe('CompletionSanctionComponent', () => {
  let component: CompletionSanctionComponent;
  let fixture: ComponentFixture<CompletionSanctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletionSanctionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletionSanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
