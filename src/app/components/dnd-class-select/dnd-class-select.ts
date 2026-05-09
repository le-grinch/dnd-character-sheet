import { Component, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { DndClassResponse } from '../../models/dnd-class.response';
import { FormsModule } from '@angular/forms';
import { DndResponse } from '../../models/dnd-response';
import { httpResource } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-dnd-class-select',
  imports: [FormsModule],
  templateUrl: './dnd-class-select.html',
  styleUrl: './dnd-class-select.css',
})
export class DndClassSelect implements FormValueControl<DndClassResponse | null> {
  value = model.required<DndClassResponse | null>();

  allClassesResource = httpResource<DndResponse>(() => ({ url: `${environment.restApiUrlBase}/2014/classes`, method: 'GET' }));
}
