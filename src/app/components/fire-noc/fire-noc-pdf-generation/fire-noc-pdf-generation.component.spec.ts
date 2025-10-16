import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FireNocPdfGenerationComponent } from './fire-noc-pdf-generation.component';

describe('FireNocPdfGenerationComponent', () => {
  let component: FireNocPdfGenerationComponent;
  let fixture: ComponentFixture<FireNocPdfGenerationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FireNocPdfGenerationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FireNocPdfGenerationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
