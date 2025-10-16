import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-success',
  templateUrl: './success.component.html',
  styleUrls: ['./success.component.scss']
})
export class SuccessComponent {
  isUrl:boolean=false;
  constructor(private router : Router){
    let url=this.router.url;
    this.isUrl=url.includes("NOC-Search")
    console.log(this.router.url+this.isUrl);
  }
  @HostListener('window:beforeunload', ['$event'])
  unloadNotification($event: any) {
          $event.returnValue =true;
  }
}
