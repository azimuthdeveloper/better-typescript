import {Component} from '@angular/core';

@Component({
  selector: 'app-unions',
  imports: [],
  templateUrl: './unions.html',
  styleUrl: './unions.css',
})


export class Unions {
    public toddlerWords: ToddlerWords[] = ["Panday", "Bridge", "Bird", "Spot", "Flowers"];



}

const Words = ["Panday", "Bridge", "Bird", "Spot", "Flowers"] as const;
type ToddlerWords = typeof Words[number];
