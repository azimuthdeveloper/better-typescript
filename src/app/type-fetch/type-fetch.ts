import {Component} from '@angular/core';
import {TypedResponseObjectDefinition} from '../simple-fetch/simple-fetch';
import {catchError, map, Observable, of, startWith, tap} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {AsyncPipe, JsonPipe} from '@angular/common';

@Component({
  selector: 'app-type-fetch',
  imports: [
    AsyncPipe,
    JsonPipe
  ],
  templateUrl: './type-fetch.html',
  styleUrl: './type-fetch.css',
})
export class TypeFetch {

  response$: Observable<ApiOutcome> | undefined;
  userId = 0;

  constructor(private http: HttpClient) {
    this.fetchData();
  }


  fetchData(): void {
    this.userId++;
    if (this.userId > 12) {
      this.userId = 0;
    }
    this.response$ = this.http.get<TypedResponseObjectDefinition>('https://jsonplaceholder.typicode.com/users/' + this.userId).pipe(
      map((x) => {
        return {
          state: 'SUCCESS',
          data: x,
        } as ApiOutcome
      }),
      catchError((error: Error, source) => {
        return of<ApiOutcome>({
          state: 'ERROR',
          error: error.message,
        })
      }),
      startWith({
        state: 'LOADING',
      } as ApiOutcome),
    );
  }
}

type ApiOutcome =
  | { state: 'SUCCESS', data: TypedResponseObjectDefinition }
  | { state: 'ERROR', error: string }
  | { state: 'LOADING' }
