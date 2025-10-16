import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralReleaseComponent } from './saral-release.component';

describe('SaralReleaseComponent', () => {
  let component: SaralReleaseComponent;
  let fixture: ComponentFixture<SaralReleaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralReleaseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralReleaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
