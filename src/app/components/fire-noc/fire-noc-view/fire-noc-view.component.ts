import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { FireNocPdfGenerationComponent } from '../fire-noc-pdf-generation/fire-noc-pdf-generation.component';
import { PDFDocument } from 'pdf-lib';

@Component({
  selector: 'app-fire-noc-view',
  templateUrl: './fire-noc-view.component.html',
  styleUrls: ['../../../shared-styles/saral-form-one.scss', '../../../shared-styles/saral-form-one.scss', './fire-noc-view.component.scss']
})
export class FireNOCViewComponent {
  // spinerLoader: boolean = true;
  workFlowExtend: boolean = false;
  spinerLoader: boolean = true;
  dfsNocDetails?: any;
  planGenId: any;
  inspectionForm!: FormGroup;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  apiConstant = API_PATH;
  WorkFlowForm!: FormGroup;
  architectLoginId: any;
  isInspection: boolean = true;
  // dfsNocDetails?: any;
  // getNocStatus: any;
  // reqGenID: any;

  // constructor(private mcdService: McdService,
  //   private activatedRoute: ActivatedRoute,
  // ) {
  isApproved: boolean = true;
  @Output() getRegistrationStatus: EventEmitter<any> = new EventEmitter();
  // }
  USER = JSON.parse(localStorage.getItem('userData') || '{}');
  toastr: any;
  pdfConvert: boolean = false;
  @ViewChild(FireNocPdfGenerationComponent) pdfContentComponent!: FireNocPdfGenerationComponent;

  constructor(
    private location: Location,
    private mcdService: McdService,
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private service: McdService,) {
    this.activatedRoute.params.subscribe(params => {
      this.planGenId = params['planGenId'];
    });
  }

  ngOnInit() {
    this.buildInspectionForm();
    this.buildWorkFlowForm();
    this.ownersData(this.planGenId);
    this.applicantData(this.planGenId);
    this.sanctionData(this.planGenId);
    this.fireNocData(this.planGenId);
    this.propertyData(this.planGenId);
    this.establishmentData(this.planGenId);
    this.workFlowData(this.planGenId);
    // this.basementArea(this.planGenId);
    //  this.fireNocStatusData(this.planGenId);
  }

  baseMentDetails: any;
  basementArea(genId: any) {

    let url = API_PATH.fireNOC.getMultipleBasementAreaById;
    let parms = {
      "propertyGenId": genId
    }
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          this.baseMentDetails = res;
          console.log("data we got:   " + this.baseMentDetails);
          this.spinerLoader = false;
          console.log("data we got:   " + this.baseMentDetails);
        }
      )

  }

  buildInspectionForm() {
    this.inspectionForm = this.fb.group({
      inspectionDate: ['', [Validators.required]],
      inspectionDocument: this.documentForm(),
      inspectionPhotograph: this.documentForm(),
      // anyObservation:['',[Validators.required]],
      Remarks: ['', [Validators.required]]
    })
  }



  documentForm() {
    return (this.fb.group({
      docName: ['', [Validators.required]],
      docContentType: ['', [Validators.required]],
      docFileName: ['', [Validators.required]],
      docByteStream: [''],
      docUUID: ['']
    }))
  }
  buildWorkFlowForm() {
    this.WorkFlowForm = this.fb.group({
      remark: ['', [Validators.required]]
    })
  }

  inspectionSubmit() {
    if (this.inspectionForm.invalid) {
      this.fileNotFound = true;
      return
    } else {
      this.fileNotFound = false;
      let url = this.apiConstant.fireNOC.saveInspectionReport;
      let json = {
        "planGenId": this.planGenId,
        "inspectionDate": this.inspectionForm.controls['inspectionDate'].value,
        "remarks": this.inspectionForm.controls['Remarks'].value,
        "createdBy": this.USER?.mcdApplicationUser?.loginId,
        "createdDateTime": new Date(),
        "inspectionDocument": this.inspectionForm.controls['inspectionDocument'].value,
        "inspectionFoto": this.inspectionForm.controls['inspectionPhotograph'].value
      }
      this.mcdService.postService(url, json).subscribe(res => {
        console.log("data response " + res);
        if (res) {
          this.isInspection = false;
          this.isApproved = false
          // this._snackBar.open('Data saved successfully!', 'Success');
        } else {
          this.isInspection = true;
          // this._snackBar.open('There was an error saving data.', 'Error');
        }
      })
    }
  }

  workflowSubmit(buttonActivity: any) {
    let json = {
      "planGenId": this.planGenId,
      "deptLoginId": this.USER?.mcdApplicationUser?.loginId,
      "regUserName": "Architect",
      "regUserLoginId": "CA/1973/00002",
      "buttonActivity": buttonActivity,
      "regType": "Architect",
      "remark": this.WorkFlowForm.controls['remark'].value
    }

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
    let extensions = ['pdf', 'gif', 'jpg', 'jpeg', 'png', 'dwg'];
    var ext = fileData.name.split('.').pop().toLowerCase();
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
      let apiUrl = this.apiConstant.Plinth.byteStreamToUuid;
      this.mcdService.postService(apiUrl, jsonData).subscribe((res: any) => {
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


  // const value = localStorage.getItem('key');
  // console.log(value); // Outputs: 'value'

  // // Retrieving and parsing an object
  // const userJson = localStorage.getItem('user');
  // const user = JSON.parse(userJson);
  // console.log(user); // Outputs: { name: 'John Doe', age: 30 }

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
          this.architectLoginId = this.ownersDetails?.['createdBy'];
          this.architectDetail(this.architectLoginId);
          //this.service.setPaymentType(this.ownersDetails.paymentStatusId)
          this.getRegistrationStatus.emit(this.ownersDetails.paymentStatusId);
          this.architectLoginId = this.ownersDetails?.['createdBy']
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

  sanctionDetails: any;
  sanctionData(genId: any) {
    let url = API_PATH.fireNOC.sanctionsData;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.sanctionDetails = res[0];
          this.spinerLoader = false;
          console.log("data we got:   " + this.sanctionDetails);
        }
      )
  }


  propertyDetails: any;
  propertyData(genId: any) {
    let url = API_PATH.fireNOC.property;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.propertyDetails = res[0];
          this.basementArea(this.propertyDetails.genId)
          this.floorArea(this.propertyDetails.genId)
          console.log("data we got:   " + this.fireNocDetails);
          this.spinerLoader = false;
          console.log("data we got:   " + this.fireNocDetails);
        }
      )
  }

  floorDetails: any;
  floorArea(genId: any) {
    let url = API_PATH.fireNOC.getMultipleFloorWiseArea;
    let parms = {
      "propertyGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.floorDetails = res;


          console.log("data we got:   " + this.fireNocDetails);
          this.spinerLoader = false;
          console.log("data we got:   " + this.fireNocDetails);
        }
      )
  }

  establishmentDetails: any;
  establishmentData(genId: any) {
    let url = API_PATH.fireNOC.establishment;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.establishmentDetails = res[0];
          console.log("establieshment===================>", this.establishmentDetails.dfsGenId)
          this.classRoomArea(this.establishmentDetails.dfsGenId)
          console.log("data we got:   " + this.fireNocDetails);
          this.spinerLoader = false;
          console.log("data we got:   " + this.fireNocDetails);
        }
      )
  }

  classRoomAreaDetail: any;
  classRoomArea(genId: any) {
    console.log("gen id ------------------------------->", genId)
    let url = API_PATH.fireNOC.getFireNocMultipleClassroomArea;
    let parms = {
      "establishmentGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.classRoomAreaDetail = res[0];
          // this.classRoomArea(this.establishmentDetails.planGenId)
          console.log("data we got:   " + this.fireNocDetails);
          this.spinerLoader = false;
          console.log("data we got:   " + this.fireNocDetails);
        }
      )

  }


  fireNocDetails: any;
  fireNocData(genId: any) {
    let url = API_PATH.fireNOC.fireNoc;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.fireNocDetails = res[0];
          console.log("data we got:   " + this.fireNocDetails);
          this.spinerLoader = false;
          console.log("data we got:   " + this.fireNocDetails);
        }
      )
  }

  workFlowExtendable() {
    console.log("event", event)
    this.workFlowExtend = !this.workFlowExtend;
  }


  backToPrevious() {
    this.location.back();
  }

  submitWorkflow(buttonActivity: any) {
    if (this.WorkFlowForm.invalid) {
      return
    } else {
      let json =
      // (this.USER.role.includes("22-30"))?
      // {
      //   "planGenid": this.planGenId,
      //   "assignedNocDeptName": "string",
      //   "statusOfNoc": "string",
      //   "selectedByArchitect": this.architectLoginId,
      //   "selectedByMcdDept": "string",
      //   "createdBy": this.USER?.mcdApplicationUser?.loginId,
      //   "createdDtm": new Date(),
      //   "nocNumber": "string",
      //   "nocDate": "2024-08-22T16:04:16.100Z",
      //   "remarks": this.WorkFlowForm.controls['remark'].value,
      //   "updatedBy": "string",
      //   "updatedDtm": "2024-08-22T16:04:16.100Z",
      //   "provUuidNumber": "string",
      //   "finalUuIdumber": "string",
      //   "nocResponseDate": "2024-08-22T16:04:16.100Z",
      //   "buttonActivity": (buttonActivity=='APPROVE')?"Fresh":"SUBMIT REJECTION"
      // }:
      {
        "planGenId": this.planGenId,
        "deptLoginId": this.USER?.mcdApplicationUser?.loginId,
        "regUserName": "Architect",
        "regUserLoginId": this.architectLoginId,
        "buttonActivity": buttonActivity,
        "regType": "Architect",
        "remark": this.WorkFlowForm.controls['remark'].value
      }
      // let url=(this.USER.role.includes('22-30'))?API_PATH.fireNOC.saveDfsNoc:API_PATH.fireNOC.workflowStart;
      let url = API_PATH.fireNOC.workflowStart;
      this.mcdService.postService(url, json).subscribe((res: any) => {
        console.log('successfull--res', res);
        if (res) {
          if (this.USER.role.includes("22-30")) {
            this.router.navigate(['main/dashboard/fire-noc/fire-noc-dashboard']);

          } else {
            this.router.navigate(['main/department/fire-noc/fire-noc-dashboard']);
          }
        }
        this.spinerLoader = false;
        this.fireNocData = res;
      })
    }
  }
  workFlowHistoryDetails: any;
  workFlowData(genId: any) {
    let url = API_PATH.fireNOC.workFlowHistory;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.mcdService.postService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          this.workFlowHistoryDetails = res;
          this.spinerLoader = false;
        }
      )
  }
  inspectionDetails: any;
  getInspectionDetails() {
    let url = API_PATH.fireNOC.getInspectionDetails;
    this.mcdService.getDService(url, this.planGenId).subscribe(res => {
      this.inspectionDetails = res;
    })
  }
  // f(genId:any){      
  //   this.dfsNocData(`${genId}`);//will call an api

  //   const requestData = {
  //     "buildingPlanReqDetailGenId": `${genId}`,
  //     "departName": "DFS"
  //   }
  //   this.mcdService.postService(API_PATH.Noc.commonNOCApprovedReject, requestData).subscribe((res: any) => {
  //     console.log("DFS-NocApproveRejectFile",res.data); 
  //     this.getNocStatus = res?.data.obpAssignedNocDept;  
  //   });
  // }

  // ngOnInit(){
  //   const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
  //   this.reqGenID = queryParams.params.reqGenID;
  //   this.dfsNocData(this.reqGenID);

  // }

  // dfsNocData(reqGenID: any) {
  //   let url = "viewDFSFormDetails/" + reqGenID;
  //   //console.log(url);
  //   this.mcdService.viewDfsSubmitedData(url)
  //     .subscribe(
  //       (res: any) => {
  //        // console.log(res);
  //         setTimeout(() => {
  //           this.spinerLoader = false;
  //       }, 1000);
  //        this.dfsNocDetails = res?.data;
  //         console.log("data we got:   ",reqGenID, this.dfsNocDetails);
  //       }
  //     )
  // }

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

  showPdfContent = false; // Control visibility
  letterDetails: any
  downloadLetter() {
    this.showPdfContent = true; // Show the component
    this.letterDetails = {
      buildName: this.establishmentDetails.coachingName,
      propAddrs: this.propertyDetails.address1 + ', ' + this.propertyDetails.address2 + ', ' + this.propertyDetails.propertyBlock + ', ' + 'New Delhi',
      applicantNam: this.ownersDetails.firstName + " " + this.ownersDetails.middleName + " " + this.ownersDetails.lastName,
      archName: this.ownersDetails.seName,
      licNo: this.ownersDetails.seLicNo,
      inspectionDate: this.ownersDetails.inspectionDate

    }
    setTimeout(() => {
      this.pdfContentComponent.convetToPDF();
      this.showPdfContent = false;
    }, 100);
  }

  compressedFile: any
  async uploadDSFile(event: any, fileName: any) {
    this.fileSizeValidate = false;
    var fileData = event.target.files[0];
    if (!fileData) {
      this.fileNotFound = true;

      return;
    }
    let extensions = ['pdf', 'gif', 'jpg', 'jpeg', 'png', 'dwg'];
    var ext = fileData.name.split('.').pop().toLowerCase();
    console.log("extensions===", ext);
    if (!extensions.includes(ext)) {
      event.target.value = '';
      this.fileTypeValidate = true;
      this.fileSizeValidate = false;
      console.log('File type is incorrect.');
      return;
    }
    if (fileData.size > 5242880) {
      this.compressedFile = await this.compressPdf(fileData);
    }

    //else{
    let reader = new FileReader();
    reader.readAsDataURL(this.compressedFile);
    var inputValue = ""
    reader.onload = (event: any) => {
      let jsonData =
        ({
          docFileName: this.compressedFile.name.split('.')[0],
          docContentType: this.compressedFile.name.split(".")[1],
          docByteStream: event.target.result.split(',')[1],
          docName: fileName
        })
      let apiUrl = this.apiConstant.Plinth.byteStreamToUuid;
      this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
        let json = {
          docFileName: "letter",
          docContentType: res.docContentType,
          docByteStream: "",
          docUUID: res.docUUID,
          doctype: null,
          date: null,
          type: null,
          planGenId: this.planGenId
        }
        this.saveDocUuid(json)
      });
    };
    //}

  }

  async compressPdf(file: File): Promise<File> {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);

    // Perform basic optimizations
    pdfDoc.setTitle('Compressed PDF');

    const pdfBytes = await pdfDoc.save({ useObjectStreams: false });
    return new File([pdfBytes], file.name, { type: 'application/pdf' });
  }

  saveDocUuid(jsonData: any) {

    const apiUrl = API_PATH.fireNOC.saveFileDocs;
    this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
      this.router.navigate(['main/dashboard/fire-noc/fire-noc-dashboard']);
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

  archDetail:any
  archName:any
  architectDetail(licenceNo:any){
    let requestData: any = '?licenceNo=' + licenceNo;
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data;
        this.archDetail = res.data
        this.archName = (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName)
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
