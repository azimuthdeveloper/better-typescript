import { Component } from '@angular/core';

@Component({
  selector: 'app-enums',
  imports: [],
  templateUrl: './enums.html',
  styleUrl: './enums.css',
})
export class Enums {

  public words = Object.values(ToddlersWords);
  toddlersWords = ToddlersWords;

  setKeys(){
    this.words = Object.keys(ToddlersWords);
  }

  setValues(){
    this.words = Object.values(ToddlersWords);
  }

  constructor() {
    console.log(this.words);
  }
  // public words = ToddlersWords;

  protected readonly ToddlersWords = ToddlersWords;
}

enum ToddlersWords{
  Panday,
  Bridge,
  Bird,
  Spot,
  Flowers
}
