import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletionReferBackSubmitComponent } from './completion-refer-back-submit.component';

describe('CompletionReferBackSubmitComponent', () => {
  let component: CompletionReferBackSubmitComponent;
  let fixture: ComponentFixture<CompletionReferBackSubmitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletionReferBackSubmitComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletionReferBackSubmitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
