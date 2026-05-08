import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DndClass } from './dnd-class';

describe('DndClass', () => {
  let component: DndClass;
  let fixture: ComponentFixture<DndClass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DndClass],
    }).compileComponents();

    fixture = TestBed.createComponent(DndClass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
