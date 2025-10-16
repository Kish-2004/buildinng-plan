import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletionDetailsIdComponent } from './completion-details-id.component';

describe('CompletionDetailsIdComponent', () => {
  let component: CompletionDetailsIdComponent;
  let fixture: ComponentFixture<CompletionDetailsIdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompletionDetailsIdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletionDetailsIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
