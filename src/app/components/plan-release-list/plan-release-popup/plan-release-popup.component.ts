import { Component, Inject } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-plan-release-popup',
  templateUrl: './plan-release-popup.component.html',
  styleUrls: ['./plan-release-popup.component.scss']
})



export class PlanReleasePopupComponent {
  displayedColumns: string[] = ['documentType', 'docName', 'date', 'download',];
  apiConstant = API_PATH;
  byLowErrorReport: any;
  scaleReportFile: any;
  fileName: any;
  docByteStream: any;
  storeLetter: any;
  SHOW_DIGITAL_LETTER = false;
  constructor(
    @Inject(MAT_DIALOG_DATA) public modalData: any,
    public dialog: MatDialog,
    private service: McdService,) {

  }
  ngOnInit(){
    this.getViewAllDataSaralOnePlanRelese()
    this.getDigitalLetter()
  }
  getClose() {
    this.dialog?.closeAll();
  }

  getViewAllDataSaralOnePlanRelese() {
    // alert()
  
    let requestData: any = '?genID=' + `${this.modalData.responseData}`;
    this.service
      .getDataService(this.apiConstant.showSaralForm1PlanReleseGen, requestData)
      .subscribe((res: any) => {
        console.log("getPlanReleseDetails==", res)
        console.log("normal", res?.data.status)
        if (res && res?.data) {
         this.byLowErrorReport = res?.data.drawingDetails.reportFile;
          if (this.byLowErrorReport != null) {
            let scaleArr = this.byLowErrorReport.filter((item: any) => {
             // if (item.docFileName.search("_Scale") > -1 && item.docContentType.search("_55")> -1) {
              if(item.docContentType == 'OBP_RULEENGINE_55_PDF'){
                return item;
              }
            })
         
          this.scaleReportFile = scaleArr 
          }
        }
      });


  }

  downloadFileDocUUIDPdf(name: string, uuid: string, contentType: string) {
    const request = {

      "docContentType": "",
      "docName": "",
      "docByteStream": "",
      "docFileName": "",
      "docUUID": uuid,
      "docId": null

    }
    // alert("")
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");

      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream
      a.download = `${name}.${contentType}`
      a.click();
    })
  }

  
  getDigitalLetter() {
    this.service.getServe(API_PATH.downloadLetter + this.modalData.responseData).subscribe((res: any) => {
      this.fileName = res?.docName;
      this.docByteStream = res?.docByteStream;
      this.storeLetter = res
      this.SHOW_DIGITAL_LETTER = true;
      console.log("storeLetter", this.storeLetter)
    })
  }
}
