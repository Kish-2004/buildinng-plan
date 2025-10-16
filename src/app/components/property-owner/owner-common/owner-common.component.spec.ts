import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnerCommonComponent } from './owner-common.component';

describe('OwnerCommonComponent', () => {
  let component: OwnerCommonComponent;
  let fixture: ComponentFixture<OwnerCommonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OwnerCommonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OwnerCommonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
