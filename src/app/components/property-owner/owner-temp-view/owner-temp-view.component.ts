import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-owner-temp-view',
  templateUrl: './owner-temp-view.component.html',
  styleUrls: ['./owner-temp-view.component.scss']
})
export class OwnerTempViewComponent {
ownerTempview:any
  tempId: any;
  archLicenseNo: any;
  archName: any;

constructor(
  private mcdService: McdService,
  private activatedRoute: ActivatedRoute,
  private service: McdService,
  private fb: FormBuilder) {
  this.activatedRoute.params.subscribe(params => {
    this.tempId = params['id'];
  });
}

ngOnInit(){
  this.getOwnerTempViewData()
}

getOwnerTempViewData(){
  let requestData: any = '?tempId=' + this.tempId;

  this.service.getDService(API_PATH.propertyOwner.ownerTempView,requestData).subscribe((res:any)=>{
     this.ownerTempview = res.data
     this.getArchitectDetails()
  })

}

getArchitectDetails(){

  if(this.ownerTempview.individualOwner.length>0){
   let licenceNo = this.ownerTempview.individualOwner[0].updated_by
   this.architectDetail(licenceNo)
  }
  else if(this.ownerTempview.privateCompany.length>0){
    let licenceNo = this.ownerTempview.privateCompany[0].updated_by
   this.architectDetail(licenceNo)
  }
  else if(this.ownerTempview.partnership.length>0){
    let licenceNo = this.ownerTempview.partnership[0].updated_by
    this.architectDetail(licenceNo)
  }
  else if(this.ownerTempview.otherOwner.length>0){
    let licenceNo = this.ownerTempview.otherOwner[0].updated_by
    this.architectDetail(licenceNo)
  }
  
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
archdata :any
architectDetail(licenceNo:any){
  let requestData: any = '?licenceNo=' + licenceNo;
  this.archLicenseNo = licenceNo
  this.service.getDataService(API_PATH.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
    if (res.flag == 200) {
      const data = res.data;
      this.archdata = data
      this.archName = data.firstName + " " +  data.middleName + " " + data.lastName
      console.log("res.data[0]", res.data);
      // this.archiectDetailsForm.patchValue({
      //   nameArchitect: (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName),
      //   COARegistrationNo: licenceNo.value[0],
      //   mobileNumberArchitect: Number(data.mobileNo) || 0,
      //   landLineNo:Number(data.landlineNo) || "NA",
      //   emailIdArchitect: data.email || "NA",
      //   alternateEmail:data.alternateEmail || "NA",
      //   address: data.address || "NA",
      //   validation:(data.validMonth+"/"+data.validYear) || "NA",
      //   regValidMonth: data.validMonth || "NA",
      //   regValidYear: data.validYear || "NA",
      // });

      // (this.superVisorDetails as FormGroup).disable();
      // (this.superVisorDetails as FormGroup).get(['licenseNum'])?.enable()
      // console.log("this.superVisorDetails.", this.superVisorDetails.getRawValue());
    }
  })

}

//<!-- Change -- Aman -- Start -->
viewDocument(ev: any, uuid: string , docContentType: string): void {
  debugger;
  // Prevent the default action
  ev.preventDefault();

  let contentType:string='';
  
  const extension = docContentType;
  // const extension = docFileName.split('.').pop()?.toLowerCase();

  switch (extension) {
      case 'pdf':
          contentType = 'application/pdf';
          break;
      case 'jpeg':
      case 'jpg':
          contentType = 'image/jpeg';
          break;
      default:
          contentType = 'application/octet-stream'; // Default fallback type if unknown
          break;
  }

  // Request object to fetch the file details
  const request = {
      "docContentType": contentType,
      "docName": name,
      "docByteStream": "",
      "docFileName": name,
      "docUUID": uuid,
      "docId": null
  };

  // Call the service to get the file data using UUID
  this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
    console.log("API response: ", res);

    // Extract the base64 byte stream from the response
    const byteStream = res?.data?.docByteStream;

    if (byteStream) {
      // Convert the base64 byte stream into a Blob object
      debugger;
      let fileBlob = new Blob;
      if(contentType === "application/pdf"){
        
        fileBlob = new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'application/pdf' });
      }
      else if(contentType === "image/jpeg"){
        fileBlob =new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'image/jpeg' });
      }


      // Create a URL for the Blob
      const fileUrl = URL.createObjectURL(fileBlob);

      // Open the PDF in a new tab
      window.open(fileUrl, '_blank');
    } else {
      // Handle the case where no data was received
      console.error("No file data received or the file could not be found.");
    }
  }, (err) => {
    // Handle any errors that may occur during the API request
    console.error("Error fetching the PanCard document: ", err);
  });
}
//<!-- Change -- Aman -- End -->
}
