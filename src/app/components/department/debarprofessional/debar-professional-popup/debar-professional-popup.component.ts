import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';


@Component({
  selector: 'app-debar-professional-popup',
  templateUrl: './debar-professional-popup.component.html',
  styleUrls: ['./debar-professional-popup.component.scss']
})
export class DebarProfessionalPopupComponent {
  displayedColumns: string[] = ['documentType', 'docName', 'date', 'download',];
  apiConstant = API_PATH;
  byLowErrorReport: any;
  scaleReportFile: any;
  fileName: any;
  docByteStream: any;
  storeLetter: any;
  SHOW_DIGITAL_LETTER = false;
  spinerLoader: boolean = false;
  reports: any;
  fileNotFound: boolean = false;
  revokeForm!: FormGroup;
  fileTypeValidate: boolean = false;
  fileSizeValidate: boolean = false;
  // debarForm: FormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public modalData: any,
    private fb: FormBuilder,
    public dialog: MatDialog,
    private service: McdService,
    private snackBar: MatSnackBar,
    private router: Router) {

  }
  ngOnInit(){
    this.getViewAllDataSaralOnePlanRelese()
    this.getDigitalLetter()
    this.buildRevokeForm()
  }
  getClose() {
    this.dialog?.closeAll();
  }

  documentForm() {
    return (this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: ['']
      }))
  }

  private formatDate(date: Date): string {
    if (!date) return ''; // Handle null or undefined dates
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // Return in YYYY-MM-DD format
}

  debarSubmit(){
    console.log("debar submit date --------------->",this.revokeForm.get('debarEndDate')?.value)
    if (this.revokeForm.invalid) {
      this.fileNotFound = true;
      // console.log("dnjdjdj========="+this.debarForm.value.debaredOrderLetterUUID['docUUID'])
      return
    } else {
      let debarEndDate = this.revokeForm.get('debarEndDate')?.value;

        // Format the date to YYYY-MM-DD
        const formattedDebarEndDate = this.formatDate(debarEndDate);

      let data={
         "name": null,
        "licenceNo": this.revokeForm.value['licenceNo'],
        "zoneId": null,
        "zoneName": null,
        "debarReferenceNo": null,
        "orderDate": null,
        "debarStartDate": null,
        "debarEndDate": formattedDebarEndDate,
        "noOfYrs": null,
        "debaredOrderLetterUUID": this.revokeForm.value['debaredOrderLetterUUID']?.['docUUID'],
        "debarOtherDoc1UUID": null,
        "debarOtherDoc2UUID": null,
        "debarOtherRemarks": null,
        "remark": this.revokeForm.value['debarOtherRemarks']
      }
      // let debarEndDate = this.revokeForm.get('debarEndDate')?.value
      // let modifiedDebarEndDate = debarEndDate.split('T')
      // this.revokeForm.get('debarEndDate')?.setValue(modifiedDebarEndDate[0])
     // let data = this.revokeForm.value

      const url=this.apiConstant.debarProfessional.debarRevokeSubmit;

      this.service.postDebarSubmit(url, data).subscribe((resp: any)=>{
        console.log(JSON.stringify(resp))
        if (resp?.flag === 300) {
          this.openSnackBar('Submission successful!', 'Close');
      }
      });
  }
}

openSnackBar(message: string, action: string) {
   this.snackBar.open(message, action, {
      duration: 6000, // Duration in milliseconds
  });
}

  buildRevokeForm() {
    this.revokeForm = this.fb.group({
      debarOtherRemarks:["",[Validators.required]],
      licenceNo:[],
      debarEndDate:["",[Validators.required]],
      debaredOrderLetterUUID: this.documentForm(),

    })
  }

  getViewAllDataSaralOnePlanRelese() {
    // alert()
    let requestData: any = '?licenceNo=' + `${this.modalData.responseData}`;
    this.service
      .getDataService(this.apiConstant.debarProfessional.debarProfessionalloginData, requestData)
      .subscribe((res: any) => {
        console.log("getPlanReleseDetails==", res.data[0])
        console.log("normal", res?.data.status)
        if (res?.data == null) {
          this.spinerLoader = false;
          return
        } else {
          this.spinerLoader = false;
          let debarStart = res?.data[0]['debarStartDate'].split('T');
          res.data[0]['debarStartDate'] = debarStart[0]
          let debarEnd = res?.data[0]['debarEndDate'].split('T');
          res.data[0]['debarEndDate'] = debarEnd[0]
          this.reports = res?.data[0];
          this.revokeForm.controls['licenceNo']?.setValue(this.reports.loginId);
          console.log("reports----------------->",this.reports)
        }
      });


    console.log("-------------------------------------------------")
  }

  uploadFile(event: any, formNames: any, formControlNames: any, fileName: any) {
    //this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    var fileData = event.target.files[0];
    if (!fileData) {
      this.fileNotFound = true;
      formNames.get([formControlNames]).reset();
      // console.log('file not present');
      return;
    }
    // Checking File Extension is only PDF
    //let extensions = ['pdf', 'PDF'];
    //  let extensions = ['pdf', 'PDF','gif','jpg','jpeg','png'];
    // var ext = fileData.name.split('.').slice(-1)[0];
    let extensions = ['pdf','gif', 'jpg', 'jpeg', 'png'];
    let photoExt = ['gif', 'jpg', 'jpeg', 'png'];
    var ext = fileData.name.split('.').pop().toLowerCase();
    if((fileName=="Photograph")&&!(photoExt.includes(ext))){
      event.target.value = '';
      alert("The file type your're trying to upload is not allowed")
      return
    }
    console.log("extensions===", ext);
    if (!extensions.includes(ext)) {
      event.target.value = '';
      formNames.get([formControlNames]).reset();
      this.fileTypeValidate = true;
      this.fileSizeValidate = false;
      console.log('File type is incorrect.');
      return;
    }
    // Checking File Size of 5 Mb
    if (fileData.size > 5242880) {
      event.target.value = '';
      formNames.get([formControlNames]).reset();
      // this.fileTypeValidate = false;
      this.fileSizeValidate = true;
      console.log('File Size is more than 5 MB');
      return;
    }
  
  
  
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = ""
    reader.onload = (event: any) => {
      let jsonData = 
       ({
        docFileName: fileData.name.split('.')[0],
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        docName: fileName
      })
       let apiUrl=this.apiConstant.Plinth.byteStreamToUuid;
      this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
        setTimeout(() => {
          (formNames.get([formControlNames]).patchValue({
            docFileName: res.docFileName,
            docContentType: res.docContentType,
            docUUID: res.docUUID,
            docName: res.docName
          }))
        }, 500);
  
      });
    };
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