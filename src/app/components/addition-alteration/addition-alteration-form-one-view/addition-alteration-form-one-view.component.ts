import { Component } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-addition-alteration-form-one-view',
  templateUrl: './addition-alteration-form-one-view.component.html',
  styleUrls: ['./addition-alteration-form-one-view.component.scss']
})
export class AdditionAlterationFormOneViewComponent {
  REQ_ID: any;
  GEN_ID: any;
  module: any;
  sctp:boolean = false;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private service: McdService
  ) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params: Params) => {
      this.REQ_ID = params['reqId'] ?? '';
      this.GEN_ID = params['reqGenID'] ?? '';
      this.module = params['module'] ?? '';
    });

    const requests = {
      "buildingPlanReqDetailGenId": this.GEN_ID
    };
    this.service.postService(API_PATH.getStatus, requests).subscribe((res: any) => {
      if(res.statusId === '156'){
      this.sctp = true;
      }else {
        this.sctp = false; 
      }
    });
  }


  next() {
    this.router.navigate(['main/addition-alteration/form-two'], {
      queryParams: {
        reqId: this.REQ_ID,
        reqGenID: this.GEN_ID,
        module: this.module
      }
    });
  }
}