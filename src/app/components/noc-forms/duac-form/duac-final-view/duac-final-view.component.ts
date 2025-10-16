import { Component,OnInit } from '@angular/core';
import {McdService} from 'src/app/services/mcd.service';
import { ActivatedRoute, Router } from '@angular/router'; 
import { Location } from '@angular/common';
import { API_PATH } from 'src/app/utility/reference/api-constant';
@Component({
  selector: 'app-duac-final-view',
  templateUrl: './duac-final-view.component.html',
  styleUrls: ['./duac-final-view.component.scss']
})
export class DuacFinalViewComponent {
  status = "NOC Submitted";
  allStoredData: any;  
  requestId: any;
  spinerLoader: boolean = true;
  hideBackBtn: boolean = true;
  getNocStatus:any
  isPlinthOldGenId: any;
  reqGenID:any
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
      if (this.isPlinthStatus) {
        this.getOldGenID(this.reqGenID)
      } else {
        console.log("this is plint", this.isPlinthStatus)
      }
      console.log("hello TEam", this.isPlinthStatus)
    });


    setTimeout(() => {      
      this.viewDUACcData(`${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`);
      const requestData = {
        "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`,
        "departName": "DUAC"
      }
      this.mcdService.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
        console.log("DUAC-NocApproveRejectFile",res.data);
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
   // console.log("Hello");
    this.location.back();
  }

  viewDUACcData(reqGenID:any){
    
    let url = "getAllReqDetails?buildingPlanReqDetailGenId=" + reqGenID;
    this.mcdService.viewDUACSubmitData(url)
      .subscribe(
        (res: any) => {
         // console.log(res);
          setTimeout(() => {
            this.spinerLoader = false;
        }, 1000);
         
          this.allStoredData = res['data'];
         // console.log(this.allStoredData);   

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
