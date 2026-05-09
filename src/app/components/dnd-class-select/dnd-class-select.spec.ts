import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DndClassSelect } from './dnd-class-select';


describe('DndSelect', () => {
  let component: DndClassSelect;
  let fixture: ComponentFixture<DndClassSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DndClassSelect],
    }).compileComponents();

    fixture = TestBed.createComponent(DndClassSelect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
