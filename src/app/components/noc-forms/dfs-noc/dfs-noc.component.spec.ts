import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DfsNOCComponent } from './dfs-noc.component';

describe('DfsNOCComponent', () => {
  let component: DfsNOCComponent;
  let fixture: ComponentFixture<DfsNOCComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DfsNOCComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DfsNOCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
