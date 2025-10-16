import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HccNOCComponent } from './hcc-noc.component';

describe('HccNOCComponent', () => {
  let component: HccNOCComponent;
  let fixture: ComponentFixture<HccNOCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HccNOCComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HccNOCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
