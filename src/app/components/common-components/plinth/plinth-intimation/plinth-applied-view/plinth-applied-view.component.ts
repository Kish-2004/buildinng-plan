import { Component} from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
@Component({
  selector: 'app-plinth-applied-view',
  templateUrl: './plinth-applied-view.component.html',
  styleUrls: ['./plinth-applied-view.component.scss', '../../../../..//shared-styles/saral-form-one.scss']
})
export class PlinthAppliedViewComponent {
  // POST : URL : http://localhost:9065/common/plinth/view/inspectionDetails
  spinerLoader: boolean = true;
  requestId: any;
  plinthInspectionViewData: any;



  constructor(private mcdService: McdService,
    private activatedRoute: ActivatedRoute,
    private location: Location) {


  }



  ngOnInit() {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    const reqGenID = queryParams.params.reqGenID;
    this.viewPlinthAppliedcData(reqGenID);

  }

  viewPlinthAppliedcData(reqGenID: any){
    const buildingPlanReqDetailGenId = reqGenID; 
   // console.log("plinthInspectionView",API_PATH.Plinth.plinthInspectionView + `${buildingPlanReqDetailGenId}`);
    //Request url- http://111.93.47.75:9065/common/plinth/viewPlinthDocument?GenId=303455
    // console.log("reqGenIDPlinthApplied",reqGenID);
    this.mcdService.getServe(API_PATH.Plinth.plinthInspectionView + `${buildingPlanReqDetailGenId}`).subscribe((res: any) => {
     if(res){
      this.plinthInspectionViewData = res?.data?.plintDetails;
      //console.log("PlinthInspectionViewData",this.plinthInspectionViewData);
     // this.plinthInspectionViewData = data['plintDetails'];
     }

    });
  }


  downloadFile(name: string, uuid: string) {
    const request = {
      "docUUID": uuid
    }
    this.mcdService.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      var a = document.createElement("a");
      a.href = "data:application/pdf;base64," + res?.data?.docByteStream
      a.download = name + ".pdf"
      a.click();
    })
  }




}
