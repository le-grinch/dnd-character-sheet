import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { EMPTY, map } from 'rxjs';
import { DndApi } from '../../services/dnd-api';

@Component({
  selector: 'app-dnd-class',
  imports: [],
  templateUrl: './dnd-class.html',
  styleUrl: './dnd-class.css',
})
export class DndClass {
  route = inject(ActivatedRoute);
  dndApi = inject(DndApi);
  
  classIndex = toSignal(this.route.params.pipe(map(x => x['classIndex'] as string)));

  classResource = rxResource({
      params: () => {
        const classIndex = this.classIndex();
        return classIndex != null ? { classIndex } : null;
      },
      stream: ({params}) => params == null ? EMPTY : this.dndApi.getClass(params.classIndex)
    })
}
