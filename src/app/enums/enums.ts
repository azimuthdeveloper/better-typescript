import { Component } from '@angular/core';

@Component({
  selector: 'app-enums',
  imports: [],
  templateUrl: './enums.html',
  styleUrl: './enums.css',
})
export class Enums {

  public words = Object.values(ToddlersWords);

  constructor() {
    console.log(this.words);
  }
  // public words = ToddlersWords;

}

enum ToddlersWords{
  Panday,
  Bridge,
  Bird,
  Spot,
  Flowers
}
