import { Component,OnInit } from '@angular/core';
import {McdService} from 'src/app/services/mcd.service';
import { ActivatedRoute, Router } from '@angular/router'; 
import { Location } from '@angular/common';
import { API_PATH } from 'src/app/utility/reference/api-constant';
@Component({
  selector: 'app-railway-final-submit-view',
  templateUrl: './railway-final-submit-view.component.html',
  styleUrls: ['./railway-final-submit-view.component.scss']
})
export class RailwayFinalSubmitViewComponent implements OnInit {
  hideBackBtn: boolean = true;
  status = "NOC Submitted";
  showDynamicData: boolean = false;
  requestId:any
  allStoredData: any;
  getNocStatus:any
  spinerLoader: boolean = true;
  obpDepartmentRailwayNocDetails:any
  reqGenID:any
  isPlinthStatus: boolean=false;
  isPlinthOldGenId: any;
  constructor(
    private mcdService: McdService,
    private activatedRoute: ActivatedRoute,
    private location: Location){       
  }
  ngOnInit() {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID; 

    const request = {
      "buildingPlanReqDetailGenId": this.reqGenID
    }
    this.mcdService.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      this.isPlinthStatus = res.statusDesc.includes("Plinth");
      let status = res.statusDesc
      if (this.isPlinthStatus) {
        this.getOldGenID(this.reqGenID)
      } else {
        console.log("this is plint", this.isPlinthStatus)
      }
      console.log("hello TEam", this.isPlinthStatus)
    });

    setTimeout(() => {
      
      this.viewRailwayData(`${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`);
      const requestData = {
        "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`,
        "departName": "Railway"
      }
      this.mcdService.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
        console.log("Railway-NocApproveRejectFile----", res?.data.obpAssignedNocDept);
       this.getNocStatus = res?.data.obpAssignedNocDept;
      });
    }, 500);
   
  }
  getOldGenID(reqGenID: any) {
    let request = `?buildingPlanReqDetailGenId=${reqGenID}`
    try {
      this.mcdService.getServe(API_PATH.Plinth.plinthDeviationOldGenID + request).subscribe(
        (res: any) => {
          this.isPlinthOldGenId = res?.data[0].parentBuildingPlanReqDetailGenId
          console.log("getOldGenID0099", this.isPlinthOldGenId)
          console.log("getOldGenID0099", this.isPlinthOldGenId)
        }
      );
    } catch (error) {
      this.isPlinthOldGenId = this.reqGenID
      console.log("getOldGenID0099", this.isPlinthOldGenId)
    }
  }
  backToPrevious() {
    this.location.back();
  }
  //API CALL TO SHOW THE VIEW OF RAILWAY FINAL SUBMIT
  viewRailwayData(reqGenID:any){
   let url = "getAllReqDetails?buildingPlanReqDetailGenId="+ reqGenID;
    this.mcdService.viewRailwaySubmitData(url)
    .subscribe(
      (res:any) => {
        setTimeout(() => {
          this.spinerLoader = false;
      }, 2000);
        this.showDynamicData = true; 
       // console.log(res['data']);
        if(res['data'] !== null){
          this.allStoredData = res['data']
          this.obpDepartmentRailwayNocDetails = res['data']['obpDepartmentRailwayNocDetails'];
          //console.log(this.allStoredData);
        }     

      }
    )
  }

  downloadFile(fileName: string, base64: string, contentType: string) {
   // console.log(fileName);
     const linkButton: any = document.createElement('a');
    // console.log('contenttype', contentType);

     linkButton.href = `data:application/${contentType};base64,` + base64;
     //console.log(linkButton);
     linkButton.download = fileName;
     document.body.appendChild(linkButton);
     linkButton.click();
     document.body.removeChild(linkButton);
  }
}
