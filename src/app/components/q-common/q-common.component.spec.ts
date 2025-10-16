import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QCommonComponent } from './q-common.component';

describe('QCommonComponent', () => {
  let component: QCommonComponent;
  let fixture: ComponentFixture<QCommonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QCommonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QCommonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
