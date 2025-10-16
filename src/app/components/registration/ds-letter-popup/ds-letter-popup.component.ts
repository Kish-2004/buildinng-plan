import { Component, Inject } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-ds-letter-popup',
  templateUrl: './ds-letter-popup.component.html',
  styleUrls: ['./ds-letter-popup.component.scss']
})
export class DsLetterPopupComponent {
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
    // this.getViewAllDataSaralOnePlanRelese()
     this.getDigitalLetter()
  }
  getClose() {
    this.dialog?.closeAll();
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

    let requestData: any = '?requestId=' + this.modalData.genId;
    this.service.getDataService(API_PATH.Registration.getDSDetailsByRequestID,requestData).subscribe((res: any) => {
      this.scaleReportFile = res.data
      this.fileName = res?.docName;
      this.docByteStream = res?.docByteStream;
      this.storeLetter = res
      this.SHOW_DIGITAL_LETTER = true;
      console.log("storeLetter", this.storeLetter)
    })
  }
}
