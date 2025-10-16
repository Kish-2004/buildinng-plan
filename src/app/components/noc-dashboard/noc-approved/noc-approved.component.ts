import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-noc-approved',
  templateUrl: './noc-approved.component.html',
  styles: [
  ]
})
export class NocApprovedComponent {
  requestId:any;

  constructor(private activatedRoute: ActivatedRoute, private router: Router){
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
   
   // console.log(this.requestId);
  }
}
