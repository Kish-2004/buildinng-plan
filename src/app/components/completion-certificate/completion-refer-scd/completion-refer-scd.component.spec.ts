import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletionReferScdComponent } from './completion-refer-scd.component';

describe('CompletionReferScdComponent', () => {
  let component: CompletionReferScdComponent;
  let fixture: ComponentFixture<CompletionReferScdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletionReferScdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletionReferScdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
