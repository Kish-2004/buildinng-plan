import { Component, OnInit } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-cif-final-view',
  templateUrl: './cif-final-view.component.html',
  styleUrls: ['./cif-final-view.component.scss']
})
export class CifFinalViewComponent {
  hideBackBtn: boolean = true;
  cifNocDetails?: any;
  requestId: any;
  spinerLoader: boolean = true;
  status = "NOC Submitted";
  getNocStatus: any;
  reqGenID: any;
  isPlinthOldGenId: any;
  isPlinthStatus:boolean=false;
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
        this.f(this.reqGenID)
      }
    });
    /*setTimeout(() => {      
      this.cifNocData(`${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`);
  
      const requestData = {
        "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`,
        "departName": "DJB"
      }
      this.mcdService.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
        console.log("DJB-NocApproveRejectFile",res.data); 
        this.getNocStatus = res?.data.obpAssignedNocDept;  
      });
    }, 1000);*/
}

  f(genId:any){      
    this.cifNocData(`${genId}`);//will call an api

    const requestData = {
      "buildingPlanReqDetailGenId": `${genId}`,
      "departName": "CIF"
    }
    this.mcdService.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
      console.log("CIF-NocApproveRejectFile",res.data); 
      this.getNocStatus = res?.data.obpAssignedNocDept;  
    });
  }

  getOldGenID(reqGenID: any) {
    let request = `?buildingPlanReqDetailGenId=${reqGenID}`
    try {
      this.mcdService.getServe(API_PATH.Plinth.plinthDeviationOldGenID + request).subscribe(
        (res: any) => {
          this.isPlinthOldGenId = res?.data[0].parentBuildingPlanReqDetailGenId
          console.log("getOldGenID0099", this.isPlinthOldGenId)
          console.log("getOldGenID0099", this.isPlinthOldGenId)
          this.f(this.isPlinthOldGenId);
        }
      );
    } catch (error) {
      this.isPlinthOldGenId = this.reqGenID
      console.log("getOldGenID0099", this.isPlinthOldGenId)
    }
  }

  cifNocData(reqGenID: any) {
    let url = "viewCIFFormDetails/" + reqGenID;
    //console.log(url);
    this.mcdService.viewCifSubmitedData(url)
      .subscribe(
        (res: any) => {
         // console.log(res);
          setTimeout(() => {
            this.spinerLoader = false;
        }, 1000);
         this.cifNocDetails = res?.data;
          console.log(this.cifNocDetails);
        }
      )
  }

  downloadFile(fileName: string, docUUID: string, contentType: string) {
    console.log(fileName);
   
    let docUUIDObj = {
      "docContentType": null,
      "docName": null,
      "docByteStream": null,
      "docFileName": null,
      "docUUID": docUUID,
      "docId": null

    }
    this.mcdService.getUuidtoDocService(API_PATH.getUUIDFileDocStreem,docUUIDObj)
    .subscribe(
      (res: any) => {
        console.log(res)
        const linkButton: any = document.createElement('a');
        // console.log('contenttype', contentType);
         linkButton.href = `data:application/${contentType};base64,` + res.data.docByteStream;
         //console.log(linkButton);
         linkButton.download = fileName;
         document.body.appendChild(linkButton);
         linkButton.click();
         document.body.removeChild(linkButton);
      }
    )
  }

  backToPrevious() {
    this.location.back();
  }
}
