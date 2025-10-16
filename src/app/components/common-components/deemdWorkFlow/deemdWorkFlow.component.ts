import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-deemdWorkFlow',
  templateUrl: './deemdWorkFlow.component.html',
  styleUrls: ['./deemdWorkFlow.component.scss',  '../../../shared-styles/saral-form-one.scss']
})
export class DeemdWorkFlowComponent implements OnInit {
  @Output() dimdRejectCase = new EventEmitter<any>();
  userDetails: any;
  deemdUserDetails: any;
  isdeemdUserDetails:boolean=false

  nocHistory: any;
  // dimdRejectCase:boolean=false
  LOADING = true;
  obj: any = {};
  REQ_GEN_ID: any;
  REQ_ID: any;
  USER = JSON.parse(localStorage.getItem('userData') || '{}');
  moduleType: any;
  constructor(
    private service: McdService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    // this.getPayment()
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqID;
    this.moduleType = queryParams.params.modID
    this.getPayment();
    this.getDetails();
    console.log("hello work flow")
  }
  getPayment() {
    this.service.getPaymentCharges(this.REQ_GEN_ID).subscribe((res: any) => {
      this.LOADING = false;
      if (res.data) {
        this.obj = { ...this.obj, ...res.data[0] };
        console.log('payment123------------------>', this.obj);
        console.log('createdBy------------------>', this.obj.createdBy);
        this.getNocHistoty(this.obj.createdBy);
      }

    });
  }
  getNocHistoty(userId: any) {
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "loginId": userId,
      "moduleTypeId": this.moduleType ? this.moduleType : "4"

    }
    console.log("nocDepartmentHistory request  ==================>", this.userDetails);
    this.service.postService(API_PATH.nocDepartmentHistory, request).subscribe((res) => {
      console.log("nocDepartmentHistory  ==================>", res);
      this.nocHistory = res
    })
  }
  getDetails() {
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.moduleType ? this.moduleType : "4"

    }
    this.service.postService(API_PATH.deemedWorkFlowHist, request).subscribe((res) => {
      console.log("API_PATH.getDetails old  ==================>", res);
      this.userDetails = res
      const lastObject = this.userDetails[this.userDetails.length - 1];
      const createdRoleId = lastObject.createdRoleId;
      const remarks = lastObject.remarks;
      if (createdRoleId == '22-2' || createdRoleId == '22-11' || createdRoleId == '22-12') {
        this.dimdRejectCase.emit(true);
        // this.DeemedWorkFlowHistory()
      }
      console.log("createdRoleId:", createdRoleId);
      console.log("remarks:", remarks);
    })
  }
  workFlowExtend: boolean = false;
  workFlowExtendable() {
    console.log("event", event)
    this.workFlowExtend = !this.workFlowExtend;
  }
  // DeemedWorkFlowHistory(){
  //   const request = {
  //     "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
  //     "loginId": this.USER?.mcdApplicationUser?.biometricId,
  //     "moduleTypeId": "4"
  //   }
  //   this.service.postService(API_PATH.deemedWorkFlowHist, request).subscribe((res) => {
  //     console.log("deemedWorkFlowHist  ==================>", res);
  //     this.deemdUserDetails = res
  //     this.isdeemdUserDetails=true
  //     // const lastObject = this.userDetails[this.userDetails.length - 1];
  //     // const createdRoleId = lastObject.createdRoleId;
  //     // const remarks = lastObject.remarks;
  //     // if (createdRoleId == '22-2' || createdRoleId == '22-11' || createdRoleId == '22-12') {
  //     //   this.dimdRejectCase.emit(true);
  //     // }
  //     // console.log("createdRoleId:", createdRoleId);
  //     // console.log("remarks:", remarks);
  //   })
  // }



}
