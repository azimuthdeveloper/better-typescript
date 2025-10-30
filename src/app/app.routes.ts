import {Routes} from '@angular/router';
import {SimpleFetch} from './simple-fetch/simple-fetch';
import {TypeFetch} from './type-fetch/type-fetch';
import {Enums} from './enums/enums';
import {Unions} from './unions/unions';

export const routes: Routes = [
  {path: 'simplefetch', component: SimpleFetch, title: 'Simple Fetch'},
  {path: 'typedfetch', component: TypeFetch, title: 'Type Fetch'},
  {path: 'enums', component: Enums, title: 'Enums'},
  {path: 'unions', component: Unions, title: 'Unions'},
  {path: '**', redirectTo: 'simplefetch'}

];
