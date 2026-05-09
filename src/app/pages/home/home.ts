import { Component, inject, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from "@angular/router";
import { form, FormRoot, FormField, required } from '@angular/forms/signals';
import { DndLabel } from "../../components/dnd-label/dnd-label";
import { DndClassResponse } from '../../models/dnd-class.response';
import { DndClassSelect } from '../../components/dnd-class-select/dnd-class-select';

@Component({
  selector: 'app-home',
  imports: [FormsModule, FormRoot, DndLabel, FormField, DndClassSelect],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  router = inject(Router);

  dndHomeModel = model<{ dndClass: DndClassResponse | null }>({ dndClass: null });

  dndHomeForm = form(
    this.dndHomeModel,
    (sp) => {
      required(sp.dndClass);
    },
    {
      submission: {
        action: async (x) => {
          const dndClass = x.dndClass().value();
          if (dndClass != null)
            this.router.navigateByUrl(dndClass.index!);
        }
      }
    }
  );
}
