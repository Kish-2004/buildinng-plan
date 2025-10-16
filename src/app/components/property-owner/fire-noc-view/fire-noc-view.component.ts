import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-fire-noc-view',
  templateUrl: './fire-noc-view.component.html',
  styleUrls: ['./fire-noc-view.component.scss']
})
export class FireNocViewComponent {
  spinerLoader: boolean = true;
  planGenId: any;
  architectLoginId: any;
  isInspection: boolean = true;
  isApproved: boolean = true;
  @Output() getRegistrationStatus: EventEmitter<any> = new EventEmitter();
  USER = JSON.parse(localStorage.getItem('userData') || '{}');
  apiConstant = API_PATH;

  constructor(
    private mcdService: McdService,
    private activatedRoute: ActivatedRoute,
    private service: McdService,
    private fb: FormBuilder) {
    this.activatedRoute.params.subscribe(params => {
      this.planGenId = params['id'];
    });
  }

  ngOnInit() {
    this.ownersData(this.planGenId);
    this.applicantData(this.planGenId);
    this.buildArchitectDetailsForm();
    // this.workFlowData(this.planGenId);
    // this.basementArea(this.planGenId);
    //  this.fireNocStatusData(this.planGenId);
  }

  fireNocStatusDetails: any;
  fireNocStatusData(genId: any) {
    let url = API_PATH.fireNOC.fireNocStatus;
    console.log("gen id----------------------------->", genId)
    let parms = {
      "statusId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.fireNocStatusDetails = res[0];
          if ((this.fireNocStatusDetails.dfsStatusDesc == "Fire NOC Inspection Issued" || this.fireNocStatusDetails.dfsStatusDesc == "Fire NOC - DFS Department  Approved") && !this.USER.role.includes('22-6')) {
            this.isInspection = false;
            this.isApproved = true
          }
          console.log("data we got:   " + this.fireNocStatusDetails);
          this.spinerLoader = false;
          console.log("data we got:   " + this.fireNocStatusDetails);
        }
      )
  }

  ownersDetails: any;
  ownersData(genId: any) {
    let url = API_PATH.fireNOC.ownerData;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          const splitdob = res[0].ownerDob.split('T')
          res[0].ownerDob = splitdob[0]
          this.ownersDetails = res[0];
          this.fireNocStatusData(this.ownersDetails?.['status']);
          //this.service.setPaymentType(this.ownersDetails.paymentStatusId)
          // this.getRegistrationStatus.emit(this.ownersDetails.paymentStatusId);
          this.architectLoginId = this.ownersDetails?.['createdBy'];
          this.architectDetail(this.architectLoginId);
          this.buildArchitectDetailsForm();
          this.spinerLoader = false;
          console.log("data we got:   " + this.ownersDetails);
        }
      )
  }

  applicantDetails: any;
  applicantData(genId: any) {
    let url = API_PATH.fireNOC.applicantsData;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.applicantDetails = res[0];
          this.spinerLoader = false;
          console.log("data we got:   " + this.applicantDetails);
        }
      )
  }

  downloadFileDocUUIDPdf(name: string, uuid: string, contentType: string) {
    // alert()
    const request = {

      "docContentType": "",
      "docName": "",
      "docByteStream": "",
      "docFileName": "",
      "docUUID": uuid,
      "docId": null

    }
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");
      // alert("")

      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream
      a.download = `${name}.${contentType}`
      a.click();
    })
  }
  archiectDetailsForm!:FormGroup;
  buildArchitectDetailsForm() {
    this.archiectDetailsForm = this.fb.group({
        architectNo: [''],
        nameArchitect: [''],
        COARegistrationNo: [''],
        mobileNumberArchitect: [''],
        landLineNo:[''],
        emailIdArchitect: [''],
        alternateEmail:[''],
        address:[''],
        regValidMonth:[''],
        regValidYear:[''],
        validation:['']

      })  
  }
  architectDetail(licenceNo:any){
    let requestData: any = '?licenceNo=' + licenceNo;
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data;
        console.log("res.data[0]", res.data);
        this.archiectDetailsForm.patchValue({
          nameArchitect: (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName),
          COARegistrationNo: licenceNo,
          mobileNumberArchitect: Number(data.mobileNo) || 0,
          landLineNo:Number(data.landlineNo) || "NA",
          emailIdArchitect: data.email || "NA",
          alternateEmail:data.alternateEmail || "NA",
          address: data.address || "NA",
          validation:(data.validMonth+"/"+data.validYear) || "NA",
          regValidMonth: data.validMonth || "NA",
          regValidYear: data.validYear || "NA",
        });
      }
    })

  }



  


}
