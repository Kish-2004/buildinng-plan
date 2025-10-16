import { Component, EventEmitter, Output} from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-plinth-observation-view',
  templateUrl: './plinth-observation-view.component.html',
  styleUrls: ['./plinth-observation-view.component.scss', '../../../../../shared-styles/saral-form-one.scss']
})
export class PlinthObservationViewComponent {
  // POST : URL : http://localhost:9065/common/plinth/view/inspectionDetails
  @Output() isRequestFound = new EventEmitter<string>();
  spinerLoader: boolean = true;
  requestId: any;
  plinthObservationViewData: any;
  isDeemdSchedular:any;

  constructor(private mcdService: McdService,
    private activatedRoute: ActivatedRoute) {


  }



  ngOnInit() {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    const reqGenID = queryParams.params.reqGenID;
    setTimeout(() => {
      
      this.viewPlinthObservationcData(reqGenID);
    }, 500);

    // this.isDeemdSchedularfun()
  }

  viewPlinthObservationcData(reqGenID: any){
    console.log("viewPlinthObservationcData",API_PATH.Plinth.plinthInspectionView);
    const requestData = {
      "buildingPlanReqGenId": reqGenID,
    }
    console.log("requestData",requestData);
    this.mcdService.postService(API_PATH.Plinth.plinthObservationView, requestData).subscribe((res: any) => {
      console.log("plinthObservationViewData----", res);
        if(res?.inspectionPhotographList!=null){
          this.isDeemdSchedular = res?.inspectionPhotographList[0];
        }
        this.plinthObservationViewData = res;
        this.isRequestFound.emit(res);
    });
  }

  // viewPlinthObservationcData(reqGenID: any) {
  //   // console.log("viewPlinthObservationcData", API_PATH.Plinth.plinthInspectionView);
  //   const requestData = {
  //     "buildingPlanReqGenId": reqGenID,
  //   }
  //   console.log("requestData", requestData);
  //   this.mcdService.postService(API_PATH.Plinth.plinthObservationView, requestData).subscribe(
  //     (res: any) => {
  //       console.log("plinthObservationViewData----", res);
  //       if(res?.inspectionPhotographList!=null){
  //         this.isDeemdSchedular = res?.inspectionPhotographList[0];
  //       }
  //       this.plinthObservationViewData = res;
  //       this.isRequestFound.emit(res);
  //     },
  //     (error) => {
  //       console.error("plinth form 2 view API Error:", error);
  //       // Handle the error here, e.g., show an error message to the user.
  //     }
  //   );
  // }
  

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
