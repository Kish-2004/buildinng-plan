// Bug: API has dd mm ss
//--------------Imports--------------------
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import {Location} from '@angular/common'
import { environment } from 'src/environments/environment';
import {
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  Form,
  FormControl,
  ValidatorFn,
  AbstractControl,
  MaxLengthValidator,
} from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { MatDialog } from '@angular/material/dialog';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { GalleriaThumbnails } from 'primeng/galleria';
import { MatTable } from '@angular/material/table';
import { VERSION } from '@angular/material/core';
import { CustomValidator } from 'src/app/form/formValidators';

//--------------Interfaces--------------------
interface dropdown {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-air-port-auth-noc',
  templateUrl: './air-port-auth-noc.component.html',
  styleUrls: ['./air-port-auth-noc.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class AirPortAuthNOCComponent implements OnInit {
  //--------------State Variables--------------------

  tncForm!: FormGroup;
  detailForm!: FormGroup;
  uploadForm!: FormGroup;
  userDetails: any;
  apermision!: boolean;
  apermisionDoc!: boolean

  public selectedIndex: number = 0;

  ALLDATASTORE: any = {};
  fileData: any;
  fileConvert: any;
  showTabs: boolean = true;
  apiConstant = API_PATH;
  tncTablecol: string[] = ['sno', 'condition'];
  hideBackBtn: boolean = true;
  tncDisable!: boolean;
  detailDisable!: boolean;
  uploadDisable!: boolean;

  spinerLoader!: boolean;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  isReferBack:string=''
  //@ViewChild(MatTable) table: MatTable<any>;
  version = VERSION;
  //--------------Data Items--------------------
  ALLDATA: any = {};

  tnc: any = [
    {
      sno: 1,
      condition: "I, hereby, confirm that I am the bonafide user of the NOCAS online application. I am aware that only owners/lessee of the land area/    plot /site or their authorized representative can file the online NOC application for height clearance.",
    }, {
      sno: 2,
      condition: "The data provided above is correct to my best knowledge and belief. The site-elevation and site coordinates provided by the applicant    are taken for calculation of the permissible top elevation for the proposed structure. If, however, at any stage it is established that the actual data is different from the one, provided by the applicant, the NOC will become invalid.",
    }, {
      sno: 3,
      condition: "AAI does not seek any confidential data. The data/ information provided by you may be used by AAI and also may be made public as    per the requirements.",
    }, {
      sno: 4,
      condition: "I am fully aware of the purpose of the website and promise to use the online application forms and other contents for the specific    purpose only.",
    }, {
      sno: 5,
      condition: " Day markings & night lighting shall be provided as per the guidelines specified in chapter 6 and appendix 6 of Civil Aviation Requirement Series B Part I Section 4, available on DGCA India website www.dgca.nic.in",
    }, {
      sno: 6,
      condition: "AAI makes no claims, promises, or guarantees about the accuracy, verification of the set-up of user accounts, completeness, or    adequacy of the contents of this website and expressly disclaims liability for errors and omissions in the contents of this website.",
    },

  ]

  //  Following list shall be shown under Terms & Conditions section -



  //--------------Computation Functions--------------------
  print = (data: any) => {
    //console.log(data);
  };
  countTilln = (N: number) => {
    return Array.from({ length: N }, (_, index) => index);
  };
  requestId: any;
  reqGenID: any;

  public set apermisionSet(v: boolean) {
    this.apermision = v;
  }
  public set apermisionDocSet(v: boolean) {
    this.apermisionDoc = v;
  }

  apermisionCng(event: any) {
    if (event.value == 'yes') {
      this.detailForm.addControl('permissionfromAuth', new FormControl('no', [Validators.required]));

      this.apermisionSet = true
    }
    else {
      // this.detailForm.patchValue({
      //   permissionfromAuth: ""
      // })
      this.detailForm.removeControl('permissionfromAuth');
      this.apermisionSet = false
      // this.apermisionDocSet=false
    }
  }

  apermisionDocCng(event: any) {
    //console.log(event);
    if (event.value == 'yes') {
      this.apermisionDocSet = true
    }
    else {
      this.apermisionDocSet = false
    }
  }
  //-----------------------------------------------------------------------------new

  getListValues(form: any, arrList: any): FormArray {
    // console.log((form?.get([arrList]) as FormArray).value);
    return form?.get([arrList]) as FormArray;

  }

  addMoreCordinate(form:any, inputList: string) {
    if ((form.get([inputList]) as FormArray).length === 4) {
      return;
    }
    (form.get([inputList]) as FormArray).push(
      this.latLongElement()
    );
    // console.log('Detail Form', this.detailForm.value);
  }
  removeCordinate(form:any, inputList: string, index: number) {
    (form.get([inputList]) as FormArray).removeAt(index);
    //console.log('Detail Form', this.detailForm.value);
  }


  uploadFile(event:any, form: any, inputList: string, index: number = 0) {
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileNotFound = true;
      console.log('file not present');
      return;
    }
    // console.log(fileData.name);
    // console.log(fileData.name.split(/\.(?=[^\.]+$)/)[1]);
    if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf') {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate = true;
      console.log('Please re-check type');
      return;
    }

    if (fileData.size > 5242880) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileSizeValidate = true;
      console.log('Please re-check file');
      return;
    }
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      inputValue = event.target.result;
      // console.log([fileData.name.split(".")[1], fileData.name.split(".")[0] ,inputValue.slice(28)]); 
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        docByteStream: inputValue.slice(28),
        docFileName: fileData.name,
        docName: fileData.name,
        docContentType: 'pdf',
      })


      // console.log("AAIFormValue", (form.value));

    };
  }




  fileDownload(fileList: string, i: number) {
    var a = document.createElement('a');
    a.href = `data:application/pdf;base64,${(this.uploadForm.get([fileList]) as FormArray).at(
      i
    ).value.docByteStream}`
    a.download =
      `${(this.uploadForm.get([fileList]) as FormArray).at(i).value.docName
      }.pdf` || 'unnamed.pdf';
    a.click();
  }
  addMoreDocument(formName: any, inputList: string) {
    (formName.get([inputList]) as FormArray).push(
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
      })
    );
  }
  addMoreDocumentempty(formName: any, inputList: string) {
    (formName.get([inputList]) as FormArray).push(
      this.fb.group({
        docContentType: this.fb.control(''),
        docFileName: this.fb.control(''),
        docByteStream: this.fb.control(''),
        docName: this.fb.control(''),
      })
    );
  }
  removeDocument(formName: any, inputList: string, index: number) {
    console.log('this.FINAL_FORM ', formName.value);
    (formName.get([inputList]) as FormArray).removeAt(index);
  }



  openfile(file: any) {
    const url = window.URL.createObjectURL(file);
    window.open(url, '__blank');
    //window.open(, '_blank');
  }
  onTabChanged = (event: any) => {
    // console.log(event);
  };

  //---------------------Constructor-------------------
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private location: Location
  ) {
    let userData: any = localStorage.getItem('userData');
    this.userDetails = JSON.parse(userData).mcdApplicationUser.biometricId;
    // console.log(this.userDetails);

  }
  ngOnInit(): void {
    //console.log(this.apiConstant.Noc.saveFormAaiNoc);
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;
    // this.isReferBack=queryParams.params
    this.isReferBack=queryParams.params.referBack
    // console.log("queryParams", this.isReferBack)
    this.buildDetailForm();
    this.buildTncForm();
    this.buildUploadForm();
  }

  //----------------------Build Functions-----------

  buildTncForm() {
    this.tncForm = new FormGroup({
      agree: new FormControl('', [Validators.requiredTrue]),
    });
  }


  latLongElement() {
    return this.fb.group({
      // latitudeSS: this.fb.control('', [
      //   Validators.pattern(/^[0-9]{2,3}\.[0-9]{5,12}$/),
      //   Validators.required,
      //   //CustomValidator.validateCoordinate()
      // ]),
      // longitudeSS: this.fb.control('', [
      //   Validators.pattern(/^[0-9]{2,3}\.[0-9]{5,12}$/),
      //   Validators.required,
      //   // CustomValidator.validateCoordinate()
      // ]),
      latitudeDD: this.fb.control('', [Validators.required]),
      latitudeMM: this.fb.control('', [Validators.required]),
      latitudeSS: this.fb.control('', [Validators.required]),
      longitudeDD: this.fb.control('', [Validators.required]),
      longitudeMM: this.fb.control('', [Validators.required]),
      longitudeSS: this.fb.control('', [Validators.required]),
    })
  }

  get f() {
    return this.uploadForm.controls;
  }
  buildDetailForm() {
    this.detailForm = new FormGroup({
      cordinate: this.fb.array([
        this.latLongElement(),
        this.latLongElement(),
        this.latLongElement()
      ], [Validators.minLength(3), CustomValidator.validateArray2()]),
      elevation: new FormControl('', [
        //Validators.pattern(/^\d{1,}(\.\d{0,3})?$/),
        Validators.pattern(/^(?!0+(?:\.0+)?$)(?=.*\d)\d{0,5}(?:\.\d{2,3})?$/),
        Validators.required
      ]),
      buildingHeight: new FormControl('', [
        //Validators.pattern(/^\d{1,}(\.\d{0,3})?$/),
        Validators.pattern(/^(?!0+(?:\.0+)?$)(?=.*\d)\d{0,5}(?:\.\d{2,3})?$/),
        Validators.required,

      ]),
      onTheMap: new FormControl('no', [Validators.required]),
      lieWithinTheAirport: new FormControl('no', [Validators.required,]),
      // permissionfromAuth: new FormControl('no', [Validators.required]),
    });
  }


  documentForm() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
      }),
    ]);
  }
  documentFormempty() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control(''),
        docFileName: this.fb.control(''),
        docByteStream: this.fb.control(''),
        docName: this.fb.control(''),
      }),
    ]);
  }

  valiReq() {
    return [Validators.required];
  }

  buildUploadForm() {
    this.uploadForm = new FormGroup({
      siteCoordinatesCertificateList: this.documentForm(),
      siteElevationCertificateList: this.documentForm(),
      undertakingForm1AList: this.documentForm(),
      authorizationLetterList: this.documentForm(),
      airportPermissionList: this.documentFormempty(),
      remark: new FormControl('', [Validators.required,Validators.maxLength(280)]),
    });
  }

  //validating function
  appdManageValidaors() {

  }

  //-------------Submit Functions-----------
  nextStep() {
    if (this.selectedIndex < 2) {
      this.selectedIndex = this.selectedIndex + 1;
    }
    // console.log(this.selectedIndex);
  }
  preStep() {
    if (this.selectedIndex > 0) {
      this.selectedIndex = this.selectedIndex - 1;
    }
    // console.log(this.selectedIndex);
  }

  tncFormSubmit() {
    const values = this.tncForm.value
    //this.ALLDATA.monumentName = values.nameOfMonumentin//
    //console.log(values)
    if (this.tncForm.invalid) {
      // this.toaster.showError(this.utility.errorMsg);
    } else {
      this.detailDisable = false;
      this.nextStep()
      //console.log(this.selectedIndex);
    }
  }
  detailFormSubmit() {
    // alert()
    console.log(this.detailForm.value);
    if (this.detailForm.invalid) {
      // this.toaster.showError(this.utility.errorMsg);
    } else {
      this.ALLDATA.aaiStructureDetailsList = this.detailForm['value']['cordinate'];
      this.ALLDATA.siteElevation = this.detailForm['value']['elevation'],
        this.ALLDATA.buildingHeight = this.detailForm['value']['buildingHeight']
      this.ALLDATA.mapIsCorrelatedToSite = this.detailForm['value']['onTheMap'];
      this.ALLDATA.siteLiesWithinAirportPremises = this.detailForm['value']['lieWithinTheAirport'];
      if (this.detailForm['value']['permissionfromAuth'] !== undefined && this.apermision) {
        this.ALLDATA.obtainedPermissionFromAirportAuthority = this.detailForm['value']['permissionfromAuth'] || 'NA';
      }
      this.nextStep();
      //  console.log(this.ALLDATA);
    }
  }
  uploadFormSubmit() {
    if (this.uploadForm.invalid) {
      this.fileNotFound = true;
      return
    }
    this.ALLDATA.buildingPlanReqDetailGenId = this.reqGenID;
    const aaiUploadedDocuments = this.uploadForm.value;
    this.ALLDATA.siteCoordinatesCertificateList = aaiUploadedDocuments.siteCoordinatesCertificateList;
    this.ALLDATA.siteElevationCertificateList = aaiUploadedDocuments.siteElevationCertificateList;
    this.ALLDATA.undertakingForm1AList = aaiUploadedDocuments.undertakingForm1AList;
    this.ALLDATA.authorizationLetterList = aaiUploadedDocuments.authorizationLetterList;
    this.ALLDATA.createdBy = this.userDetails;
    this.ALLDATA.remarks = aaiUploadedDocuments.remark;
    if (this.apermisionDoc) {
      this.ALLDATA.permissionFromAirportOperatorList = aaiUploadedDocuments.airportPermissionList;
    }
    this.nextStep()
    this.uploadForm.disable();
    this.detailForm.disable();
    this.tncForm.disable();
    this.spinerLoader = true
    console.log(this.ALLDATA);
    this.saveDocument()
  }

  // Validation To fill only Numeric Values
  validateNo(e: any): boolean {
    const charCode = e.which ? e.which : e.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57) && charCode != 46) {
      return false
    }
    return true
  }

  //-------------Service Function-------------------

  saveDocument() {

    // console.log("queryParams", this.isReferBack)       
    this.service
      .postService(this.apiConstant.Noc.saveFormAaiNoc, this.ALLDATA)
      .subscribe((data: any) => {
        console.log(data, this.apiConstant.Noc.saveFormAaiNoc);
        const request = {
          "buildingPlanReqDetailGenId": this.reqGenID,
          "buildingPlanReqDetailId": this.requestId,
          aai: 'Y'
        }
        this.service.postService(API_PATH.postNocStatus, request).subscribe((res: any) => {
          console.log("succepostNocStatuspostNocStatusss", res);
          this.spinerLoader = false;
          if(this.isReferBack!='' || this.isReferBack!=null || this.isReferBack!=undefined){
            this.backButton()
          }else{            
            this.router.navigate(['../../saralSanction'], {
              relativeTo: this.activatedRoute,
              queryParams: {
                reqGenID: this.reqGenID,
                reqId: this.requestId
              }
            })
          }

        })
      });
  }

  backButton() {
    this.location.back();
  }
}

