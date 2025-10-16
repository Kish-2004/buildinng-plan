import { Component, OnInit } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-nat-auth-noc-final-view',
  templateUrl: './nat-auth-noc-final-view.component.html',
  styleUrls: ['./nat-auth-noc-final-view.component.scss']
})
export class NatAuthNocFinalViewComponent {
  natAuthNOCDetails?: any;
  obpDepartmentAsiDetails: any;
  propertyDetails: any;
  requestId: any;
  allStoredData: any;
  state = "New Delhi"
  status = "NOC Submitted";
  getNocStatus: any
  hideBackBtn: boolean = true;
  currenDate = new Date();
  spinerLoader: boolean = true;
  otherSelected: boolean = true;
  reqGenID: any
  isPlinthStatus: boolean = false;
  isPlinthOldGenId: any;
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
      this.viewNatAuthNOCData(`${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`);
      const requestData = {
        "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.reqGenID}`,
        "departName": "ASI"
      }
      this.mcdService.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
        // console.log("ASI-NocApproveRejectFile",res.data);
        this.getNocStatus = res?.data;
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

  viewNatAuthNOCData(reqGenID: any) {
    let url = "getAllNocAsiForm/" + reqGenID;
    this.mcdService.viewASISubmitedData(url)
      .subscribe(
        (res: any) => {
          console.log("ASI=======>>>>>>>>>>>", res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          this.allStoredData = res['data'];

          if (this.allStoredData) {
            // console.log(this.allStoredData);
            this.obpDepartmentAsiDetails = this.allStoredData?.obpDepartmentAsiDetails;
            console.log(this.obpDepartmentAsiDetails?.natureOfWork?.includes('Other'));

            if ((this.obpDepartmentAsiDetails?.natureOfWork?.endsWith('tion'))) {
              this.otherSelected = false;
            }
            //console.log(this.obpDepartmentAsiDetails);   
            // console.log(this.propertyDetails);   
            //  console.log("Heeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeloooooooooooo ---------",allStoredData);
          }

        }
      )
  }

  downloadFile(fileName: string, base64: string, contentType: string) {
    //console.log(fileName);
    const linkButton: any = document.createElement('a');
    // console.log('contenttype', contentType);

    linkButton.href = `data:application/${contentType};base64,` + base64;
    // console.log(linkButton);
    linkButton.download = fileName;
    document.body.appendChild(linkButton);
    linkButton.click();
    document.body.removeChild(linkButton);
  }










}
