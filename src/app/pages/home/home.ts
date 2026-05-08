import { Component, computed, inject, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DndApi } from '../../services/dnd-api';
import { rxResource } from '@angular/core/rxjs-interop';
import { EMPTY } from 'rxjs';
import { Router, RouterLink } from "@angular/router";
import { form, FormRoot, FormField, required } from '@angular/forms/signals';
import { DndLabel } from "../../components/dnd-label/dnd-label";

@Component({
  selector: 'app-home',
  imports: [FormsModule, FormRoot, DndLabel, FormField],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  dndApi = inject(DndApi);
  nav = inject(Router);

  dndHomeModel = model<{classIndex: string}>({classIndex: ''});

  dndHomeForm = form(
    this.dndHomeModel,
    (sp) => {
      required(sp.classIndex);
    },
    {
      submission: {
        action: async (x) => {
          this.nav.navigateByUrl(x.classIndex().value());
        }
      }
    }
  );

  classesResource = rxResource({
    stream: () => {
      return this.dndApi.getAllClasses()
    }
  })

  selectedClassResource = rxResource({
    params: () => {
      const classIndex = this.dndHomeForm.classIndex().value();
      return classIndex != '' ? { classIndex } : null;
    },
    stream: ({params}) => params == null ? EMPTY : this.dndApi.getClass(params.classIndex)
  })
}
