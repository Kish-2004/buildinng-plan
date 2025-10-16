import { Component, Input, OnInit } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
@Component({
  selector: 'app-dmrc-final-submit-view',
  templateUrl: './dmrc-final-submit-view.component.html',
  styleUrls: ['./dmrc-final-submit-view.component.scss']
})
export class DmrcFinalSubmitViewComponent implements OnInit {
  hideBackBtn: boolean = true;
  propertyDetails?: any;
  departmentDmrcDetails?: any
  allStoredData: any;
  status = "NOC Submitted";
  requestId: any;
  reqGenID: any;
  getNocStatus: any
  spinerLoader: boolean = true;
  isPlinthOldGenId: any;
  isPlinthStatus: any;
  constructor(private mcdService: McdService,
    private activatedRoute: ActivatedRoute,
    private location: Location) {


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
      const requestData = {
        "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`,
        "departName": "DMRC"
      }
      this.mcdService.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
        console.log("dmrcNocApproveRejectFile----", res?.data.obpAssignedNocDept);
        this.getNocStatus = res?.data.obpAssignedNocDept;
      });
      this.viewDmrcData(`${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`);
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
  viewDmrcData(reqGenID: any) {
    let url = "getAllReqDetails/" + reqGenID;
    this.mcdService.viewDMRCSubmitData(url)
      .subscribe(
        (res: any) => {
          // console.log(res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          this.allStoredData = res['data'];
          //console.log(this.allStoredData);
          this.propertyDetails = res['data']['propertyDetails'];
          this.departmentDmrcDetails = res['data']['obpDepartmentDmrcDetails'];


        }
      )
  }

  downloadFile(fileName: string, base64: string, contentType: string) {
    console.log(fileName);
    const linkButton: any = document.createElement('a');
    console.log('contenttype', contentType);

    linkButton.href = `data:application/${contentType};base64,` + base64;
    console.log(linkButton);
    linkButton.download = fileName;
    document.body.appendChild(linkButton);
    linkButton.click();
    document.body.removeChild(linkButton);
  }


}
