import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../environments/environment';
import { DndResponse } from '../models/dnd-response';
import { DndClassResponse } from '../models/dnd-class.response';
import { Language } from './language';

@Injectable({
  providedIn: 'root',
})
export class DndApi {
  httpClient = inject(HttpClient);
  language = inject(Language);

  getAllClasses() {
    return this.httpClient.get<DndResponse>(`${environment.restApiUrlBase}/2014/classes`)
    .pipe(
      map((response) => {
        return response.results;
      })
    );
  }

  getClass(classIndex: string) {
    return this.httpClient.get<DndClassResponse>(`${environment.restApiUrlBase}/2014/classes/${classIndex}`);
  }
}
