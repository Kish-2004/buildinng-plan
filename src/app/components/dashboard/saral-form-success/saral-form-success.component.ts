import { Component } from '@angular/core';

@Component({
  selector: 'app-saral-form-success',
  templateUrl: './saral-form-success.component.html',
  styleUrls: ['./saral-form-success.component.scss']
})
export class SaralFormSuccessComponent {
  constructor(){
    this.randomNumber()
  }
  num! : number;
  min: number = 1000;
  max : number = 10000;
  randomNumber(){
     this.num = Math.round(Math.random() * (this.max - this.min +1) + this.min);
  }
}
