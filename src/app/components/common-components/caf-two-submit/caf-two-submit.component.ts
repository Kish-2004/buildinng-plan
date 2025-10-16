import { Component, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common'
import { CustomValidator } from 'src/app/form/formValidators';
import { MatDialog } from '@angular/material/dialog';
import { LoadingPopupComponent } from '../loading-popup/loading-popup.component';
import { Location } from "@angular/common";
import { FileUploadConvertByteStreamToUUIDService } from 'src/app/services/file-upload-convertByteStreamToUUID.service';
@Component({
  selector: 'app-caf-two-submit',
  templateUrl: './caf-two-submit.component.html',
  styleUrls: ['./caf-two-submit.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class CafTwoSubmitComponent {
  supervision: boolean = true
  architectEng: boolean = true
  structuralEng: boolean = true
  delhiJal: boolean = true
  labourDep: boolean = true
  enterGeo: boolean = true
  buildingPhotos: boolean = true
  FORM_NAME = '';
  FROM_TITLE = '';
  IS_FORM_SUBMITTED = false;
  displayedColumns: string[] = ['position', 'undertakings'];
  city: any[] = [
    { value: 'Central', viewValue: 'Central' },
    { value: 'East', viewValue: 'East' },
    { value: 'New Delhi', viewValue: 'New Delhi' },
    { value: 'North', viewValue: 'North' },
    { value: 'North East', viewValue: 'North East' },
    { value: 'North West', viewValue: 'North West' },
    { value: 'South', viewValue: 'South' },
    { value: 'South West', viewValue: 'South West' },
    { value: 'West', viewValue: 'West' },
    { value: 'Delhi	Union', viewValue: 'Delhi	Union' }
  ];
  month: any[] = [
    { value: "January", viewValue: "January" },
    { value: "February", viewValue: "February" },
    { value: "March", viewValue: "March" },
    { value: "April", viewValue: "April" },
    { value: "May", viewValue: "May" },
    { value: "June", viewValue: "June" },
    { value: "July", viewValue: "July" },
    { value: "August", viewValue: "August" },
    { value: "September", viewValue: "September" },
    { value: "October", viewValue: "October" },
    { value: "November", viewValue: "November" },
    { value: "December", viewValue: "December" }
  ];

  //Tanya Change Start 
   uploadedFiles: (File | null)[] = [];
   //Tanya Change End 

     //<!-- Aman -- Start -->
   uploadedTreePhotographFiles: (File | null)[] = [];
   uploadedTreePhotographOutside: (File | null)[] = [];
   uploadedbuildingPhotographFiles: (File | null)[] = [];
     //<!-- Aman -- End -->

  // userIdProf: any = ['Aadhar Card', 'Voter ID Card', 'Passport', 'Driving Licence']
  // adhaar, voter,passport,dl
  ownershipDocumenttyp = [
    'Perpetual Lease Deed',
    'Lease Deed',
    'Conveyance Deed',
    'Sale Deed',
    'Relinquishment Deed',
    'Gift Deed',
    'Will',
    'Mutation from DDA/L&DO',
    'GPA/SPA',
    'NOC from lessor',
    'Resolution in favour of Signatory',
    'Other',
  ]
  otherDocs = [
    'Front',
    'Rear',
    'Side One',
    'Side Two',
  ]
  numberOfConnectionArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  saral1Loaded = false;
  connectionNumber: boolean = false;
  numberOfConnection: boolean = false;

  apiConstant = API_PATH;
  planType: any = [{ 'id': 1, 'name': 'Fresh' }];
  houseTax = ['A', 'B', 'C', 'D', 'E', 'F']

  selectedIndex: number = 0;
  maxNumberOfTabs: number = 15;

  ownershipDocumentDetailsForm!: FormGroup;
  superVisorDetails!: FormGroup;
  AESDetailsForm!: FormGroup;
  structuraldetails!: FormGroup;
  djbDetails!: FormGroup;
  labourDetails!: FormGroup;
  geoCordinate!: FormGroup;
  buildingPhotographForm!: FormGroup;



  today = new Date();


  startAfterDate45 = new Date(new Date().setDate(this.today.getDate() + 45));  // <--------------------------- dont delete this
  // selectDateAfterOneYEar=this.today.setFullYear(this.today.getFullYear() + 1);
  selectDateAfterOneYEar = this.startAfterDate45.getFullYear() + 1;
  minFromDate!: Date;
  maxFromDate!: Date | null;
  minToDate!: Date | null;
  maxToDate!: Date;
  form!: FormGroup;
  // =======================================

  newYearDate = new Date(new Date().getTime() + (1872 * 24 * 60 * 60 * 1000)); // <-------------------------- dont change this
  spinerLoader: boolean = false
  // =======================================
  // end 2
  @HostListener('window:beforeunload', ['$event'])
  unloadNotification($event: any) {
    $event.returnValue = true;
  }
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public datepipe: DatePipe,
    private dialogRef: MatDialog,
    private location: Location,
    private fileUpload: FileUploadConvertByteStreamToUUIDService

  ) {
    this.minFromDate = new Date(1900, 0, 1);
    this.maxFromDate = new Date();

    this.minToDate = new Date(1900, 0, 1);
    this.maxToDate = new Date();
  }

  architectureDetailsModel!: FormGroup
  listOwnerShipForm!: FormGroup
  saralTwoView: any;
  queryParams: any = this.activatedRoute.snapshot.queryParamMap
  productId = this.queryParams.params.reqId;
  reqGenID = this.queryParams.params.reqGenID
  fetchDataInAPI = this.productId
  FINAL_FORM: any = {
    "buildingPlanReqDetailGenId": this.reqGenID,
    "buildingPlanReqDetailId": "",
    "moduleId": 0,
    "createdBy": ""
  }
  activeUser: any;
  REQ_ID: any;
  ngOnInit(): void {
    console.log("newYearDate", this.newYearDate)
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap
    const productId = queryParams.params.reqGenID;
    const reqGenID = queryParams.params.reqGenID;
    this.REQ_ID = reqGenID;

    this.dialogRef.open(LoadingPopupComponent, { disableClose: true });
    this.FORM_NAME = this.getFormName();
    console.log("FORM_NAMEFORM_NAMEFORM_NAMEFORM_NAME", this.FORM_NAME);

    this.getViewAllDataSaralTwo()
    this.buildArchitectureDetailsModel();
    this.buildownershipDocumentForm();
    this.buildDelhiJalBoardForm();
    this.buildlabourDepartmentDetailsForm();
    this.buildsupervisionIIForm();
    this.buildAESDetailsForm();
    this.buildstructuralEngineerDetailsForm();
    this.buildgeoCordinateDetailsForm();
    this.buildbuildingPhotographForm();

    // this.supervision = false;
    // this.architectEng = false;
    // this.structuralEng = false;
    // this.delhiJal = false;
    // this.labourDep = false;
    // this.enterGeo = false;
    // this.buildingPhotos = false;

    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);


    this.FINAL_FORM.buildingPlanReqDetailGenId = Number(reqGenID);
    this.FINAL_FORM.buildingPlanReqDetailGenId = productId;
    this.FINAL_FORM.createdBy = data.mcdApplicationUser.biometricId;


    this.URLData = productId;
    console.log("this.URLData", this.URLData)
    this.today.setDate(this.today.getDate() + 45)

    this.getViewAllDataSaralOne()
    this.getsuperVisorLicenceNumber()
    this.getSE()

    console.log("urlDAta", this.fetchDataInAPI)
    // active user
    console.log("userData", data);

    let filtertData = data.mcdApplicationUser.biometricId;


    this.getArchitechtureData(filtertData.toLowerCase());
    this.addTreePhotographInside(1)
    this.addTreePhotographOutside()

    // this.addIsTreePhotographInsideFormGroup()
  }
  getViewAllDataSaralTwo() {
    //let requestData: any = '?requestId=' + `${this.URLData.requestID}`;
    console.log("genid -------------------------.>>>>>>>>>>>>>>", this.REQ_ID);


    this.service.getDService(this.apiConstant.showSaralForm2, this.REQ_ID).subscribe((res: any) => {    // ------------------------>     tow slashes are being added

      this.saralTwoView = res.data;
      console.log("sucgetViewAllDataSaralTwogetViewAllDataSaralTwogetViewAllDataSaralTwogetViewAllDataSaralTwocess", res)
      // if (this.saralTwoView.listOwnerShipDocFileDoc.length > 0) {
      if (this.saralTwoView.photoGraphDetails.length > 0) {
        this.router.navigate(['../saralSanction'], {
          relativeTo: this.activatedRoute,
          queryParams: {
            reqGenID: this.reqGenID,
            reqId: this.productId
          }
        })
        this.location.replaceState('../saralSanction')
      }
    })
  }
  downloadFile(fileName: string, base64: string, contentType: string) {
    const a: any = document.createElement('a')
    // a.href =  `data:application/pdf;base64,`+base64;
    console.log("contenttype", contentType);

    a.href = `data:application/${contentType};base64,` + base64;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  downloadFileDocUUID(name: string, uuid: string) {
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
      // a.href = "data:application/base64," + res?.data?.docByteStream
      a.href = "data:application/dwg;base64," + res?.data?.docByteStream
      a.download = name
      a.click();
    })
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


  checkFileType(event: any) {
    var fileData = event.target.files[0];

    if (!fileData) return false;
    if (fileData.type !== 'application/pdf') {
      alert("Incorrect file type.");
      return false;
    }
    if (fileData.size > 15728640) {
      alert("please check the size your file under of 15MB");
      return false;
    }
    return true;
  }



  submitListOwnerShipForm() {
    this.FINAL_FORM.listOwnerShipDocFileDoc = this.listOwnerShipForm.value.listOwnerShipDocFileDoc;
    console.log("listOwnerShipDocFileDoc", this.FINAL_FORM);
    this.nextStep()
    this.supervision = false;
  }

  addOwnerShipDocs() {
    return this.fb.group({
      documentType: ['', [Validators.required]],
      nameOfDocument: [''],
      docName: [''],
      docContentType: [''],
      docFileName: ['',],
      docByteStream: [''],
      docUUID: ['', [Validators.required]],
    })
  }



  buildArchitectureDetailsModel() {
    this.architectureDetailsModel = this.fb.group({
      // individualOwner: this.fb.array([ this.newIndivisualOwnerNew()]),
      // privateCompany : this.fb.array([this.newPvtCompany()]),
      // partnership: this.fb.array([this.newPartnershipProperty()]),
      // otherOwner: this.fb.array([this.newPartnershipProperty()]),
    })
  }

  buildownershipDocumentForm() {
    this.listOwnerShipForm = this.fb.group({
      listOwnerShipDocFileDoc: this.fb.array([this.addOwnerShipDocs()])
    })
  }
  buildsupervisionIIForm() {
    this.superVisorDetails = this.fb.group({
      licenseNum: ['', [Validators.required]],
      supervisorName: [''],
      address: [''],
      suplandLineNum: [''],
      supmobileNum: [''],
      supemailId: [''],
      supalternateEmailId: [''],
      regValidMonth: [''],
      regValidYear: [''],
      buildingPlanReqDetailGenId: this.reqGenID,
      supervisorType: ["SV"]
    });
    (this.superVisorDetails as FormGroup).disable();
    (this.superVisorDetails as FormGroup).get(['licenseNum'])?.enable()
  }
  buildAESDetailsForm() {
    this.AESDetailsForm = this.fb.group({
      licenseNum: [''],
      name: [''],
      address: [''],
      landlineNumber: [''],
      mobile: [''],
      email: [''],
      alternetEmail: [''],
      registrationMonth: [''],
      registrationYear: ['']
    })
  }
  buildstructuralEngineerDetailsForm() {
    this.structuraldetails = this.fb.group({
      licenseNum: ['', [Validators.required]],
      sesupervisorName: [""],
      address: [""],
      sesuplandLineNum: [""],
      sesupmobileNum: [""],
      sesupemailId: [""],
      alternetEmail: [""],
      regValidMonth: [""],
      regValidYear: [""],
      supervisorType: ["SE"]
    })
  }
  buildDelhiJalBoardForm() {
    this.djbDetails = this.fb.group({
      isWaterConnection: ['No', [Validators.required]],
      noOfConn: ['', [Validators.required]],
      connectionNumber: [''],
      appType: ['null'],
      isTree: ['N', [Validators.required]],
      isNoTree: [''],
      isTreePhotographInside: this.fb.array([]),
      isTreephotoGraphOutside: this.fb.array([]),
    })
    console.log("this.djbDetails", this.djbDetails.value);
  }
  buildlabourDepartmentDetailsForm() {
    this.labourDetails = this.fb.group({
      startOfConstructionDate: ['', [Validators.required]],
      endOfConstructionDate: ['', [Validators.required]]
    })
  }
  buildgeoCordinateDetailsForm() {
    this.geoCordinate = this.fb.group({
      cordinates: this.fb.array([
        this.altitudeElement(),
        this.altitudeElement(),
        this.altitudeElement(),
      ], [Validators.minLength(3), CustomValidator.validateArray()]),
      buildingHeight: [0,],
      siteElevation: [0,],
    })
  }

  buildingPhoto() {
    return this.fb.group({
      docName: ["", [Validators.required]],
      docContentType: ["", [Validators.required]],
      docFileName: ["", [Validators.required]],
      docByteStream: [""],
      docUUID: ["", [Validators.required]],
    })
  }
  buildbuildingPhotographForm() {
    this.buildingPhotographForm = this.fb.group({
      photoGraphDetails: this.fb.array([this.buildingPhoto()])
    })
  }

  nextStep() {
    this.selectedIndex += 1;
    console.log(this.selectedIndex);

  }

  previousStep() {
    this.selectedIndex -= 1;
  }


  tabChanged(data: any) {
    this.selectedIndex = data.index;
  }

  newIndivisualOwnerNew() {
    return this.fb.group({
      ownerType: ['individualOwner'],
      photoId: ["photoId"],
      ownerName: ['', [Validators.required]],
      address: ['', [Validators.required]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: [null],
      mobileNum: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      salutation: ['', [Validators.required]],
      emailId: ['', [Validators.required, Validators.email]],
      alternateEmailId: ['', [Validators.email]],
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', [Validators.required]],
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', [Validators.required]],
      })])
    })
  }

  newPvtCompany(): FormGroup {
    return this.fb.group({
      ownerType: ["Private Owner"],
      salutation: ['', [Validators.required]],
      ownerName: ['', [Validators.required]],
      salutation1: ['', [Validators.required]],
      directorName: ['', [Validators.required]],
      companyName: ['', [Validators.required]],
      // salutation2: ['', [Validators.required]],
      signatureAuthority: ['', [Validators.required]],
      "directorsFileId": "directorsFileId",
      "directorsFileName": "directorsFileName",
      "signatureAuthorityFileId": "signatureAuthorityFileId",
      "signatureAuthorityFileName": "signatureAuthorityFileName",
      "signatureAuthorityName": "signatureAuthorityName",
      address: ['', [Validators.required]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: ['', [Validators.pattern(/^\d{10}$/)]],
      mobileNum: ['', [Validators.required]],
      emailId: ['', [Validators.required, Validators.email]],
      alternateEmailId: ['', [Validators.email]],
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', [Validators.required]],

      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', [Validators.required]],
      })]),
      signatoryFile: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', [Validators.required]],
      })
    });
  }


  newPartnershipProperty(): FormGroup {
    return this.fb.group({
      ownerType: ['paternship'],
      ownerName: ['', [Validators.required]],
      address: ['', [Validators.required]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: [null, Validators.pattern(/^\d{10}$/)],
      mobileNum: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      emailId: ['', [Validators.required, Validators.email]],
      alternateEmailId: ['', [Validators.email]],
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', [Validators.required]],
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', [Validators.required]],
      })])
    })
  }

  partnershipPropertyDocuments(): FormGroup {
    return this.fb.group({
      type: null,
      file: null,
      docName: null,
      docContentType: null,
      docFileName: null,
      docByteStream: null,
    });
  }

  newotherOwner(): FormGroup {
    return this.fb.group({
      nameOfOwner: ['', [Validators.required]],
      address: ['', [Validators.required]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landline: ['', [Validators.pattern(/^\d{10}$/)]],
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      alternetEmail: [''],
      uploadPhoto: [''],
      otherDocument: this.fb.array([this.fb.group({
        type: null,
        file: null,
        docName: null,
        docContentType: null,
        docFileName: null,
        docByteStream: null,
      })])
    });
  }

  get ownershipDocuments(): FormArray {
    return this.listOwnerShipForm.get('listOwnerShipDocFileDoc') as FormArray
  }

  // Tanya Start
  // ownershipDocumentDetailsFile(
  //   event: any,
  //   count: number,
  //   formName: any,
  //   formArrayName: string
  // ) {
  //   if (!this.checkFileType(event)) {
  //     event.target.value = '';
  //     return;
  //   }

  //   var fileData = event.target.files[0];
  //   let reader = new FileReader();
  //   reader.readAsDataURL(fileData);
  //   var inputValue = '';
  //   this.spinerLoader = true;
  //   reader.onload = (event: any) => {
  //     let arr = event.target.result.split(',');
  //     // let base64 = arr[arr.length - 1];
  //     // this.OtherFileDownload[count] = event.target.result;

  //     // (formName.get([formArrayName]) as FormArray).at(count).patchValue({
  //     //   "docFileName": fileData.name.split(".")[0],
  //     //   "docContentType": fileData.name.split(".")[1],
  //     //   "docByteStream": base64,
  //     // })
  //     // console.log("---------->", formName.value);
  //     // inputValue = event.target.result;
  //     // console.log(fileData.name.split('.')[1])

  //     this.convertByteStreamToUUID(
  //       fileData,
  //       event,
  //       formName,
  //       formArrayName,
  //       count,
  //       fileData.name.split('.')[1]
  //     );
  //     return;
  //   };
  // }
  ownershipDocumentDetailsFile(
    event: any,
    count: number,
    formName: any,
    formArrayName: string
  ) {
    if (!this.checkFileType(event)) {
      event.target.value = '';
      return;
    }

    const fileData = event.target.files[0];

    //<!-- Aman -- Start -->
    if(formArrayName === 'isTreePhotographInside'){
      if (fileData && fileData.type === 'application/pdf') {
      this.uploadedTreePhotographFiles[count] = fileData; // ✅ Store file for view/delete buttons
      }
    }else if(formArrayName === 'isTreephotoGraphOutside'){
      if (fileData && fileData.type === 'application/pdf') {
      this.uploadedTreePhotographOutside[count] = fileData; // ✅ Store file for view/delete buttons
      }
    }else if (formArrayName === 'photoGraphDetails'){
      this.uploadedbuildingPhotographFiles[count] = fileData; // ✅ Store file for view/delete buttons
    }else{
       if (fileData && fileData.type === 'application/pdf') {
       this.uploadedFiles[count] = fileData; // ✅ Store file for view/delete buttons
      }
    }
    //<!-- Aman -- End -->

    const reader = new FileReader();
    reader.readAsDataURL(fileData);
    this.spinerLoader = true;

    reader.onload = (event: any) => {
      const fileExt = fileData.name.split('.')[1];

      // Call your existing file-to-UUID function
      this.convertByteStreamToUUID(
        fileData,
        event,
        formName,
        formArrayName,
        count,
        fileExt
      );
    };
  }
  // Tanya End here
  convertByteStreamToUUID(fileData: any, event: any, form: any, inputList: string, index: any, docType: any) {
    this.fileUpload.convertByteStreamToUUID(fileData, event, docType).subscribe((res: any) => {
      console.log('responseData======', res.data);
      if (res) {
        (form.get([inputList]) as FormArray)?.at(index).patchValue({
          docFileName: res.data.docFileName,
          docContentType: res.data.docContentType,
          docUUID: res.data.docUUID,
          doctype: docType,
        });
        this.spinerLoader = false
      }
    },
      (error: any) => {
        console.log(error, "your file not upload ")
      })
    // let jsonData = {
    //   docName: "",
    //   docFileName: fileData.name,
    //   docContentType: fileData.name.split(".")[1],
    //   docByteStream: event.target.result.split(',')[1],
    //   // buildingPlanReqDetailGenId: this.reqGenId
    // }
    // // console.log("jsonData", jsonData);
    // this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
    //    console.log("responseData======", res.data);  
    //   if(res){
    //     (form.get([inputList]) as FormArray)?.at(index).patchValue({
    //       "docFileName": res.data.docFileName,
    //       "docContentType": res.data.docContentType,
    //       "docUUID": res.data.docUUID,
    //       "doctype": 'pdf'
    //     })
    //   }
    // });
    //  console.log("Heloooooooo",(form.get([inputList]) as FormArray)?.at(index));
  }

  addReq(index: number): void {
    (this.listOwnerShipForm.get(['listOwnerShipDocFileDoc']) as FormArray).at(index).get(['nameOfDocument'])?.addValidators([Validators.required]);
    (this.listOwnerShipForm.get(['listOwnerShipDocFileDoc']) as FormArray).at(index).get(['nameOfDocument'])?.updateValueAndValidity()
  }

  remReq(index: number) {
    (this.listOwnerShipForm.get(['listOwnerShipDocFileDoc']) as FormArray).at(index).get(['nameOfDocument'])?.clearValidators();
    (this.listOwnerShipForm.get(['listOwnerShipDocFileDoc']) as FormArray).at(index).get(['nameOfDocument'])?.reset();
    (this.listOwnerShipForm.get(['listOwnerShipDocFileDoc']) as FormArray).at(index).get(['nameOfDocument'])?.updateValueAndValidity()

  }
  addOwnershipDocument() {
    this.ownershipDocuments.push(this.addOwnerShipDocs())
  }
  removeOwnershipDocument(data: any) {
    this.ownershipDocuments.removeAt(data);
    this.deleteOwnershipDocumentFile(data);
  }

  //Enter Geo-Cordinate Details
  get atitudeArray(): FormArray {
    return this.geoCordinate.get('cordinates') as FormArray
  }


  altitudeElement() {
    return this.fb.group({
      // latitude: ["", [Validators.required,Validators.pattern(/^\d{0,10}(\.\d{8,})?$/), CustomValidator.validateCoordinate()]],
      // longitude: ["", [Validators.required,Validators.pattern(/^\d{0,10}(\.\d{8,})?$/), CustomValidator.validateCoordinate()]]



      latitude: this.fb.control('', [
        Validators.pattern(/^[0-9]{2,3}\.[0-9]{5,12}$/),
        Validators.required,
        // CustomValidator.validateCoordinate()
      ]),
      longitude: this.fb.control('', [
        // Validators.pattern(/^\d{2,3}(?:\.\d{5,12})?$/),
        Validators.pattern(/^[0-9]{2,3}\.[0-9]{5,12}$/),
        Validators.required,
        // CustomValidator.validateCoordinate()

      ]),
    })
  }

  addAtitudeRow() {
    this.atitudeArray.push(this.altitudeElement())
  }
  removeaddAtitudeRow(data: any) {
    this.atitudeArray.removeAt(data)
  }


  get buildingPhotographDocument(): FormArray {
    return this.buildingPhotographForm.get('photoGraphDetails') as FormArray
  }
  addbuildingPhotograph(formArrayNames: any) {
    formArrayNames.push(this.buildingPhoto())
  }

  //<!-- Aman -- Start -->
  removebuildingPhotograph(formArrayNames: any, count: any) {
    formArrayNames.removeAt(count)
    this.deletebuildingPhotograph(count);
  }
  //<!-- Aman -- End -->

  addTreePhotographInside(count: number) {
    console.log(this.djbDetails.value.isTree)
    const treePhotographInside = this.fb.group({
      // docName: ['', Validators.required], // Add validation if needed
      // docFileName: [''],

      docName: '',
      docContentType: null,
      docFileName: null,
      docByteStream: null,
      docUUID: null,
    });
    console.log("isTreeInsideCount add:- ", this.isTreephotoGraphInside.value.length);
    if (this.isTreephotoGraphInside.value.length <= 4) {
      this.isTreephotoGraphInside.push(treePhotographInside);
    } else {
      alert("sorry you don't select above 5 file")
    }
  }
  //<!-- Aman -- Start -->
  removeTreePhotographInside(index: number) {
    console.log("isTreeInsideCount remove:- ", this.isTreephotoGraphInside.value.length);
    this.isTreephotoGraphInside.removeAt(index);
    this.deleteTreePhotographDocumentFile(index);
  }
  //<!-- Aman -- End -->

  get isTreephotoGraphInside() {
    return this.djbDetails.get('isTreePhotographInside') as FormArray;
  }


  addTreePhotographOutside() {
    const treephotoGraphOutside = this.fb.group({
      // docName: ['', Validators.required], // Add validation if needed
      // docFileName: [''],

      docName: '',
      docContentType: null,
      docFileName: null,
      docByteStream: null,
      docUUID: null,
    });
    console.log("isTreephotoGraphOutside add:- ", this.isTreephotoGraphOutside.value.length);
    if (this.isTreephotoGraphOutside.value.length <= 4) {
      this.isTreephotoGraphOutside.push(treephotoGraphOutside);
    } else {
      alert("sorry you don't select above 5 file")
    }

  }
  //<!-- Aman -- Start -->
  removeTreePhotographOutside(index: number) {
    console.log("isTreephotoGraphOutside remove:- ", this.isTreephotoGraphOutside.value.length);
    this.isTreephotoGraphOutside.removeAt(index);
    this.deleteTreePhotographDocumentOutside(index);
  }
  //<!-- Aman -- End -->

  get isTreephotoGraphOutside() {
    return this.djbDetails.get('isTreephotoGraphOutside') as FormArray;
  }


  selectDocumentOwnership(index: any) {
    if (this.ownershipDocuments.at(index).value.documentType != "Other") {
      this.remReq(index)
      return false
    }
    this.addReq(index)
    return true
  }



  resetForm(arrList: string) {
    console.log("reseting");

    this.architectureDetailsModel.get([arrList])?.reset();
    while ((this.architectureDetailsModel.get([arrList]) as FormArray)?.length >= 2) {
      (this.architectureDetailsModel.get([arrList]) as FormArray)?.removeAt(0)
    };
  }


  haveConnection(isWaterConnection: any) {

    if (!isWaterConnection) {
      console.log("does not have water connection");

      this.connectionNumber = false;
      this.djbDetails.get(['connectionNumber'])?.clearValidators();
      this.djbDetails.get(['connectionNumber'])?.reset();
      this.djbDetails.get(['noOfConn'])?.setValidators([Validators.required]);
      this.djbDetails.get(['noOfConn'])?.updateValueAndValidity();

      return
    }
    console.log("has water connection");

    this.connectionNumber = true;


    this.djbDetails.get(['noOfConn'])?.clearValidators();
    this.djbDetails.get(['noOfConn'])?.reset();
    this.djbDetails.get(['connectionNumber'])?.setValidators([Validators.required]);
    this.djbDetails.get(['connectionNumber'])?.updateValueAndValidity();
  }

  fileData: any;
  fileConvert: any;
  OtherFileDownload: [] | any = [];

  ownerDetailsIndivisualOwnerDownload(i: number, plan: any) {
    var a = document.createElement("a");
    if (plan == 'BuildingPlan') {
      a.href = this.ownershipDocumentDetailsForm.value.buildingPlan[i].docByteStream
      a.download = `${this.ownershipDocumentDetailsForm.value.buildingPlan[i].docFileName}.${this.ownershipDocumentDetailsForm.value.buildingPlan[i].docContentType}`
    }

    a.click();
  }

  supervisionIIFormSubmit() {
    this.FINAL_FORM.superVisorDetails = this.superVisorDetails.getRawValue()
    console.log("superVisorDetails", this.FINAL_FORM)
    this.nextStep();
    this.architectEng = false;
  }
  AESDetailsSubmit() {
    console.log("AESDetailsForm", this.AESDetailsForm.value)
  }
  architectEngSubmit() {
    this.structuralEng = false;
    this.nextStep();
  }
  structuralEngineerDetailsSubmit() {
    this.FINAL_FORM.structuraldetails = this.structuraldetails.getRawValue()
    console.log("structuraldetails", this.FINAL_FORM)
    this.delhiJal = false;
    this.nextStep();
  }
  inputValue = '1';
  getNumberInputMin(data: any, numberValueLength: number = 20) {
    if (data.target.value.length === 0 || data.target.value.startsWith('00')) {
      this.inputValue = '';
      data.target.value = '';
      return;
    }

    if (parseFloat(data.target.value) <= numberValueLength) {
      this.inputValue = data.target.value;
      this.djbDetails.value.connectionNumber = this.inputValue;
    } else {
      this.djbDetails.value.connectionNumber = this.inputValue;
      this.djbDetails.get(['connectionNumber'])?.setValue(Number(this.inputValue));
    }
  }
  // isFileUploadRequired() {
  //   // return this.djbDetails.get('isTree').value === 'Yes';
  //   return this.djbDetails.value.isTree=='Y';
  // }
  delhiJalBoardSubmit() {
    // console.log("this.isFileUploadRequired()", this.isFileUploadRequired())

    console.log(this.djbDetails.value.isTreePhotographInside[0].docUUID != null)
    console.log(this.djbDetails.value.isTreephotoGraphOutside[0].docUUID != null)
    if(this.djbDetails.value.isTree=='Y'){
      if (this.djbDetails.value.isTreePhotographInside[0].docUUID == null && this.djbDetails.value.isTreephotoGraphOutside[0].docUUID == null) {
        alert("please upload the file")
        return
      }
    }else if(this.djbDetails.value.isTree=='N'){
      if(this.djbDetails.value.isNoTree!=true){
        alert("please click the checkbox of i agree")
        return
      }
      
  
    }
    // console.log(this.djbDetails.value.isTreePhotographInside[0].docContentType!=null)
    // console.log(this.djbDetails.value.isTreePhotographInside.docName!='' || this.djbDetails.value.isTreePhotographInside.docContentType)
    console.log("testing djb form", this.djbDetails)
    this.FINAL_FORM.djbDetails = this.djbDetails.value
    console.log("delhiJalBoardForm", this.FINAL_FORM)
    this.nextStep()
    this.labourDep = false;
  }
  labourDepartmentDetailsSubmit() {

    this.labourDetails.value.startOfConstructionDate = this.datepipe.transform(this.labourDetails.get(['startOfConstructionDate'])?.value, 'dd-MM-yyyy')
    this.labourDetails.value.endOfConstructionDate = this.datepipe.transform(this.labourDetails.get(['endOfConstructionDate'])?.value, 'dd-MM-yyyy')
    this.FINAL_FORM.labourDetails = this.labourDetails.value
    console.log("labourDepartmentDetailsForm", this.FINAL_FORM)
    this.nextStep();
    this.enterGeo = false;
  }
  geoCordinateDetailsSubmit() {
    this.FINAL_FORM.geoCordinate = this.geoCordinate.value
    console.log("geoCordinateDetailsForm", this.FINAL_FORM)
    this.nextStep();
    this.buildingPhotos = false;
  }
  photographSubmit() {
    console.log("this.buildingPhotographForm.value.photoGraphDetails", this.buildingPhotographForm.value.photoGraphDetails)
    this.FINAL_FORM.photoGraphDetails = this.buildingPhotographForm.value.photoGraphDetails
    console.log("photoGraphDetails", this.FINAL_FORM)

    // let requestID = 123456;
    // this.router.navigate(['/main/dashboard/saralBuildingPlan/successFinal', `${requestID}`]);
  }




  URLData: any;
  saralOneView: any;
  byLowErrorReportFile: any;
  byLowErrorReport: any;
  getViewAllDataSaralOne() {
    // http://172.18.1.175:9011/obps/getAllReqDetails
    // this.apiConstant.showSaralForm1
    // genId=303349
    let requestData: any = '?genId=' + `${this.URLData}`;
    console.log("getViewAllDataSaralOne---------", requestData)
    if (this.URLData != null || this.URLData.undefined) {
      this.service.getDataService(this.apiConstant.showSaralForm1Gen, requestData).subscribe((res: any) => {
        this.saralOneView = res.data;
        console.log(this.saralOneView);
        this.byLowErrorReport = res.data.drawingDetails.reportFile;
        if (this.byLowErrorReport != null) {
          console.log("-----------------------------", this.byLowErrorReport)
          let byLowErrorArr = this.byLowErrorReport.filter((item: any) => {
            if (item.docFileName.search("_ByeLawReport") > -1) {
              return item;
            }
          })
          this.byLowErrorReportFile = byLowErrorArr
        }
        // console.log("byLowErrorArr",byLowErrorArr)


        // this.byLowErrorReportIndex=res.data.drawingDetails.reportFile.map(function(e:any) { return e.name; });
        // this.byLowErrorReportIndex = res.data.drawingDetails.reportFile.findIndex((object: {
        //   docContentType: string;
        // }) => {
        //   return object.docContentType === 'OBP_FILETYPE_FOLDER_52_PDF';
        // });
        // alert()
        console.log(" formOne", res.data.drawingDetails.reportFile)
        console.log("saralOneView.workerDetails", this.saralOneView.workerDetails != null)
        if (this.saralOneView.workerDetails != null) {
          this.selectedIndex = 8;
        } else {
          this.selectedIndex = 7;
        }
        this.saral1Loaded = true;

        // this.selectedIndex = 8;
        this.dialogRef.closeAll()
        // alert()
      })
    }
  }
  buildingSubTypeData: any;
  showSubBuildingType(id: any) {
    let request = id;
    this.service.getDService(this.apiConstant.buildingSubType, request).subscribe((res: any) => {
      const result = res.data.filter((obj: { buildingSubTypeId: any; }) => [id].includes(obj.buildingSubTypeId));
      if (res.flag == 200) {
        this.buildingSubTypeData = result[0].buildingSubTypeName;
      }
    })
  }

  superVisorLicenceNumbers: any = [];
  architectLicenceNumberData: object | any = {};
  stuctualLicenceNumberData: object | any = {};
  SENumbers: object | any = {};
  getsuperVisorLicenceNumber() {
    let requestData;
    this.service.getService(this.apiConstant.supervisor2LicenceNo, requestData).subscribe((res: any) => {
      this.superVisorLicenceNumbers = res.data
      if (res.flag == 200) {
      }
    })
  }
  getSE() {
    let requestData;
    this.service.getService(this.apiConstant.SE2LicenceNo, requestData).subscribe((res: any) => {
      this.SENumbers = res.data
      if (res.flag == 200) {
      }
    })
  }

  superVisorLicenceNumber(data: any) {
    let request: any = encodeURIComponent(data)
    let requestData: any = '?licenceNo=' + request;
    console.log("supervisor outer", this.apiConstant.supervisor2LicenceNoshowData, requestData)
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      console.log("supervisor", this.apiConstant.supervisor2LicenceNoshowData, requestData)
      // console.log(res.flag)
      if (res.flag == 200) {
        const data = res.data;
        console.log("res.data[0]", res.data);
        this.superVisorDetails.patchValue({
          supervisorName: data.firstName + " " + data.lastName,
          address: data.address || "NA",
          suplandLineNum: Number(data.landlineNo) || 0,
          supmobileNum: Number(data.mobileNo) || 0,
          supemailId: data.email || "NA",
          supalternateEmailId: data.alternateEmail || "NA",
          regValidMonth: data.validMonth || "NA",
          regValidYear: data.validYear || "NA",
        });

        (this.superVisorDetails as FormGroup).disable();
        (this.superVisorDetails as FormGroup).get(['licenseNum'])?.enable()
        console.log("this.superVisorDetails.", this.superVisorDetails.getRawValue());
      }
    })
  }
  SELicenceNumber(data: any) {
    let request: any = encodeURIComponent(data)
    let requestData: any = '?licenceNo=' + request;
    this.service.getDataService(this.apiConstant.SELicenceData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data

        this.structuraldetails.patchValue({
          sesupervisorName: data.firstName + " " + data.middleName + " " + data.lastName,
          address: data.address,
          sesuplandLineNum: Number(data.landLineNo) || 0,
          sesupmobileNum: Number(data.mobileNo) || 0,
          sesupemailId: data.email || "NA",
          alternetEmail: data.alternateEmail || "NA",
          regValidMonth: data.validMonth || "NA",
          regValidYear: data.validYear || "NA",
        });
        (this.structuraldetails as FormGroup).disable();
        (this.structuraldetails as FormGroup).get(['licenseNum'])?.enable()
        console.log("this.structuraldetails.", this.structuraldetails.getRawValue());
      }
    })
  }
  getArchitechtureData(user: string) {
    let request: any = encodeURIComponent(user)
    console.log("request", request)
    console.log("user", user)
    let requestData: any = '?licenceNo=' + request;
    console.log("get active user data", requestData)
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        this.architectLicenceNumberData = res.data;

        console.log("getArchitechtureDatagetArchitechtureDatagetArchitechtureData", res.data)
        this.AESDetailsForm.patchValue({
          licenseNum: this.architectLicenceNumberData.councilArchRegNo,
          name: this.architectLicenceNumberData.firstName,
          address: this.architectLicenceNumberData.address,
          landlineNumber: this.architectLicenceNumberData.landLineNo,
          mobile: this.architectLicenceNumberData.mobileNo,
          email: this.architectLicenceNumberData.email,
          alternetEmail: this.architectLicenceNumberData.alternateEmail,
          registrationMonth: this.architectLicenceNumberData.validMonth,
          registrationYear: this.architectLicenceNumberData.validYear,
        })
        this.AESDetailsForm.disable();
      }
    })
  }

  FINAL_SUBMIT() {

    this.dialogRef.open(LoadingPopupComponent, { disableClose: true });

    console.log("-----------------submitting entire form----------------");
    console.log("final form before saving----------------------,\n", this.FINAL_FORM);

    var flowObj = {
      "buildingPlanReqDetailGenId": this.reqGenID,
      "loginId": "CA/1997/21432",
      "moduleTypeId": "4"
    }
    this.service.postCaf2(this.apiConstant.saveCaf2, this.FINAL_FORM).subscribe((res: any) => {
      console.log("result", res)
      this.IS_FORM_SUBMITTED = true;

      if (this.FORM_NAME == 'SANCTION') {
        this.service.postService(this.apiConstant.workFlowCaf2, flowObj).subscribe((res: any) => {

          console.log("result WorkFlow", res)
          if (res.flag == 200) {
            this.IS_FORM_SUBMITTED = true;
            console.log("success WorkFlow");
          }
        })
      }

      console.log("success");
      this.router.navigate(['../saralSanction'], {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: this.reqGenID,
          reqId: this.productId
        }
      })
    })
  }


  getFormName() {
    if (this.router.url.includes("saralBuildingPlan")) {
      this.FINAL_FORM.moduleId = 1
      this.FROM_TITLE = 'Saral Scheme Building Plan'
      return 'SARAL'
    } else if (this.router.url.includes("upto500BuildingPlan")) {
      this.FROM_TITLE = 'Upto 500 Scheme Building Plan'
      this.FINAL_FORM.moduleId = 3
      return 'UPTO500'
    } else if (this.router.url.includes("sanctionBuildingPlan")) {
      this.FROM_TITLE = 'Sanction Scheme of Building Plan'
      this.FINAL_FORM.moduleId = 4
      return 'SANCTION'
    }
    return ''
  }

   //<!-- Change -- Aman -- Start -->
   viewDocument(ev: any, uuid: string , docContentType: string): void {
    console.warn("uuid",uuid , "docContentType",docContentType)
     debugger;
     // Prevent the default action
     ev.preventDefault();
   
     let contentType:string='';
     
      //<!-- Change -- Aman -- Start -->
    //  const extension = docContentType;
      // Extract the file extension from docContentType (e.g., 'File-example_PDF_500_kB.pdf' -> 'pdf')
      const extension = docContentType.split('.').pop()?.toLowerCase();
       //<!-- Change -- Aman -- End -->
   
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

    // Tanya Start

  viewOwnershipDocument(index: number) {
    const file = this.uploadedFiles[index];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, '_blank');
    }
  }

  deleteOwnershipDocumentFile(index: number) {
    this.uploadedFiles[index] = null;

    const input = document.getElementById(
      `inputGroupFileLOS${index}`
    ) as HTMLInputElement;
    if (input) input.value = '';
  }
  // Tanya End here

  //<!-- Aman -- Start -->
  viewTreePhotographDocument(index: number) {
    const file = this.uploadedTreePhotographFiles[index];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, '_blank');
    }
  }

  deleteTreePhotographDocumentFile(index: number) {
    this.uploadedTreePhotographFiles[index] = null;

    const input = document.getElementById(
      `inputGroupFileLOS${index}`
    ) as HTMLInputElement;
    if (input) input.value = '';
  }
//<!-- Aman -- End -->

//<!-- Aman -- Start -->
  viewTreePhotographDocumentOutside(index: number) {
    const file = this.uploadedTreePhotographOutside[index];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, '_blank');
    }
  }

  deleteTreePhotographDocumentOutside(index: number) {
    this.uploadedTreePhotographOutside[index] = null;

    const input = document.getElementById(
      `inputGroupFileLOS${index}`
    ) as HTMLInputElement;
    if (input) input.value = '';
  }
//<!-- Aman -- End -->

//<!-- Aman -- Start -->
  viewbuildingPhotograph(index: number) {
    const file = this.uploadedbuildingPhotographFiles[index];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, '_blank');
    }
  }

  deletebuildingPhotograph(index: number) {
    this.uploadedbuildingPhotographFiles[index] = null;

    const input = document.getElementById(
      `inputGroupFileLOS${index}`
    ) as HTMLInputElement;
    if (input) input.value = '';
  }
//<!-- Aman -- End -->
}
