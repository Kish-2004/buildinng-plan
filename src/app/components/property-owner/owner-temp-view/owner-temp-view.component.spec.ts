import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnerTempViewComponent } from './owner-temp-view.component';

describe('OwnerTempViewComponent', () => {
  let component: OwnerTempViewComponent;
  let fixture: ComponentFixture<OwnerTempViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OwnerTempViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OwnerTempViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
