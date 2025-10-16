import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-workFlowHistory',
  templateUrl: './workFlowHistory.component.html',
  styleUrls: ['./workFlowHistory.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class WorkFlowHistoryComponent implements OnInit {

  userDetails: any;
  nocHistory: any;

  LOADING = true;
  obj: any = {};
  REQ_GEN_ID: any;
  REQ_ID: any;
  isPlinthStatus: boolean = false;
  isPlinthOldGenId: any;
  STATUS: any;
  statusString: any;
  USER = JSON.parse(localStorage.getItem('userData') || '{}');
  STATUSString: any;
  userDetailsPlinth: any;
  moduleType: any;
  constructor(
    private service: McdService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    // this.getPayment()
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.moduleType = queryParams.params.modID
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqID;
    console.log("hello work flow")



    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      this.STATUS = res?.statusId;
      this.STATUSString = res?.statusDesc;
      this.isPlinthStatus = this.STATUSString.includes("Plinth")
      if (this.isPlinthStatus) {
        this.getOldGenID(this.REQ_GEN_ID)

      }

      // console.log("test status", this.STATUS)
      // console.log("this.STATUSthis.STATUS", this.STATUS);
      // if (this.isPlinthStatus) {
      //   this.getOldGenID(this.REQ_GEN_ID)
      //   // if ([433, 80].includes(this.STATUS)) {
      //   // }
      //   // if([76, 78, 437, 82, 432, 436].includes(this.STATUS)){
      //   //   this.getOldGenID(this.REQ_GEN_ID)
      //   // }
      // }
      // if ([8, 16, 28, 32, 80, 104, 102, 103].includes(this.STATUS)) {
      //   this.getDigitalLetter(`${this.REQ_GEN_ID}`)
      // }
      // // if ([8, 16, 28, 32, 80, 104, 102, 103, 433].includes(this.STATUS)) {
      // //   this.getDigitalLetter(`${this.REQ_GEN_ID}`)
      // // }
      // if (this.STATUS < 26) {
      //   this.ViewAllDataSaralOne()
      // } else if (this.STATUSString.includes("Plinth") == true) {
      //   this.isPlinthStatus = true
      //   console.log("plinth data 123")
      //   this.getViewAllDataSaralOnePlinth()

      // } else {
      //   this.getViewAllDataSaralOnePlanRelese()
      // }
      // console.log("testing for status code", this.STATUSString)
    });


    setTimeout(() => {
      this.getPayment();
      if(!this.isPlinthStatus){
        this.getDetails(this.REQ_GEN_ID);
      }
      // this.getOldGenID(this.REQ_GEN_ID)
    }, 1000);
  }
  getOldGenID(reqGenID: any) {
    let request = `?buildingPlanReqDetailGenId=${reqGenID}`
    try {
      this.service.getServe(API_PATH.Plinth.plinthDeviationOldGenID + request).subscribe(
        (res: any) => {
          this.isPlinthOldGenId = res?.data[0].parentBuildingPlanReqDetailGenId
          console.log("getOldGenID0099", this.isPlinthOldGenId)
          this.getDetailsPlinth(this.REQ_GEN_ID)
          this.getDetails(this.isPlinthOldGenId)
        }
      );
    } catch (error) {
      this.isPlinthOldGenId = this.REQ_GEN_ID
    }
  }
  getPayment() {
    this.service.getPaymentCharges(`${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`).subscribe((res: any) => {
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
      "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`,
      "loginId": userId,
      "moduleTypeId": this.moduleType ? this.moduleType : "4"
    }
    console.log("nocDepartmentHistory request  ==================>", this.userDetails);
    this.service.postService(API_PATH.nocDepartmentHistory, request).subscribe((res) => {
      console.log("nocDepartmentHistory  ==================>", res);
      this.nocHistory = res
    })
  }
  getDetails(genID: any) {
    const request = {
      "buildingPlanReqDetailGenId": `${genID}`,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.moduleType ? this.moduleType : "4"
    }
    this.service.postService(API_PATH.getDetails, request).subscribe((res) => {
      console.log("API_PATH.getDetails old  ==================>", res);
      this.userDetails = res
    })
  }
  getDetailsPlinth(genID: any) {
    const request = {
      "buildingPlanReqDetailGenId": `${genID}`,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.moduleType ? this.moduleType : "4"
    }
    this.service.postService(API_PATH.getDetails, request).subscribe((res) => {
      console.log("API_PATH.getDetails old  ==================>", res);
      this.userDetailsPlinth = res
    })
  }
  workFlowExtend: boolean = false;
  workFlowExtendable() {
    console.log("event", event)
    this.workFlowExtend = !this.workFlowExtend;
  }


}
