import { Component, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { tap, filter, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DndClassResponse } from '../../models/dnd-class.response';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-dnd-class',
  imports: [],
  templateUrl: './dnd-class.html',
  styleUrl: './dnd-class.css',
})
export class DndClass {
  activatedRoute = inject(ActivatedRoute);

  selectedClassIndexInRouteResource = rxResource({
    stream: () => this.activatedRoute.params.pipe(
      tap(x => {console.log(x)}),
      filter(x => x['classIndex'] != null),
      map(x => x['classIndex'] as string)
    )
  });

  selectedClassResource =  httpResource<DndClassResponse>(() => {
    const selectedClassIndex = this.selectedClassIndexInRouteResource.value();
    if (selectedClassIndex == null || selectedClassIndex == '') {
      return undefined;
    }
    return { url: `${environment.restApiUrlBase}/2014/classes/${selectedClassIndex}`, method: 'GET' }
  });
}
