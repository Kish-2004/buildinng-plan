import { Component } from '@angular/core';
import { Location } from "@angular/common";
import { Router } from '@angular/router';

@Component({
  selector: 'app-form-one-view',
  templateUrl: './form-one-view.component.html',
})
export class FormOneViewComponent {
  public currentURL = "";
  constructor(private location: Location, private router: Router) {

    this.currentURL = this.router.url;
  }
  backButton() {
    this.location.back();
  }
}
