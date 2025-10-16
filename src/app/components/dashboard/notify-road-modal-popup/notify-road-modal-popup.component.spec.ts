import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotifyRoadModalPopupComponent } from './notify-road-modal-popup.component';

describe('NotifyRoadModalPopupComponent', () => {
  let component: NotifyRoadModalPopupComponent;
  let fixture: ComponentFixture<NotifyRoadModalPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NotifyRoadModalPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotifyRoadModalPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
