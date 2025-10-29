import {Component} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of, startWith} from 'rxjs';
import {AsyncPipe, JsonPipe} from '@angular/common';

@Component({
  selector: 'app-simple-fetch',
  imports: [
    AsyncPipe,
    JsonPipe
  ],
  templateUrl: './simple-fetch.html',
  styleUrl: './simple-fetch.css',
})
export class SimpleFetch {

  response$: Observable<ApiResponse> | undefined;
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
          data: x,
          success: true,
          loading: false,
        } as ApiResponse
      }),
      catchError((error: Error, source) => {
        return of<ApiResponse>({
          success: false,
          errorMessage: error.message,
          loading: false
        })
      }),
      startWith({
        loading: true,
      } as ApiResponse)
    );
  }
}

export interface TypedResponseObjectDefinition {
  // Define fields to match response data
  id: number;
  name: string;
}

interface ApiResponse {
  data?: TypedResponseObjectDefinition;
  success?: boolean;
  errorMessage?: string;
  loading: boolean;
}
