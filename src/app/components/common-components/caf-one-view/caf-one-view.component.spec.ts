import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CafOneViewComponent } from './caf-one-view.component';

describe('CafOneViewComponent', () => {
  let component: CafOneViewComponent;
  let fixture: ComponentFixture<CafOneViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CafOneViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CafOneViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
