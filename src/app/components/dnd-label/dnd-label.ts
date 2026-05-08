import { Component, computed, contentChild, input, viewChild } from '@angular/core';
import { NgControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-dnd-label',
  imports: [],
  templateUrl: './dnd-label.html',
  styleUrl: './dnd-label.css',
})
export class DndLabel {
  label = input.required<string>();
  control = contentChild.required<NgControl>(NgControl);

  isRequired = computed(() => this.control().control?.hasValidator(Validators.required));

  hasValue = computed(() => {
    const val = this.control().value;
    return val !== null && val !== undefined && val !== '';
  });
}
