import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-noc-rejected',
  templateUrl: './noc-rejected.component.html',
  styles: [
  ]
})
export class NocRejectedComponent {
  requestId:any;
  constructor(private activatedRoute: ActivatedRoute, private router: Router){
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
  }
}
