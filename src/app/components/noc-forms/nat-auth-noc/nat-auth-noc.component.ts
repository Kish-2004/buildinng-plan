//--------------Imports--------------------
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { environment } from 'src/environments/environment';
import { Location } from '@angular/common'
import {
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  Form,
  FormControl,
} from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { MatDialog } from '@angular/material/dialog';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { GalleriaThumbnails } from 'primeng/galleria';
import { MatTable } from '@angular/material/table';
import { VERSION } from '@angular/material/core';
import { DatePipe } from '@angular/common'
//--------------Interfaces--------------------
interface dropdown {
  value: string;
  viewValue: string;
}

export interface documentTable {
  file: any;
  name: string;
  delete: any;
}
export interface layoutTable {
  type: string;
  file: any;
  name: string;
  delete: any;
}
export interface monument {
  asiNocMonumentGenId: number;
  monumentName: string;
  monumentLocation: string;
}
@Component({
  selector: 'app-nat-auth-noc',
  templateUrl: './nat-auth-noc.component.html',
  styleUrls: ['./nat-auth-noc.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class NatAuthNOCComponent implements OnInit {
  //--------------State Variables--------------------

  //disclaimerForm!: FormGroup;
  nearestMonumentForm!: FormGroup;
  siteDistailsForm!: FormGroup;
  uploadDocumentsForm!: FormGroup;
  declarationForm!: FormGroup;
  requestId: any = '';
  reqGenID: any = '';
  otherOwner!: boolean;
  otherNature!: boolean;
  exceptOtherNature!: boolean;
  public selectedIndex: number = 0;
  fileData: any;
  fileConvert: any;
  showTabs: boolean = true;
  apiConstant = API_PATH;
  tableCol: string[] = ['DocumentName', 'View', 'Delete'];
  tableCol2: string[] = ['DocumentType', 'DocumentName', 'View', 'Delete'];
  nearestMonumentDisable!: boolean;
  siteDistailsDisable!: boolean;
  uploadDocumentsDisable!: boolean;
  declarationDisable!: boolean;
  spinerLoader!: boolean;
  userDetails: any;
  fileNotFound: boolean = false;
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  sealOfFirm: boolean = false;
  //@ViewChild(MatTable) table: MatTable<any>;
  version = VERSION;
  //--------------Data Items--------------------
  eleVationDocTable!: documentTable[];
  floorPlanDocTable!: documentTable[];
  signatureDocTable!: documentTable[];
  firmSignatureDocTable!: documentTable[];
  firmDocTable!: documentTable[];
  monumentPhotographDocTable!: documentTable[];
  googleEarthImageDocTable!: documentTable[];
  ownershipDocumentsTable!: documentTable[];
  layoutDocTable!: layoutTable[];
  otherDocTable!: documentTable[];
  firmSealTable!: documentTable[];
  monumentDropDown!: monument[];
  isReferBack: string = '';
  currentDate = new Date();
  propertyOwnerList: dropdown[] = [
    { value: 'Government', viewValue: 'Government' },
    {
      value: 'Public sector undertaking',
      viewValue: 'Public sector undertaking',
    },
    {
      value: 'Private sector undertaking',
      viewValue: 'Private sector undertaking',
    },
    { value: 'Firm', viewValue: 'Firm' },
    { value: 'Other', viewValue: 'Other' },
  ];
  documentsType: dropdown[] = [
    { value: 'Layout', viewValue: 'Layout' },
    { value: 'Drawing', viewValue: 'Drawing file' },
  ];
  disrict: dropdown[] = [
    { value: 'North west Delhi', viewValue: 'North west Delhi' },
    { value: 'North Delhi', viewValue: 'North Delhi' },
    { value: 'North east Delhi', viewValue: 'North east Delhi' },
    { value: 'East Delhi', viewValue: 'East Delhi' },
    { value: 'New Delhi', viewValue: 'New Delhi' },
    { value: 'Central Delhi', viewValue: 'Central Delhi' },
    { value: 'West Delhi', viewValue: 'West Delhi' },
    { value: 'South east Delhi', viewValue: 'South east Delhi' },
    { value: 'South west Delhi', viewValue: 'South west Delhi' },
    { value: 'South Delhi', viewValue: 'South Delhi' },
    { value: 'Shahdara', viewValue: '	Shahdara' },
  ];
  nameOfMonumentin: dropdown[] = [
    { value: 'Municipal corporation', viewValue: 'Municipal corporation' },
    { value: 'Municipalities', viewValue: 'Municipalities' },
    { value: 'Nagar Panchayat', viewValue: 'Nagar Panchayat' },
    { value: 'Village Panchayat', viewValue: 'Village Panchayat' },
  ];
  areaTypes: dropdown[] = [
    { value: 'Municipal corporation', viewValue: 'Municipal corporation' },
    { value: 'Municipalities', viewValue: 'Municipalities' },
    { value: 'Nagar Panchayat', viewValue: 'Nagar Panchayat' },
    { value: 'Village Panchayat', viewValue: 'Village Panchayat' },
  ];
  workNature: dropdown[] = [
    { value: 'Construction', viewValue: 'Construction' },
    { value: 'Reconstruction', viewValue: 'Reconstruction' },
    { value: 'Addition/Alteration', viewValue: 'Addition/Alteration' },
    { value: 'Other', viewValue: 'Other' },
  ];



  ALLDATA: any = {}

  //--------------Computation Functions--------------------

  countTilln = (N: number) => {
    return Array.from({ length: N }, (_, index) => index);
  };

  public set otherOwnerSet(v: boolean) {
    this.otherOwner = v;
  }
  public set otherNatureSet(v: boolean) {
    this.otherNature = v;
  }

  // getFileByteStream = (file: File) => {
  //   const reader = new FileReader();
  //   reader.readAsDataURL(file);
  //   reader.onload = (event: any) => {
  //     return reader.result;
  //   };
  // };

  ownerFieldAppear = () => {
    if (this.nearestMonumentForm.get('propertyOwner')?.value === 'Other')
      this.otherOwnerSet = true;
    else this.otherOwnerSet = false;
  };
  natureFieldAppear = () => {
    if (this.siteDistailsForm.get('natureOfWorkProposed')?.value === 'Construction' || this.siteDistailsForm.get('natureOfWorkProposed')?.value === 'Reconstruction' || this.siteDistailsForm.get('natureOfWorkProposed')?.value === 'Addition/Alteration') {
      this.exceptOtherNature = true;
      this.otherNatureSet = false;
      this.siteDistailsForm.addControl('numberOfStoreys', new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)
      ]));

      this.siteDistailsForm.addControl('floorArea', new FormControl('', [
        Validators.required,
        Validators.maxLength(280),
      ]));

      this.siteDistailsForm.addControl('heightIncluding', new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)
      ]));

      this.siteDistailsForm.addControl('heightExcluding', new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)
      ]));

      this.siteDistailsForm.addControl('basement', new FormControl('', [
        Validators.required,
        Validators.maxLength(280),
      ]));
      this.siteDistailsForm.removeControl('otherNatureOfWorkProposed');
    }
    else if (this.siteDistailsForm.get('natureOfWorkProposed')?.value === 'Other') {
      this.exceptOtherNature = false;
      this.otherNatureSet = true;
      // Remove the additional controls if 'Other' is selected
      this.siteDistailsForm.removeControl('numberOfStoreys');
      this.siteDistailsForm.removeControl('floorArea');
      this.siteDistailsForm.removeControl('heightIncluding');
      this.siteDistailsForm.removeControl('heightExcluding');
      this.siteDistailsForm.removeControl('basement');
      this.siteDistailsForm.addControl('otherNatureOfWorkProposed', new FormControl('', [
        Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]));
    }

    else {
      this.exceptOtherNature = false;
      this.otherNatureSet = false;
    }
  };

  //...............................................imp airportPermissionList
  getListValues(form: string, arrList: any): FormArray {
    if (form == 'uploadDocumentsForm')
      return (this.uploadDocumentsForm?.get([arrList]) as FormArray);
    else if (form == 'declarationForm')
      return (this.declarationForm?.get([arrList]) as FormArray);
    return (this.uploadDocumentsForm?.get([arrList]) as FormArray);
  }
  uploadFile(event: any, inputList: string, index: number = 0, form: string = 'uploadDocumentsForm') {
    // console.log(inputList);
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    if (form == 'uploadDocumentsForm') {
      const fileData = event.target.files[0];
      // console.log((this.uploadDocumentsForm.get([inputList]) as FormArray).at(index));
      //console.log(this.uploadDocumentsForm.get([inputList]));
      if (!fileData) {
        (this.uploadDocumentsForm.get([inputList]) as FormArray).at(index).reset('');
        //  console.log('file not present');
        return;
      }

      if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf') {
        event.target.value = '';
        (this.uploadDocumentsForm.get([inputList]) as FormArray).at(index).reset('');
         this.fileTypeValidate = true;
        console.log('Please re-check type');
        return;
      }

      if (fileData.size > 5242880) {
        event.target.value = '';
        (this.uploadDocumentsForm.get([inputList]) as FormArray).at(index).reset('');
        this.fileSizeValidate = true;
        //alert('Please re-check file');
        return;
      }

      let reader = new FileReader();
      reader.readAsDataURL(fileData);
      var inputValue = '';
      reader.onload = (event: any) => {
        // console.log(event.target.value);
        inputValue = event.target.result;
        if (inputList === "drawingASIList") {
          // console.log("Drawing List Selected");
          (this.uploadDocumentsForm.get([inputList]) as FormArray)?.at(index).patchValue({
            docByteStream: event.target.result.split(',')[1],
            docFileName: fileData.name.split('.')[0],
            docContentType: (this.uploadDocumentsForm.get([inputList]) as FormArray).value[index]['documentType'] + "&" + fileData.name.split('.')[1]
          });
        }
        else {
          // console.log("Other Input Selected");
          (this.uploadDocumentsForm.get([inputList]) as FormArray)?.at(index).patchValue({
            docByteStream:  event.target.result.split(',')[1],
            docFileName: fileData.name.split('.')[0],
            docContentType: fileData.name.split('.')[1]
          });
        }
        // Removing control from Form Control
        let removeFormControl = (this.uploadDocumentsForm.get([inputList]) as FormArray).controls[index];
        (<FormGroup>removeFormControl).removeControl('documentType');

        // console.log('this.ASIForm', this.uploadDocumentsForm.value);
      };
    }
    else if (form == 'declarationForm') {
      const fileData = event.target.files[0];
      if (!fileData) {
        (this.declarationForm.get([inputList]) as FormArray).at(index).reset('');
        //  console.log('file not present');
        return;
      }
     // && fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'dwg'
      if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf') {
        event.target.value = '';
        (this.declarationForm.get([inputList]) as FormArray).at(index).reset('');
         this.fileTypeValidate = true;
        console.log('Please re-check type');
        return;
      }

      if (fileData.size > 5242880) {
        event.target.value = '';
        (this.declarationForm.get([inputList]) as FormArray).at(index).reset('');
        this.fileSizeValidate = true;
        // alert('Please re-check file');
        return;
      }

      let reader = new FileReader();
      reader.readAsDataURL(fileData);
      var inputValue = '';
      reader.onload = (event: any) => {
        inputValue = event.target.result;

        (this.declarationForm.get([inputList]) as FormArray)?.at(index).patchValue({
          docByteStream:  event.target.result.split(',')[1],
          docFileName: fileData.name.split('.')[0],
          docContentType: fileData.name.split('.')[1],
          // docName: fileData.name.split('.')[0],
        });
        //  console.log('this.dmrcForm', this.declarationForm.value);
      };
    }
  }
  fileDownload(fileList: string, i: number, form: string = 'uploadDocumentsForm') {
    var a = document.createElement('a');
    if (form == 'uploadDocumentsForm') {
      a.href = `data:application/pdf;base64,${(this.uploadDocumentsForm.get([fileList]) as FormArray).at(i).value.docByteStream
        }`;
      a.download =
        `${(this.uploadDocumentsForm.get([fileList]) as FormArray).at(i).value.docName
        }.pdf` || 'unnamed.pdf';
    }
    else if (form == 'declarationForm') {
      a.href = `data:application/pdf;base64,${(this.declarationForm.get([fileList]) as FormArray).at(i).value.docByteStream
        }`;
      a.download =
        `${(this.declarationForm.get([fileList]) as FormArray).at(i).value.docName
        }.pdf` || 'unnamed.pdf';
    }
    a.click();
  }
  addMoreDocument(inputList: string, form: string = 'uploadDocumentsForm') {
    if (form == 'uploadDocumentsForm') {
      if (inputList === "drawingASIList") {
        (this.uploadDocumentsForm.get([inputList]) as FormArray).push(
          this.fb.group({
            docContentType: this.fb.control('', this.valiReq()),
            docFileName: this.fb.control('', this.valiReq()),
            docByteStream: this.fb.control('', this.valiReq()),
            docName: this.fb.control('', this.valiReq()),
            documentType: this.fb.control('', this.valiReq()),
          })
        )
      }
      else {
        (this.uploadDocumentsForm.get([inputList]) as FormArray).push(
          this.fb.group({
            docContentType: this.fb.control('', this.valiReq()),
            docFileName: this.fb.control('', this.valiReq()),
            docByteStream: this.fb.control('', this.valiReq()),
            docName: this.fb.control('', this.valiReq()),

          })
        )
      }

      ;
    } else if (form == 'declarationForm') {
      (this.declarationForm.get([inputList]) as FormArray).push(
        this.fb.group({
          docContentType: this.fb.control('', this.valiReq()),
          docFileName: this.fb.control('', this.valiReq()),
          docByteStream: this.fb.control('', this.valiReq()),
          docName: this.fb.control('', this.valiReq()),
        })
      );
    }
  }
  removeDocument(inputList: string, index: number, form: string = 'uploadDocumentsForm') {
    if (form == 'uploadDocumentsForm') {
      // console.log('this.FINAL_FORM ', this.uploadDocumentsForm);
      (this.uploadDocumentsForm.get([inputList]) as FormArray).removeAt(index);
    } else if (form == 'declarationForm') {
      // console.log('this.FINAL_FORM ', this.declarationForm);
      (this.declarationForm.get([inputList]) as FormArray).removeAt(index);
    }
  }

  //...............................................
  onTabChanged = (event: any) => {
    // console.log(event);
  };


  //---old----
  //---------------------Constructor-------------------
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    public datepipe: DatePipe,
    private location: Location
  ) {
    console.log(this.apiConstant.Noc.saveFormAsiNoc);
    let userData: any = localStorage.getItem('userData');
    this.userDetails = JSON.parse(userData).mcdApplicationUser.biometricId;
  }
  ngOnInit(): void {
    // console.log(this.apiConstant.Noc.saveFormAsiNoc);
    //--form builds
    //this.buildDisclaimerForm();
    this.buildNearestMonumentForm();
    this.buildsiteDistailsForm();
    this.buildUploadDocumentsForm();
    this.builddeclarationForm();

    //--set all tab diable
    this.nearestMonumentDisable = true; //true
    this.siteDistailsDisable = true; //true
    this.uploadDocumentsDisable = true; //true
    this.declarationDisable = true; //true
    this.otherOwner = false;
    this.otherNature = false;
    this.spinerLoader = false;

    //--Api funtion calls
    this.getMonumentList();

    //--Doc table initializations
    this.eleVationDocTable = [];
    this.floorPlanDocTable = [];
    this.signatureDocTable = [];
    this.firmSignatureDocTable = [];
    this.firmDocTable = [];
    this.monumentPhotographDocTable = [];
    this.googleEarthImageDocTable = [];
    this.ownershipDocumentsTable = [];
    this.layoutDocTable = [];
    this.otherDocTable = [];
    this.firmSealTable = [];

    const queryParams: any = this.route.snapshot.queryParamMap;
    //console.log(queryParams);
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;
    this.isReferBack = queryParams.params.referBack
  }
  //----------------------Build Functions-----------

  buildNearestMonumentForm() {
    this.nearestMonumentForm = new FormGroup({
      propertyOwner: new FormControl('', [Validators.required]),
      other: new FormControl(''),
      //  nameOfMonumentin: new FormControl('', [Validators.required]),
      nameOfMonumentin: new FormControl('', [Validators.required, Validators.maxLength(1000),]),
      locality: new FormControl('', Validators.required),
      district: new FormControl('', Validators.required),
      state: new FormControl(
        { value: 'Delhi', disabled: true },
        Validators.required
      ),
    });
  }
  buildsiteDistailsForm() {
    this.siteDistailsForm = new FormGroup({
      distanceFromMonument: new FormControl('', [Validators.required, Validators.pattern(/^\d{1,8}(\.\d{0,3})?$/)]),
      distanceFromMonumentProtectedBoundary: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d{1,8}(\.\d{0,3})?$/)
      ]),
      natureOfWorkProposed: new FormControl('', [Validators.required]),
      // otherNatureOfWorkProposed: new FormControl('', [
      //   Validators.maxLength(40),
      // ]),
      // numberOfStoreys: new FormControl('', [
      //   Validators.required,
      //   Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)
      // ]),
      // floorArea: new FormControl('', [
      //   Validators.required,
      //   Validators.maxLength(280),
      // ]),
      // heightIncluding: new FormControl('', [
      //   Validators.required,
      //   Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)
      // ]),
      // heightExcluding: new FormControl('', [
      //   Validators.required,
      //   Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)
      // ]),
      // basement: new FormControl('', [
      //   Validators.required,
      //   Validators.maxLength(280),
      // ]),
      dateOfCommencement: new FormControl('', [Validators.required]),
      durationInYears: new FormControl('', [Validators.required]),
      durationInMonths: new FormControl('', [Validators.required]),

      Nearthemonument: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)
      ]),
      Nearthesite: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)
      ]),

      locatedWithin: new FormControl('', [Validators.required]),
      MasterPlanExists: new FormControl('N', [Validators.required]),
      ConstructionStatus: new FormControl('', [
        Validators.required,
        Validators.maxLength(50),
      ]),
      openspace: new FormControl('', [
        Validators.required,
        Validators.maxLength(200),
      ]),
      roadExists: new FormControl('', [
        Validators.required,
        Validators.maxLength(50),
      ]),
      remarks: new FormControl('', [
        Validators.required,
        Validators.maxLength(200),
      ]),
    });
  }
  documentForm() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control('pdf', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
      }),
    ]);
  }
  valiReq() {
    return [Validators.required];
  }
  buildUploadDocumentsForm() {
    this.uploadDocumentsForm = new FormGroup({
      elevationDocumentsList: this.documentForm(),
      sectionDocumentsList: this.documentForm(),
      typicalFloorPlanDocumentsList: this.documentForm(),
      signatureDocumentList: this.documentForm(),
      headSignatureDocumentsList: this.documentForm(),
      photographDocumentsList: this.documentForm(),
      googleEarthDocumentsList: this.documentForm(),
      ownershipDocumentsList: this.documentForm(),
      anyOtherDocumentsList: this.documentForm(),
      drawingASIList: this.fb.array([
        this.fb.group({
          docContentType: this.fb.control('pdf', this.valiReq()),
          docFileName: this.fb.control('', this.valiReq()),
          docByteStream: this.fb.control('', this.valiReq()),
          docName: this.fb.control('', this.valiReq()),
          documentType: this.fb.control('', this.valiReq()),
        }),
      ])
      //sealOfFirmList: this.documentForm(),
      //asiObpFileDoclist: this.documentForm(),
    });
  }
  builddeclarationForm() {
    this.declarationForm = new FormGroup({
      // declarationUndertaking: new FormControl(true, [Validators.required]),
      declarationUndertaking: new FormControl(true, [Validators.required, Validators.pattern('true')]),
      place: new FormControl({ value: 'New Delhi', disabled: true }, [
        Validators.required,
      ]),
      sealOfFirmList: this.documentForm(),
      contactNo: new FormControl('', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]),
      date: new FormControl({ value: new Date().toLocaleString(), disabled: true }, [
        Validators.required,
      ]),

    });
  }


  //-------------Submit Functions-----------
  nextStep() {
    if (this.selectedIndex < 3) {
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
  // Validation To fill only Numeric Values
  validateNo(e: any): boolean {
    const charCode = e.which ? e.which : e.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57) && charCode != 46) {
      return false
    }
    return true
  }
  nearestMonumentFormSubmit() {
    if (this.nearestMonumentForm.invalid) {
      return;
    } else {
      this.siteDistailsDisable = false;
      this.nextStep();
      // console.log(this.nearestMonumentForm.value);
      // console.log(this.selectedIndex);
    }
  }
  siteDistailsSubmit() {
    console.log(this.siteDistailsForm.value);
    // const svalues = this.siteDistailsForm.value; 
    // this.ALLDATA.monumentDistance = svalues.distanceFromMonument;    
    // this.ALLDATA.wallDistance = svalues.distanceFromMonumentProtectedBoundary; 
    // this.ALLDATA.natureofWork = svalues.natureOfWorkProposed == 'Other' ? svalues.otherNatureOfWorkProposed : svalues.natureOfWorkProposed;

    // this.ALLDATA.numberOfStoreys = svalues.natureOfWorkProposed !== 'Other' ? svalues.numberOfStoreys : "";
    // this.ALLDATA.floorArea = svalues.natureOfWorkProposed !== 'Other' ? svalues.floorArea : "";
    // this.ALLDATA.heightIncluding = svalues.natureOfWorkProposed !== 'Other' ? svalues.heightIncluding : "";
    // this.ALLDATA.heightExcluding =  svalues.natureOfWorkProposed !== 'Other' ? svalues.heightExcluding : "";
    // this.ALLDATA.basement = svalues.natureOfWorkProposed !== 'Other' ? svalues.basement : ""; 

    // this.ALLDATA.commencementDate = this.datepipe.transform(svalues.dateOfCommencement, 'dd-MM-yyyy');
    // this.ALLDATA.commencementDate = svalues.dateOfCommencement;
    // this.ALLDATA.duration = `${svalues.durationInYears} Y ${svalues.durationInMonths} M `;
    // this.ALLDATA.heightNearMonument = svalues.Nearthemonument;
    // this.ALLDATA.heightNearSite = svalues.Nearthesite;
    // this.ALLDATA.location = svalues.locatedWithin;
    // this.ALLDATA.planApproved = svalues.MasterPlanExists;
    // this.ALLDATA.statusOfModernConstructions = svalues.ConstructionStatus;
    // this.ALLDATA.openArea = svalues.openspace;
    // this.ALLDATA.roadExist = svalues.roadExists;
    // this.ALLDATA.remarks = svalues.remarks; 

    console.log(this.ALLDATA);
    if (this.siteDistailsForm.invalid) {
      //console.log(this.siteDistailsForm);
      // this.toaster.showError(this.utility.errorMsg);
    } else {
      this.uploadDocumentsDisable = false;
      this.nextStep();
      // console.log(this.selectedIndex);
    }
  }
  uploadDocumentsSubmit() {

    // console.log(this.uploadDocumentsForm.value);       
    if (this.uploadDocumentsForm.invalid) {
      this.fileNotFound = true;
    } else {
      // Nearest Monument
      const nvalues = this.nearestMonumentForm.value;
      this.ALLDATA.propertyOwnedBy = nvalues.propertyOwner;
      this.ALLDATA.propertyOwnedByOther = nvalues.propertyOwner == 'Other' ? nvalues.other : "";
      this.ALLDATA.monumentName = nvalues.nameOfMonumentin; //
      this.ALLDATA.locality = nvalues.locality;
      this.ALLDATA.district = nvalues.district;
      this.ALLDATA.state = nvalues.state || 'Delhi';

      // Site Dtails Form
      const svalues = this.siteDistailsForm.value;
      this.ALLDATA.monumentDistance = svalues.distanceFromMonument;
      this.ALLDATA.wallDistance = svalues.distanceFromMonumentProtectedBoundary;
      this.ALLDATA.natureofWork = svalues.natureOfWorkProposed == 'Other' ? svalues.otherNatureOfWorkProposed : svalues.natureOfWorkProposed;
      // this.ALLDATA.natureofWork =  svalues.natureOfWorkProposed;
      // this.ALLDATA.natureofWork2 = svalues.natureOfWorkProposed === 'Other' ? svalues.otherNatureOfWorkProposed : "";

      // New Input Added In Site Dtails Form
      this.ALLDATA.numberOfStoreys = svalues.natureOfWorkProposed !== 'Other' ? svalues.numberOfStoreys : "";
      this.ALLDATA.floorArea = svalues.natureOfWorkProposed !== 'Other' ? svalues.floorArea : "";
      this.ALLDATA.heightIncluding = svalues.natureOfWorkProposed !== 'Other' ? svalues.heightIncluding : "";
      this.ALLDATA.heightExcluding = svalues.natureOfWorkProposed !== 'Other' ? svalues.heightExcluding : "";
      this.ALLDATA.basement = svalues.natureOfWorkProposed !== 'Other' ? svalues.basement : "";

      // if(svalues.natureOfWorkProposed !== 'Other'){
      //   this.ALLDATA.numberOfStoreys = svalues.numberOfStoreys;
      //   this.ALLDATA.floorArea =  svalues.floorArea;
      //   this.ALLDATA.heightIncluding =  svalues.heightIncluding;
      //   this.ALLDATA.heightExcluding =  svalues.heightExcluding;
      //   this.ALLDATA.basement = svalues.basement;
      // }           

      this.ALLDATA.commencementDate = this.datepipe.transform(svalues.dateOfCommencement, 'dd-MM-yyyy');
      this.ALLDATA.commencementDate = svalues.dateOfCommencement;
      this.ALLDATA.duration = `${svalues.durationInYears} Y ${svalues.durationInMonths} M `;
      this.ALLDATA.heightNearMonument = svalues.Nearthemonument;
      this.ALLDATA.heightNearSite = svalues.Nearthesite;
      this.ALLDATA.location = svalues.locatedWithin;
      this.ALLDATA.planApproved = svalues.MasterPlanExists;
      this.ALLDATA.statusOfModernConstructions = svalues.ConstructionStatus;
      this.ALLDATA.openArea = svalues.openspace;
      this.ALLDATA.roadExist = svalues.roadExists;
      this.ALLDATA.remarks = svalues.remarks;
      // Upload document form
      const uvalues = this.uploadDocumentsForm.value;
      this.ALLDATA.elevationDocumentsList = uvalues.elevationDocumentsList;
      this.ALLDATA.sectionDocumentsList = uvalues.sectionDocumentsList;
      this.ALLDATA.typicalFloorPlanDocumentsList = uvalues.typicalFloorPlanDocumentsList;
      this.ALLDATA.signatureDocumentList = uvalues.signatureDocumentList;
      this.ALLDATA.headSignatureDocumentsList = uvalues.headSignatureDocumentsList;
      this.ALLDATA.photographDocumentsList = uvalues.photographDocumentsList;
      this.ALLDATA.googleEarthDocumentsList = uvalues.googleEarthDocumentsList;
      this.ALLDATA.ownershipDocumentsList = uvalues.ownershipDocumentsList;
      this.ALLDATA.anyOtherDocumentsList = uvalues.anyOtherDocumentsList;
      this.ALLDATA.drawingASIList = uvalues.drawingASIList;
      // console.log( this.ALLDATA.natureofWork);
      this.declarationDisable = false;
      this.nextStep();
      console.log(this.ALLDATA);
      // console.log(this.selectedIndex);
    }
  }

  declarationSubmit() {
    // console.log(this.declarationForm.value);
    if (this.declarationForm.invalid) {
      if (this.declarationForm.value.declarationUndertaking == false) {
        alert("Please Select the checkbox")
        return;
      }
      this.sealOfFirm = true;
      return
    }
    else {
      const values = this.declarationForm.value;
      this.ALLDATA.declaration = values.declarationUndertaking;
      this.ALLDATA.contactNo = values.contactNo;
      this.ALLDATA.sealOfFirmList = values.sealOfFirmList;
      this.ALLDATA.buildingPlanReqDetailGenId = this.reqGenID;
      this.ALLDATA.createdBy = this.userDetails;

      console.log(this.ALLDATA);
      this.saveDocument();
      this.nextStep();

      // console.log(this.selectedIndex);
    }

  }



  //-------------Service Function-------------------
  getMonumentList() {
    let request = {};
    this.service
      .getService(this.apiConstant.Noc.getMonumnets, request)
      .subscribe((data: any) => {
        // console.log(data, this.apiConstant.Noc.getMonumnets);
        this.monumentDropDown = data;
      });
  }


  saveDocument() {
    this.spinerLoader = true;
    this.declarationForm.disable();
    this.siteDistailsForm.disable();
    this.nearestMonumentForm.disable();
    this.uploadDocumentsForm.disable();
    this.service.postService(this.apiConstant.Noc.saveFormAsiNoc, this.ALLDATA)
      .subscribe((data: any) => {
        // console.log(data, this.apiConstant.Noc.saveFormAsiNoc);
        const request = {
          "buildingPlanReqDetailGenId": this.reqGenID,
          "buildingPlanReqDetailId": this.requestId,
          asi: 'Y'
        }
        this.service.postService(API_PATH.postNocStatus, request).subscribe((res: any) => {
          console.log("succepostNocStatuspostNocStatusss", res);
          this.spinerLoader = false;
          if (this.isReferBack != '' || this.isReferBack != null || this.isReferBack != undefined) {
            this.backButton()
          } else {
            this.router.navigate(['../../saralSanction'], {
              relativeTo: this.route,
              queryParams: {
                reqId: this.requestId,
                reqGenID: this.reqGenID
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

