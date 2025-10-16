import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UptoReleaseComponent } from './upto-release.component';

describe('UptoReleaseComponent', () => {
  let component: UptoReleaseComponent;
  let fixture: ComponentFixture<UptoReleaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UptoReleaseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UptoReleaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
