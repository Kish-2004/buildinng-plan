import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CafTwoViewComponent } from './caf-two-view.component';

describe('CafTwoViewComponent', () => {
  let component: CafTwoViewComponent;
  let fixture: ComponentFixture<CafTwoViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CafTwoViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CafTwoViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
