import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DndApi } from '../../services/dnd-api';
import { rxResource } from '@angular/core/rxjs-interop';
import { EMPTY } from 'rxjs';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  dndApi = inject(DndApi);
  selectedClassIndex = signal<string | null>(null);

  classesResource = rxResource({
    stream: () => {
      return this.dndApi.getAllClasses()
    }
  })

  selectedClassResource = rxResource({
    params: () => {
      const classIndex = this.selectedClassIndex();
      return classIndex != null ? { classIndex } : null;
    },
    stream: ({params}) => params == null ? EMPTY : this.dndApi.getClass(params.classIndex)
  })

  subclasses = computed(() => this.selectedClassResource.hasValue() ? this.selectedClassResource.value().subclasses : []);

  classIndexUpdated(event: Event) {
    const el = event.target as HTMLSelectElement;
    this.selectedClassIndex.set(el.value);
  }
}
