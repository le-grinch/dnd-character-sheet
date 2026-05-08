import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DndLabel } from './dnd-label';

describe('DndLabel', () => {
  let component: DndLabel;
  let fixture: ComponentFixture<DndLabel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DndLabel],
    }).compileComponents();

    fixture = TestBed.createComponent(DndLabel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
