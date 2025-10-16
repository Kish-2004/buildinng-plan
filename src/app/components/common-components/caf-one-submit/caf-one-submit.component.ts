import { Component, SimpleChange } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { MatDialog } from '@angular/material/dialog';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { DatePipe } from '@angular/common'
import { NavigationExtras, Router } from '@angular/router';
import { SARALJSON } from 'src/app/CONSTANTS/cosntant';
import { NotifyRoadModalPopupComponent } from '../../dashboard/notify-road-modal-popup/notify-road-modal-popup.component';
import { CustomValidator } from 'src/app/form/formValidators';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-caf-one-submit',
  templateUrl: './caf-one-submit.component.html',
  styleUrls: ['./caf-one-submit.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class CafOneSubmitComponent {

  FROM_TITLE = ''
  FORM_NAME = "";
  ROUTES: any = {
    'SARAL': 'saralBuildingPlan',
    'UPTO500': 'upto500BuildingPlan',
    'SANCTION': 'sanctionBuildingPlan'
  }
  displayedColumns: string[] = ['position', 'undertakings'];
  clickedRows = new Set<any>();
  displayedColumns1: string[] = ['position', 'data'];
  dataSource = [
    { position: 1, data: 'Photograph of Owner(s) and Ownership documents in PDF format only (15mb)' },
    { position: 2, data: 'Email and mobile number of all the Owners' },
    { position: 3, data: 'Supervision II and Structural Engineer Details' },
    { position: 4, data: 'Building Plan and Layout Plan in dwg format prepared using MCD tool only.' },
    {
      position: 5,
      data: 'Please use updated. vlx and. mnu to create building plans',
    },
  ];
  OWNER_TYPES: any = {
    "individualOwner": false,
    "privateCompony": false,
    "partnership": false,
    "otherOwner": false,
  };

  /** userIdProf: any = {
    'Aadhar Card': 'adhaar',
    'Voter ID Card': 'voter',
    'Passport': 'passport',
    'Driving Licence': 'dl'
  } */

  // userIdProf: any[] = [
  //   {
  //     key: 'Aadhar Card',
  //     value: 'adhaar',
  //     parentIndex: 0,
  //     isDisabled: false
  //   },
  //   {
  //     key: 'Voter ID Card',
  //     value: 'voter',
  //     parentIndex: 0,
  //     isDisabled: false // Set this to true to disable the option
  //   },
  //   {
  //     key: 'Passport',
  //     value: 'passport',
  //     parentIndex: 0,
  //     isDisabled: false
  //   },
  //   {
  //     key: 'Driving Licence',
  //     value: 'dl',
  //     parentIndex: 0,
  //     isDisabled: false
  //   },
  // ];

  salutation: any = ['Mr.', 'Ms.', 'Miss.', 'M/S.', 'Mrs.']
  namesOfRoad: any;
  cornerPlotdataMin: boolean = true;
  cornerPlotdataMax: boolean = false;
  cornerPlotNumber: number = 105;
  underRoadWidening: boolean = false;

  apiConstant = API_PATH;
  planType: any = [{ id: 1, name: 'Fresh' }];
  buildingType: any = [];
  buildingSubTypes: any = [];
  underTackingData: any = [];
  zoneData: any = [];
  districtData: any = [];
  wardData: any = [];
  colonyData: any = [];
  houseTax = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  architectureDetailsModel!: FormGroup

  planDetailForm!: FormGroup;
  planDetailShow: boolean = false;
  showUndertaking: boolean = false;

  undertakingForm!: FormGroup;
  ChecklistForm!: FormGroup;
  showTabs: boolean = true;
  spinerLoader: boolean = false;

  propertyDetailForm!: FormGroup;
  siteLocationForm!: FormGroup;

  areaDetailsForm!: FormGroup;
  floorWiseForm!: FormGroup;
  proposedVital!: FormGroup;
  labourDepartmentForm!: FormGroup;
  attechmentDocument!: FormGroup;

  selectedIndex: number = 0;
  areaDetails = true;
  underTackingDetails = true;
  planDetailss = true;
  propertyDetails = true;
  ownerDetails = true;
  floorWiseArea = true;
  pvcdetail = true;
  labourDetails = true;
  labourDetailsTab = false;
  attachedDrwing = true;
  attechDrowningLabelName: string = '9. Attach Drawing/PDF'
  submitImpNot = [
    "A/E/S need to select proper VLX and MNU As per building type and building subtype.",
    "A/E/S need to change layer colour from Red to other any color Red colour is used for only text.",
    "A/E/S must avoid copy and paste for Door and Window schedule.",
    "A/E/S must avoid images for MALBA Certificate, Water Harvesting, Area Chat, Notes and Structure Stability Certificate.",
    "Text should be marked on all the 4 sides of the boundaries as per condition.",
    "All the sectional info should be drawn inside MCD_Section.",
    "Balcony should be taken according to by-laws and must avoid red color for Layer.",
    "A/E/S must avoid owner and self-signature in DWG File.",
    "Before final saving Drawing file, please remove all unwanted line and section outer side of sheet.",
    "A/E/S must avoid external ref within the DWG File.",
  ]
  floorWiseAreaSum = {
    PBA: 0,
    AFAR: 0,
    NFAR: 0,
    TFAR: 0,
  };
  plotAreaValidation: boolean = false
  plotAreaValue: number = 0;
  docFileCount: number = 0;
  userIdProf: any;
  runtimeVariables: { [key: number]: any } = {};
  runtimeVariablesPvt: { [key: number]: any } = {};
  runtimeVariablesPartner: { [key: number]: any } = {};
  runtimeVariablesOther: { [key: number]: any } = {};
  alertMessage: any;
  fallsOnNotifiedRoadTRowInput:boolean=false;
  basementBuiltUpArea: any;
  stiltBuiltUpArea: any;
  floorBuiltUpArea: any;
  tarraceBuiltUpArea: any;
  ownerTempview: any;
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog,
    private router: Router,
    public datepipe: DatePipe,
  ) {

  }


  generateUserIdProf(): any {
    // Generate the data dynamically here based on your requirements
    return [
      {
        key: 'Aadhar Card',
        value: 'adhaar',
        isDisabled: false
      },
      {
        key: 'Voter ID Card',
        value: 'voter',
        isDisabled: false
      },
      {
        key: 'Passport',
        value: 'passport',
        isDisabled: false
      },
      {
        key: 'Driving Licence',
        value: 'dl',
        isDisabled: false
      },
    ];

  }

  ngOnInit(): void {
    this.FORM_NAME = this.getFormName();
    this.buildArchitectureDetailsModel()
    this.buildPlanDetailForm();
    this.buildundertakingForm();
    this.buildChecklistForm();
    this.buildpropertyDetailForm();
    this.buildareaDetailsForm();
    this.getUnderTackingData();
    this.getZone();
    this.buildFloorWiseForm();
    this.attechmentDocumentForm();
    this.buildProposedVitalForm();
    this.buildLabourDepartmentForm();
    this.buildSiteLocationForm();
    this.underTackingDetails = false;
    this.planDetailss = false;
    this.propertyDetails = false;
    this.ownerDetails = false;
    this.areaDetails = false;
    this.floorWiseArea = false;
    this.pvcdetail = false;
    this.labourDetails = false;
    this.attachedDrwing = false;


    this.propertyDetailForm.get(['fallsOnNotifiedRoad'])?.valueChanges.subscribe(
      (value) => {
        const controlList = ['notifiedRoad', 'nameOfTheRoad', 'stretch', 'row']
        for (const control of controlList) {
          this.propertyDetailForm.get([control])?.reset();

          if (value === 'NO') {
            this.propertyDetailForm.get([control])?.clearValidators();
            this.propertyDetailForm.get([control])?.updateValueAndValidity();
          } else {
            // this.propertyDetailForm.get([control])?.addValidators([Validators.required]);
            // this.propertyDetailForm.get([control])?.updateValueAndValidity();
          }
        }
      }
    );
    this.planDetailForm.get(['buildingSubTypeId'])?.valueChanges.subscribe((value) => {
      console.log('value', value);
      if ([4, 186, 185].includes(value)) {
        this.siteLocationForm.enable()
      } else {
        this.siteLocationForm.disable();
      }
      this.siteLocationForm.reset();
    })

    this.propertyDetailForm.get(['notifiedRoad'])?.valueChanges.subscribe(
      (value) => {
        this.propertyDetailForm.patchValue({
          nameOfTheRoad: "",
          stretch: "",
          row: ""
        })
      }
    );
    this.propertyDetailForm.get(['nameOfTheRoad'])?.valueChanges.subscribe(
      (value) => {
        if (!value) {
          this.propertyDetailForm.patchValue({
            stretch: "",
            row: ""
          })
          return
        }
        this.service.getDataService(API_PATH.getStretch, value).subscribe((res: any) => {
          this.propertyDetailForm.patchValue({
            stretch: res.data[0]?.roadStretch,
            row: res.data[0]?.rowDetails,
            
          })
          if(res.data[0]?.rowDetails!=''){
            this.fallsOnNotifiedRoadTRowInput=true;
          }
        })
      }
    );



    this.areaDetailsForm.controls['isCornerPlot'].valueChanges.subscribe(
      (value) => {
        this.areaDetailsForm.get(['plotArea'])?.setValue(0);
        this.calculatePlotAreaRoadWinding();
      }
    );

    this.areaDetailsForm.controls[
      'isAreaUnderRoadWidening'
    ].valueChanges.subscribe((value) => {
      if (value === 'YES') {
        this.areaDetailsForm
          .get(['areaAffectedUnderRoadWidening'])
          ?.addValidators([Validators.required]);
        this.areaDetailsForm
          .get(['areaAffectedUnderRoadWidening'])
          ?.updateValueAndValidity();
      } else {
        this.areaDetailsForm
          .get(['areaAffectedUnderRoadWidening'])
          ?.clearValidators();
        this.areaDetailsForm
          .get(['areaAffectedUnderRoadWidening'])
          ?.updateValueAndValidity();
        this.areaDetailsForm
          .get(['areaAffectedUnderRoadWidening'])
          ?.setValue('');
      }
      this.calculatePlotAreaRoadWinding();
    });

    let checkUserRole: any = localStorage.getItem('userData');
    let localStorageJson = JSON.parse(checkUserRole)
    if (localStorageJson.role.includes('22-11')) {
      this.plotAreaValue = 500;
    } else if (localStorageJson.role.includes('22-12')) {
      this.plotAreaValue = 200;
    } else {
      this.plotAreaValue = 100000000000;
    }

   this.getOwnerTempViewData()
  }
  getOwnerTempViewData(){
    let requestData: any = '?tempId=' + this.service.tempId;
  
    this.service.getDService(API_PATH.propertyOwner.ownerTempView,requestData).subscribe((res:any)=>{
       this.ownerTempview = res.data
       //this.getArchitectDetails()
    })
  
  }
  labourDepartmentFun() {
    console.log("formName", this.FORM_NAME)
    console.log("value.buildingType", this.planDetailForm.value.buildingType)
    if (this.FORM_NAME == 'SANCTION' && this.planDetailForm.value.buildingType == 2) {
      this.attechDrowningLabelName = '10. Attach Drawing/PDF'
      this.labourDetailsTab = true
    } else {
      this.attechDrowningLabelName = '9. Attach Drawing/PDF'
      this.labourDetailsTab = false
    }
  }
  // ngOnChanges(change:SimpleChange){
  //   console.log("changes",change)
  // }
  buildSiteLocationForm() {
    this.siteLocationForm = this.fb.group({
      haveMultipleBlocks: ["NO"],
      // [Validators.required]
      isApprovalTaken: [""],
      approvalNumber: [""],
      approvalDate: [""],
      // isMultipleBlock:[""],
      location: ["", [Validators.required]],
      // numOfBlock: ["No", [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      existingOrAdjacentGroundCoverage: ["", [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      existingOrAdjacentFar: ["", [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      existingOrAdjacentMaxHeight: ["", [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      govtSponsoredPlotFlag: ["f"],
    })
    this.siteLocationForm.disable();
  }

  nextStep() {
    this.selectedIndex += 1;
    console.log(this.selectedIndex);

  }

  previousStep() {
    this.selectedIndex -= 1;
  }
  isDisabledOwner: boolean = false
  getIDProfArray(event: any, parentIndex: any, childIndex: any) {
    this.disabledOption(parentIndex);
  }

  disabledOption(parentIndex: any) {
    let disabledOptArray: any = [];
    const idProof = this.architectureDetailsModel.getRawValue().individualOwner[parentIndex].photoProoffileDoc;
    idProof.filter((item: any) => {
      disabledOptArray.push(item.type);
      return item;
    });
    const variableName = parentIndex;
    this.runtimeVariables[variableName] = disabledOptArray;
    console.log(JSON.stringify(this.runtimeVariables));
  }

  getIDProfArrayPrivate(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionPrivate(parentIndex);
  }

  disabledOptionPrivate(parentIndex: any) {
    let disabledOptArray: any = [];
    const idProof = this.architectureDetailsModel.getRawValue().privateCompony[parentIndex].photoProoffileDoc;
    idProof.filter((item: any) => {
      disabledOptArray.push(item.type);
      return item;
    });
    const variableName = parentIndex;
    this.runtimeVariablesPvt[variableName] = disabledOptArray;
    console.log(JSON.stringify(this.runtimeVariablesPvt))
  }

  getIDProfArrayPartnership(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionPartner(parentIndex);
  }

  disabledOptionPartner(parentIndex: any) {
    let disabledOptArray: any = [];
    const idProof = this.architectureDetailsModel.getRawValue().partnership[parentIndex].photoProoffileDoc;
    idProof.filter((item: any) => {
      disabledOptArray.push(item.type);
      return item;
    });
    const variableName = parentIndex;
    this.runtimeVariablesPartner[variableName] = disabledOptArray;
    console.log(JSON.stringify(this.runtimeVariablesPartner))
  }

  getIDProfArrayOther(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionOther(parentIndex);
  }

  disabledOptionOther(parentIndex: any) {
    let disabledOptArray: any = [];
    const idProof = this.architectureDetailsModel.getRawValue().otherOwner[parentIndex].photoProoffileDoc;
    idProof.filter((item: any) => {
      disabledOptArray.push(item.type);
      return item;
    });
    const variableName = parentIndex;
    this.runtimeVariablesOther[variableName] = disabledOptArray;
    console.log(JSON.stringify(this.runtimeVariablesOther))
  }

  getRoadName(notifiedRoad: string) {
    let zonename = this.propertyDetailForm.value.zoneName
    let data = `?roadType=${notifiedRoad}&zoneName=${zonename}`
    console.log("zonename", data);

    this.service.getDataService(API_PATH.namesOfRoad, data).subscribe((res: any) => {
      this.namesOfRoad = res.data
      // console.log(this.namesOfRoad);
    })
  }

  // tabChanged(data: any) {
  //   this.selectedIndex = data.index;
  // }

  getFormName() {
    if (this.router.url.includes("saralBuildingPlan")) {
      this.ALLDATASTORE.obpModuleType = 1
      this.FROM_TITLE = 'Saral Scheme Building Plan'
      return 'SARAL'
    } else if (this.router.url.includes("upto500BuildingPlan")) {
      this.FROM_TITLE = 'Upto 500 Scheme Building Plan'
      this.ALLDATASTORE.obpModuleType = 3
      return 'UPTO500'
    } else if (this.router.url.includes("sanctionBuildingPlan")) {
      this.FROM_TITLE = 'Sanction Scheme of Building Plan'
      this.ALLDATASTORE.obpModuleType = 4
      return 'SANCTION'
    }
    return ''
  }
  uploadFile(event: any, parentIndex: number, childIndex: number, arrList: string) {
    // const fileData = event.target.files[0];
    if (!this.checkFileType(event)) {
      event.target.value = "";
      ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
        "docFileName": "",
        "docContentType": "",
        "docByteStream": "",
        "docName": ""
      })
      return
    }
    var fileData = event.target.files[0]
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    var inputValue = ""
    reader.onload = (event: any) => {
      inputValue = event.target.result;
      // this.convertByteStreamToUUID(fileData, event, form, inputList, index, docType);
      // ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
      //   "docFileName": fileData.name.split(".")[1],
      //   "docContentType": fileData.name.split(".")[1],
      //   "docByteStream": inputValue.split(",")[1],
      //   "docName": fileData.name.split(".")[0]
      // })
      // console.log("in onload function", (this.architectureDetailsModel.value));

    }
  }
  uploadFilePics(event: any, parentIndex: number, childIndex: number, arrList: string) {
    if (!this.checkFileType(event)) {
      event.target.value = "";
      ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
        "docFileName": "",
        "docContentType": "",
        "docByteStream": "",
        "docName": ""
      })
      return
    }
    var fileData = event.target.files[0]
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    var inputValue = ""
    reader.onload = (event: any) => {
      inputValue = event.target.result;
      let jsonData = {
        docName: fileData.name.split(".")[0],
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        // buildingPlanReqDetailGenId: this.reqGenId
      }
      // console.log("jsonData", jsonData);
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);     
        ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          docName: res.data.docName,
        })

      });
      console.log("in onload function", (this.architectureDetailsModel.value));

    }
  }
  convertByteStreamToUUID(fileData: any, event: any, form: any, inputList: string, index: any, docType: any) {
    let jsonData = {
      docName: "",
      docFileName: fileData.name,
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      // buildingPlanReqDetailGenId: this.reqGenId
    }
    // console.log("jsonData", jsonData);
    this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
      console.log("responseData======", res.data);
      if (res) {
        (form.get([inputList]) as FormArray)?.at(index).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          "doctype": docType
        })
      }
    });
    console.log("Heloooooooo", (form.get([inputList]) as FormArray)?.at(index));
  }
  addPhotoProoffileDoc(parentIndex: number, childIndex: number, arrList: string) {
    if (this.docFileCount < 3) {
      this.alertMessage = "";
      if (arrList == "individualOwner") {
        this.disabledOption(parentIndex);
      } else if (arrList == "privateCompony") {
        this.disabledOptionPrivate(parentIndex);
      } else if (arrList == "partnership") {
        this.disabledOptionPartner(parentIndex);
      }

      this.docFileCount++;
      (((this.architectureDetailsModel?.get([arrList])) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray).push(
        this.fb.group({
          // type: ['', [Validators.required]],
          // file: ['file', [Validators.required]],
          // docName: ['', [Validators.required]],
          // docContentType: ['', [Validators.required]],
          // docFileName: ['', [Validators.required]],
          // docByteStream: ['', [Validators.required]],

          type: ['', [Validators.required]],
          file: ['file', [Validators.required]],
          docName: ['', [Validators.required]],
          docContentType: ['', [Validators.required]],
          docFileName: ['', [Validators.required]],
          docByteStream: ['', []],
          docUUID: ['']
        })
      )
    } else {
      this.alertMessage = "You can not add more than 4 options";
    }
  }
  removePhotoProoffileDoc(parentIndex: number, childIndex: number, arrList: string, event?: any) {
    this.docFileCount--;
    (((this.architectureDetailsModel?.get([arrList])) as FormArray)
      .at(parentIndex).get(['photoProoffileDoc']) as FormArray).removeAt(childIndex);

    if (arrList == "individualOwner") {
      this.disabledOption(parentIndex);
    } else if (arrList == "privateCompony") {
      this.disabledOptionPrivate(parentIndex);
    } else if (arrList == "partnership") {
      this.disabledOptionPartner(parentIndex);
    } else if (arrList == "otherOwner") {
      this.disabledOptionOther(parentIndex);
    }
    if (this.docFileCount < 3) {
      this.alertMessage = "";
    }
  }
  hideShowDataFun(data: any) {
    if (data === 'cornerPlotYes') {
      this.cornerPlotdataMax = true;
      this.cornerPlotdataMin = false;
    } else if (data === 'cornerPlotNo') {
      this.cornerPlotdataMin = true;
      this.cornerPlotdataMax = false;
    } else if (data === 'underRoadWideningYes') {
      this.underRoadWidening = true;
    } else if (data === 'underRoadWideningNo') {
      this.underRoadWidening = false;
    }
  }
  removeArrList(arrList: string, parentIndex: number) {
    ((this.architectureDetailsModel?.get([arrList])) as FormArray).removeAt(parentIndex)
  }
  getArchitectureDetailsForm(arrList: string) {
    return (this.architectureDetailsModel?.get([arrList])) as FormArray
  }

  addArrList(arrList: string) {
    this.docFileCount = 0;
    this.userIdProf = this.generateUserIdProf();

    if (arrList == "partnership") {
      ((this.architectureDetailsModel?.get([arrList])) as FormArray).push(this.newPartnershipProperty(arrList))
      return
    }
    if (arrList == 'privateCompony') {
      ((this.architectureDetailsModel?.get([arrList])) as FormArray).push(this.newPvtCompany())
      return
    }
    if (arrList == 'individualOwner') {
      ((this.architectureDetailsModel?.get([arrList])) as FormArray).push(this.newIndivisualOwnerNew())
      return
    }
    ((this.architectureDetailsModel?.get([arrList])) as FormArray).push(this.newPartnershipProperty(arrList))
    return
  }

  toggleOwners(ownerType: string) {
    this.docFileCount = 0;
    this.userIdProf = this.generateUserIdProf();
    this.OWNER_TYPES[ownerType] = !this.OWNER_TYPES[ownerType];
    if (!this.OWNER_TYPES[ownerType]) {
      this.architectureDetailsModel.removeControl(ownerType)
      return;
    }
    if (ownerType === 'individualOwner') {
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newIndivisualOwnerNew()]))
    } else if (ownerType === 'privateCompony') {

      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPvtCompany()]))
    } else if (ownerType === 'partnership') {
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPartnershipProperty(ownerType)]))
    } else {
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPartnershipProperty(ownerType)]))
    }
    return
  }

  newIndivisualOwnerNew() {
    return this.fb.group({
      ownerType: ['individualOwner'],
      photoId: ["photoId"],
      ownerName: ['', [Validators.required, Validators.maxLength(200)]],
      address: ['', [Validators.required, Validators.maxLength(500)]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: [null],
      mobileNum: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      salutation: ['', [Validators.required]],
      emailId: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      })])
    })
  }

  newPvtCompany(): FormGroup {
    return this.fb.group({
      ownerType: ["Private Owner"],
      salutation: ['', [Validators.required, Validators.maxLength(200)]],
      ownerName: ['', [Validators.required, Validators.maxLength(200)]],
      companyName: ['', [Validators.required, Validators.maxLength(200)]],
      salutation1: ['', [Validators.required, Validators.maxLength(300)]],
      directorName: ['', [Validators.required, Validators.maxLength(200)]],
      // salutation2: ['', [Validators.required]],
      signatureAuthorityName: ['', [Validators.required, Validators.maxLength(3000)]],
      address: ['', [Validators.required, Validators.maxLength(500)]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: [null],
      mobileNum: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      emailId: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      directorsFileId: "directorsFileId",
      directorsFileName: "directorsFileName",
      signatureAuthorityFileId: "signatureAuthorityFileId",
      signatureAuthorityFileName: "signatureAuthorityFileName",
      // signatureAuthorityName: "",
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],

      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      })]),
      signatoryFile: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      })
    });
  }

  uploadPhoto(event: any, arrList: string, parentIndex: number, att: string) {
    if (!this.checkFileType(event)) {
      event.target.value = "";
      (this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get([att])?.patchValue({
        "docFileName": "",
        "docContentType": "",
        "docByteStream": "",
        "docName": ''
      })
      return
    }
    var fileData = event.target.files[0]
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    var inputValue = ""
    reader.onload = (event: any) => {
      // inputValue = event.target.result;
      console.log(fileData)
      inputValue = event.target.result;
      let jsonData = {
        docName: fileData.name.split(".")[0],
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        // buildingPlanReqDetailGenId: this.reqGenId
      }
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        console.log("responseData======", res);
        (this.architectureDetailsModel.get([arrList]) as FormArray)?.at(parentIndex).get([att])?.patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          "docName": res.data.docName,
        })
        console.log("form", this.architectureDetailsModel.getRawValue())
      }, (error: any) => {
        console.error("your file is not upload:", error);
      });
      setTimeout(() => {
        console.log("form", this.architectureDetailsModel.getRawValue())
      }, 2000);
      // (this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get([att])?.patchValue({
      //   "docFileName": fileData.name.split(".")[0],
      //   "docContentType": fileData.name.split(".")[1],
      //   "docByteStream": inputValue.split(",")[1],
      //   "docName": fileData.name.split(".")[0]
      // })
      // console.log("in of onload function", (this.architectureDetailsModel.value));
    }
  }


  newPartnershipProperty(data: any): FormGroup {
    return this.fb.group({
      ownerType: [data],
      ownerName: ['', [Validators.required, Validators.maxLength(200)]],
      address: ['', [Validators.required, Validators.maxLength(500)]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: [null],
      mobileNum: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      emailId: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      })])
    })
  }


  public disabledDropdownItems: string[] = [];
  getPhotoProoffileDoc(parentIndex: number, arrList: string) {
    return ((this.architectureDetailsModel?.get([arrList])) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray;
  }

  buildArchitectureDetailsModel() {
    this.architectureDetailsModel = this.fb.group({
      // individualOwner: this.fb.array([ this.newIndivisualOwnerNew()]),
      // privateCompany : this.fb.array([this.newPvtCompany()]),
      // partnership: this.fb.array([this.newPartnershipProperty()]),
      // otherOwner: this.fb.array([this.newPartnershipProperty()]),
    })
  }

  notifyRoadPopup(data: any) {
    if (data === 'yes') {
      this.openDialog();
    } else if (data === 'no') {
    }
  }
  openDialog() {
    this.dialogRef.open(NotifyRoadModalPopupComponent);
  }
  plotNumberValue: number = 1;
  inputValue = '1';
  getNumberInputMin(data: any, plotNumber: number = 105) {
    if (data.target.value.length === 0 || data.target.value.startsWith('00')) {
      this.inputValue = '';
      data.target.value = '';
      return;
    }

    if (parseFloat(data.target.value) <= plotNumber) {
      this.inputValue = data.target.value;
      this.areaDetailsForm.value.plotArea = this.inputValue;
    } else {
      this.areaDetailsForm.value.plotArea = this.inputValue;
      this.areaDetailsForm.get(['plotArea'])?.setValue(Number(this.inputValue));
    }
  }

  tabChanged(data: any) {
    this.selectedIndex = data.index;
  }
  inputValueHeight = '1';
  getNumberInputHeight(data: any) {
    let stiltData: number = this.floorWiseForm.value.stilt[0].builtUpArea;
    let height: number;
    // if (this.FORM_NAME === 'SANCTION') return;
    if (stiltData > 0) {
      height = 17.5;
    } else {
      height = 15;
    }

    if (data.target.value.length === 0 || data.target.value.startsWith('00')) {
      this.inputValueHeight = '';
      data.target.value = '';
      return;
    }
    if (parseFloat(data.target.value) <= height) {
      this.inputValueHeight = data.target.value;
    } else {
      data.target.value = this.inputValueHeight;
      this.proposedVital.value.proposedHeightBuilding = this.inputValueHeight;
    }
  }

  buildPlanDetailForm() {
    this.planDetailForm = this.fb.group({
      planTypeId: ['', [Validators.required]],
      buildingType: ['', [Validators.required]],
      buildingSubTypeId: ['', [Validators.required]],
    });
  }

  buildundertakingForm() {
    this.undertakingForm = this.fb.group({
      agree: [''],
    });
  }
  buildChecklistForm() {
    this.ChecklistForm = this.fb.group({
      agree: [''],
    });
  }
  buildpropertyDetailForm() {
    this.propertyDetailForm = this.fb.group({
      zoneId: ['', [Validators.required]],
      zoneName: [''],
      wardId: ['', [Validators.required]],
      wardName: [''],
      colonyName: ['', [Validators.min(1000)]],
      colonyId: ['', [Validators.required]],
      locality: [null, [Validators.required, Validators.min(1000)]],
      district: ['', [Validators.required]],
      districtName: [''],
      houseTaxCategory: ['', [Validators.required]],
      block: ['', [Validators.min(100)]],
      propertyNo: ['', [Validators.required, Validators.min(1)]],
      address: ['', [Validators.required, Validators.maxLength(1000)]],
      fallsOnNotifiedRoad: ['NO', [Validators.required]],
      notifiedRoad: [''],
      nameOfTheRoad: [''],
      stretch: [''],
      row: [''],
      upicNo: ['', [Validators.maxLength(100)]],

    });
  }
  buildareaDetailsForm() {
    this.areaDetailsForm = this.fb.group({
      isCornerPlot: [this.FORM_NAME == 'SARAL' ? 'NO' : 'NO', [Validators.required]],
      plotArea: ['', [Validators.required, Validators.max(
        this.router.url.includes('saralBuildingPlan') ? 115.5 : (
          this.router.url.includes('sanctionBuildingPlan') ? 99999999.999999 : 500
        ),
      ), Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      isAreaUnderRoadWidening: ['NO', [Validators.required]],
      areaAffectedUnderRoadWidening: [''],
      netPlotArea: [''],
      consentlikeToHandoverAreaForRoadWidening: ['NO'],
      isRequiredToGetTheFARBenefit: ['NO'],
      wantToTakeTheBenefitOfLowerCategory: ['NO'],
      groundCoverage: ['NO'],
      mechanicalVentilation: ['YES'],
    });
  }
  builtUpAreaValidator(control: any) {
    const value = control.value;
    if (value > this.basementBuiltUpArea) {
      return { exceedMax: true }; // Custom validation error
    }
    return null; // No error
  }

  builtUpAreaStiltValidator(control: any) {
    const value = control.value;
    if (value > this.stiltBuiltUpArea) {
      return { exceedMax: true }; // Custom validation error
    }
    return null; // No error
  }

  builtUpAreaFloorValidator(control: any) {
    const value = control.value;
    if (value > this.floorBuiltUpArea) {
      return { exceedMax: true }; // Custom validation error
    }
    return null; // No error
  }
  builtUpTarraceValidator(control: any) {
    const value = control.value;
    if (value > this.tarraceBuiltUpArea) {
      return { exceedMax: true }; // Custom validation error
    }
    return null; // No error
  }

  buildFloorWiseForm() {
    this.floorWiseForm = this.fb.group({
      basement: this.fb.array(
        [
          this.fb.group({
            floorName: [`basement 1`],
            areaFreeFAR: ['',this.builtUpAreaValidator.bind(this)],
            builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            netFar: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            displayOrder: [`1`],
          }),
        ],
        [Validators.maxLength(4)]
      ),
      stilt: this.fb.array([
        this.fb.group({
          floorName: [`stilt 1`],
          areaFreeFAR: ['', this.builtUpAreaStiltValidator.bind(this)],
          builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          netFar: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          displayOrder: [`1`],
        }),
      ]),
      floor: this.fb.array(
        [
          this.fb.group({
            floorName: [`floor 0`],
            areaFreeFAR: ['', this.builtUpAreaFloorValidator.bind(this)],
            builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            netFar: [null],
            displayOrder: [`0`],
          }),
        ],
        [Validators.maxLength(100)]
      ),
      tarace: this.fb.array(
        [
          this.fb.group({
            floorName: [`tarace 1`],
            areaFreeFAR: ['',this.builtUpTarraceValidator.bind(this) ],
            builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            netFar: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            displayOrder: [`1`],
          }),
        ],
        [Validators.maxLength(2)]
      ),
      slno: [''],
      totalProposedBuiltUpArea: [0],
      totalCoveredArea: [0],
      areaFreFromGroundCoverage: [0],
      netGroundCoverage: [0],
      totalAreaFreeFromFar: [0],
      totoalNetFarArea: [0],
    })
  }

  get tarace(): FormArray {
    return this.floorWiseForm.get('tarace') as FormArray;
  }

  buildProposedVitalForm() {
    this.proposedVital = this.fb.group({
      groundCoverageInPerc: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      groundCoverageInSqmt: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      farInPerc: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      farInSqmt: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      parkingStandardECS: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      dwellingUnit: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      rowInSqmt: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      frontSetback: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      rearSetback: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      sideOneSetback: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      sideTwoSetback: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      proposedHeightBuilding: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
    });
  }
  buildLabourDepartmentForm() {
    this.labourDepartmentForm = this.fb.group({
      // maleWorker: ['', [ Validators.maxLength(100)]],
      useOfFactory: ['', [Validators.maxLength(100)]],
      maleWorkers: ['', [Validators.pattern(/^\d+$/), // Only allow positive integers
      Validators.min(0), // Minimum value
      Validators.max(100)]], // Maximum value],
      femaleWorkers: ['', [Validators.pattern(/^\d+$/), // Only allow positive integers
      Validators.min(0), // Minimum value
      Validators.max(100)]],
      totalWorkers: [''],
    });
  }
  // mavValueTruncateInput() {
  //   // var input = document.getElementById("myNumberInput");
  //   if (input.value.length > input.maxLength) {
  //     input.value = input.value.slice(0, input.maxLength);
  //   }
  // }

  fileTypeForm() {
    return this.fb.group({
      docContentType: ['', Validators.required],
      docFileName: ['', Validators.required],
      docName: ['', Validators.required],
      docByteStream: [''],
      docUUID: ['', Validators.required],
    });
  }

  attechmentDocumentForm() {
    this.attechmentDocument = this.fb.group({
      buildingPlan: this.fb.array([this.fileTypeForm()], [Validators.required]),
      layoutPlan: this.fb.array([this.fileTypeForm()], [Validators.required]),
      otherPlan: this.fb.array(
        [this.fb.group({
          docContentType: ['',],
          docFileName: [''],
          docName: [''],
          docByteStream: [''],
          docUUID: [''],
        })],
        [Validators.maxLength(10)]
      ),
    });
  }
  toggelGovt(event: any) {
    if (event.checked == true) {
      // alert()
      this.siteLocationForm.patchValue({ govtSponsoredPlotFlag: 'T' })
    }
    // this.siteLocationForm.patchValue({govtSponsoredPlotFlag:'F'})
    console.log("Is plot used for Government ", event.checked)
  }
  getUnderTackingData() {
    let request = {};
    this.service
      .getService(this.apiConstant.undertaking, request)
      .subscribe((res: any) => {
        this.underTackingData = res.data;
      });
  }
  getDropdown() {
    let request = 4;
    this.service
      .getDService(this.apiConstant.getAllBuildingTypeNew, request)
      .subscribe((res: any) => {
        console.log("building sub type", res)
        const result = res.data.filter(
          (obj: { buildingTypeName: string }) =>
            obj.buildingTypeName == 'Residential'
        );
        console.log("result", result);
        if (res.flag == 200) {
          if (this.FORM_NAME == 'SANCTION') {
            this.buildingType = res.data
          } else {
            this.buildingType = result;
          }
        }
      });
  }
  showSubBuildingType(id: any) {

    let request = id;
    let requestData: any = '?btypeId=' + request + '&moduleId=' + '4';
    this.service
      .getDService(this.apiConstant.buildingSubType, requestData)
      .subscribe((res: any) => {
        // console.log(res)

        var result: any = [];
        if (this.router.url.includes("sanctionBuildingPlan")) {
          result = res.data
        } else {
          result = res.data.filter((obj: { buildingSubTypeName: string }) =>
            [
              'Residential Plotted Development',
              'Village Abadi',
              'Unauthorized Regularized Colony',
            ].includes(obj.buildingSubTypeName)
          );
        }
        this.labourDepartmentFun()
        if (res.flag == 200) {
          this.buildingSubTypes = result;
        }
      });
  }
  getZone() {
    let request = {};
    this.service
      .getService(this.apiConstant.saralZone, request)
      .subscribe((res: any) => {
        this.zoneData = res.data;
      });
  }
  getZoneDataName(id: any) {
    let tempData = this.zoneData;
    let zone = tempData.find(
      (e: { [x: string]: any; id: number }) => e['zoneId'] == id
    );
    this.propertyDetailForm.patchValue({ zoneName: zone.zoneName });
    console.log('zoneData', zone.zoneName);
    this.propertyDetailForm.get('notifiedRoad')?.reset();
    this.propertyDetailForm.get('nameOfTheRoad')?.reset();
    this.propertyDetailForm.get('wardId')?.reset()
    this.fallsOnNotifiedRoadTRowInput=false;
    // console.log("test",this.propertyDetailForm.value)
  }
  getWard(id: any) {
    let request = id;
    this.service
      .getDService(this.apiConstant.saralWard, request)
      .subscribe((res: any) => {
        if (res.flag == 200) {
          this.wardData = res.data;
        }
      });
  }
  getWardDataName(id: any) {
    let tempData = this.wardData;
    let ward = tempData.find(
      (e: { [x: string]: any; id: number }) => e['wardId'] == id
    );
    this.propertyDetailForm.patchValue({ wardName: ward.wardName });
    this.propertyDetailForm.get('colonyId')?.reset()
    console.log('wardName', ward.wardName);
  }
  getColony(id: any) {
    let request = id;
    this.service
      .getDService(this.apiConstant.saralColony, request)
      .subscribe((res: any) => {
        if (res.flag == 200) {
          this.colonyData = res.data;
        }
      });
  }
  getColonyDataName(id: any) {
    let tempData = this.colonyData;
    let colony = tempData.find(
      (e: { [x: string]: any; id: number }) => e['colonyId'] == id
    );
    this.propertyDetailForm.patchValue({ colonyName: colony.colonyName });
  }
  getDistrict() {
    let request = {};
    this.service
      .getService(this.apiConstant.district, request)
      .subscribe((res: any) => {
        console.log(res);
        this.districtData = res.data;
      });
  }
  getDistrictDataName(id: any) {
    let tempData = this.districtData;
    let district = tempData.find(
      (e: { [x: string]: any; id: number }) => e['districtId'] == id
    );
    this.propertyDetailForm.patchValue({ districtName: district.districtName });
  }

  ALLDATASTORE: any = SARALJSON;



  undertakingFormSubmit() {
    console.log(this.undertakingForm.value);
    if (this.undertakingForm.value.agree == '' || this.undertakingForm.value.agree == false) {
    } else {
      this.planDetailss = false;
      this.selectedIndex += 1
    }
  }
  ChecklistFormSubmit() {
    console.log(this.ChecklistForm.value);
    if (this.ChecklistForm.value.agree == '' || this.ChecklistForm.value.agree == false) {
      return
    } else {
      this.underTackingDetails = false;
      this.selectedIndex += 1
    }
  }
  onTabChanged(event: any) {
    console.log(event);
  }
  planDetailSubmit() {
    console.log(this.ALLDATASTORE, "check");

    if (this.planDetailForm.invalid || (this.siteLocationForm.enabled && this.siteLocationForm.invalid)) {
    } else {
      this.selectedIndex += 1
      this.propertyDetails = false;
      this.ALLDATASTORE.planDetails = this.planDetailForm.value;
    }
  }
  propertyDetailSubmit() {
    if (this.propertyDetailForm.invalid) return
    console.log(this.propertyDetailForm.value)
    this.ALLDATASTORE.propertyDetails = this.propertyDetailForm.value;
    this.selectedIndex += 1
    this.ownerDetails = false;
  }
  siteLocationSubmit() {
    this.siteLocationForm.value.approvalDate = this.datepipe.transform(this.siteLocationForm.get(['approvalDate'])?.value, 'dd-MM-yyyy')
    console.log(this.siteLocationForm.value.approvalDate, "testing")
    if (this.siteLocationForm.invalid) return

    this.ALLDATASTORE.siteLocation = this.siteLocationForm.value;
    console.log("this.ALLDATASTORE.siteLocation = this.siteLocationForm.getRawValue();", this.siteLocationForm)

    // console.log("this.siteLocationForm.value",this.siteLocationForm.value)
  }
  submitArchitectureDetailsModel() {
    console.log("architectureDetailsModel", this.architectureDetailsModel);

    // if (Object.keys(this.architectureDetailsModel.value).length == 0) {
    //   alert("please check any checkbox")
    //   return
    // }
   // this.ALLDATASTORE.architectureDetailsModel = this.architectureDetailsModel.value;
   this.ALLDATASTORE.architectureDetailsModel = this.ownerTempview;

    if (!this.ALLDATASTORE.architectureDetailsModel["individualOwner"]) {
      console.log("individualOwner not present");
      this.ALLDATASTORE.architectureDetailsModel["individualOwner"] = [];
    }
    if (!this.ALLDATASTORE.architectureDetailsModel["privateCompony"]) {
      console.log("privateCompony not present");
      this.ALLDATASTORE.architectureDetailsModel["privateCompony"] = [];
    }
    if (!this.ALLDATASTORE.architectureDetailsModel["partnership"]) {
      console.log("partnership not present");
      this.ALLDATASTORE.architectureDetailsModel["partnership"] = [];
    }
    if (!this.ALLDATASTORE.architectureDetailsModel["otherOwner"]) {
      console.log("otherOwner not present");
      this.ALLDATASTORE.architectureDetailsModel["otherOwner"] = [];
    }
    if (this.architectureDetailsModel.invalid) {
      return
    }
    // this.architectureDetailsModel.patchValue(this.architectureDetailsModel.value.ownerName)
    let dummyTest = this.architectureDetailsModel.value.individualOwner
    // for(let i=0;i<dummyTest.length;i++){
    // dummyTest[i].ownerName=(dummyTest[i].ownerName).toUpperCase();
    // }
    console.log("dummyTest", dummyTest);
    console.log("architectureDetailsModel==>", this.architectureDetailsModel);
    this.selectedIndex += 1;
    this.areaDetails = false;
  }

  ValidationError(data: any) {
    console.log("this.architectureDetailsModel.value.pinCode", this.architectureDetailsModel.value.pinCode)
  }



  areaDetailsSubmit() {
    if (this.areaDetailsForm.invalid) {
      return
    } else {
      this.ALLDATASTORE.areaDetails = this.areaDetailsForm.value;
      console.log('data', this.areaDetailsForm.value);
      this.floorWiseArea = false;
      this.selectedIndex += 1
    }
  }


  indexValudBasement: number = 1;
  get basement(): FormArray {
    return this.floorWiseForm.get('basement') as FormArray;
  }
  indexValudShow: number = 2;


  addFloorWiseBasement(indexValudShow: number) {
    //console.log(this.indexValudBasement);
    console.log("addFloorWiseBasement", this.indexValudBasement)
    // alert("hello")
    if (this.indexValudBasement < 4) {
      this.indexValudBasement++;
      this.basement.push(
        this.fb.group({
          floorName: ['basement ' + (this.indexValudShow)],
          // floorName: [`basement ${indexValudBasement}`],
          areaFreeFAR: ['',this.builtUpAreaValidator.bind(this)],
          builtUpArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          netFar: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          displayOrder: [this.indexValudShow],
          // displayOrder: [`${indexValudBasement}`]

        })
      );
      this.indexValudShow++;
    }
  }
  removeBasement(data: any) {
    this.indexValudBasement--;
    this.basement.removeAt(data);
  }
  get stilt(): FormArray {
    return this.floorWiseForm.get('stilt') as FormArray;
  }

  get floor(): FormArray {
    return this.floorWiseForm.get('floor') as FormArray;
  }

  indexValueFloor: number = 1;
  // get basement2(): FormArray {
  //   return this.floorWiseForm.get('basement') as FormArray;
  // }

  addFloor(indexValueFloor: number) {

    this.floor.push(
      this.fb.group({
        floorName: ['floor' + (this.indexValueFloor)],
        // floorName: [`floor ${index}]`],
        areaFreeFAR: ['', this.builtUpAreaFloorValidator.bind(this)],
        builtUpArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
        netFar: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
        displayOrder: [this.indexValueFloor],
        // displayOrder: [`${index}`],
      })
    );
    this.indexValueFloor++;

  }

  removeFloor(data: any) {
    this.floor.removeAt(data);
  }


  get buildingPlan(): FormArray {
    return this.attechmentDocument.get('buildingPlan') as FormArray;
  }
  addmoreBuildingPlanDocument() {
    this.buildingPlan.push(
      this.fb.group({
        docName: 'BuildingPlan',
        docContentType: null,
        docFileName: null,
        docByteStream: null,
        docUUID: null,
      })
    );
  }
  removemoreBuildingPlanDocument(data: any) {
    this.buildingPlan.removeAt(data);
  }

  get layoutPlan(): FormArray {
    return this.attechmentDocument.get('layoutPlan') as FormArray;
  }
  addmoreLayoutPlanDocument() {
    this.layoutPlan.push(
      this.fb.group({
        docName: 'LayoutPlan',
        docContentType: null,
        docFileName: null,
        docByteStream: null,
        docUUID: null,
      })
    );
  }

  get otherPlan(): FormArray {
    return this.attechmentDocument.get('otherPlan') as FormArray;
  }
  addmoreOtherDocument() {
    this.otherPlan.push(
      this.fb.group({
        docName: 'OtherPlan',
        docContentType: null,
        docFileName: null,
        docByteStream: null,
        docUUID: null,
      })
    );
  }
  removemoreOtherDocument(data: any) {
    this.otherPlan.removeAt(data);
  }
  get floorFormControls() {
    return (this.floorWiseForm.controls['floor'] as FormArray).controls;
  }
  get stiltFormControls() {
    return (this.floorWiseForm.controls['stilt'] as FormArray).controls;
  }
  get basementFormControls() {
    return (this.floorWiseForm.controls['basement'] as FormArray).controls;
  }
  get taraceFormControls() {
    return (this.floorWiseForm.controls['tarace'] as FormArray).controls;
  }
  // calculate(index: number) {
  //   // console.log('index::', index);
  //   var baseSum = [
  //     this.floorWiseForm.value.basement
  //       .map((basement: any) => basement.builtUpArea.index)
  //       .reduce((a: any, b: any) => a + b, 0),
  //     this.floorWiseForm.value.basement
  //       .map((basement: any) => basement.areaFreeFAR.index)
  //       .reduce((a: any, b: any) => a + b, 0),
  //     this.floorWiseForm.value.basement
  //       .map((basement: any) => basement.netFar)
  //       .reduce((a: any, b: any) => a + b, 0),
  //   ].map(Number);
  //   let basementArray = this.floorWiseForm.controls['basement'] as FormArray;
  //   basementArray.controls[index].get('netFar')?.setValue(parseFloat((this.floorWiseForm.value.basement[index].builtUpArea - this.floorWiseForm.value.basement[index].areaFreeFAR).toFixed(3)));
  //   console.log("basement", this.floorWiseForm.value.basement)

  //   var floorSum = [
  //     this.floorWiseForm.value.floor
  //       .map((floor: any) => floor.builtUpArea)
  //       .reduce((a: any, b: any) => a + b, 0),
  //     this.floorWiseForm.value.floor
  //       .map((floor: any) => floor.areaFreeFAR)
  //       .reduce((a: any, b: any) => a + b, 0),
  //     this.floorWiseForm.value.floor
  //       .map((floor: any) => floor.netFar)
  //       .reduce((a: any, b: any) => a + b, 0),
  //   ].map(Number);

  //   let arrayControl = this.floorWiseForm.controls['floor'] as FormArray;
  //   arrayControl.controls[index].get('netFar')?.setValue(parseFloat((this.floorWiseForm.value.floor[index].builtUpArea - this.floorWiseForm.value.floor[index].areaFreeFAR).toFixed(3)));

  //   var stiltSum = [
  //     this.floorWiseForm.value.stilt[0].builtUpArea,
  //     this.floorWiseForm.value.stilt[0].areaFreeFAR,
  //     this.floorWiseForm.value.stilt[0].netFar,
  //   ].map(Number);
  //   let stillArray = this.floorWiseForm.controls['stilt'] as FormArray;
  //   stillArray.controls[index].get('netFar')?.setValue(parseFloat((this.floorWiseForm.value.stilt[index].builtUpArea - this.floorWiseForm.value.stilt[index].areaFreeFAR).toFixed(3)));

  //   var finalSum = [baseSum, floorSum, stiltSum].reduce((a, b) =>
  //     a.map((x, i) => x + b[i])
  //   );

  //   [
  //     this.floorWiseAreaSum.PBA,
  //     this.floorWiseAreaSum.AFAR,
  //     this.floorWiseAreaSum.NFAR = this.floorWiseAreaSum.PBA - this.floorWiseAreaSum.AFAR,
  //   ] = finalSum;
  //   this.floorWiseAreaSum.TFAR = floorSum[0];
  //   console.log("index", index)
  // }
  // calculate(index: number) {
  //   var baseSum = [
  //     this.floorWiseForm.value.basement
  //       .map((basement: any) => basement.builtUpArea)
  //       .reduce((a: any, b: any) => a + b, 0),
  //     this.floorWiseForm.value.basement
  //       .map((basement: any) => basement.areaFreeFAR)
  //       .reduce((a: any, b: any) => a + b, 0),
  //     this.floorWiseForm.value.basement
  //       .map((basement: any) => basement.netFar)
  //       .reduce((a: any, b: any) => a + b, 0),
  //   ].map(Number);

  //   let basementArray = this.floorWiseForm.controls['basement'] as FormArray;
  //   if (basementArray.controls[index]) {
  //     let netFarControl = basementArray.controls[index].get('netFar');
  //     if (netFarControl) {
  //       let netFarValue = parseFloat((this.floorWiseForm.value.basement[index].builtUpArea - this.floorWiseForm.value.basement[index].areaFreeFAR).toFixed(3));
  //       netFarControl.setValue(netFarValue);
  //     }
  //   }

  //   var floorSum = [
  //     this.floorWiseForm.value.floor
  //       .map((floor: any) => floor.builtUpArea)
  //       .reduce((a: any, b: any) => a + b, 0),
  //     this.floorWiseForm.value.floor
  //       .map((floor: any) => floor.areaFreeFAR)
  //       .reduce((a: any, b: any) => a + b, 0),
  //     this.floorWiseForm.value.floor
  //       .map((floor: any) => floor.netFar)
  //       .reduce((a: any, b: any) => a + b, 0),
  //   ].map(Number);

  //   let arrayControl = this.floorWiseForm.controls['floor'] as FormArray;
  //   if (arrayControl.controls[index]) {
  //     let netFarControl = arrayControl.controls[index].get('netFar');
  //     if (netFarControl) {
  //       let netFarValue = parseFloat((this.floorWiseForm.value.floor[index].builtUpArea - this.floorWiseForm.value.floor[index].areaFreeFAR).toFixed(3));
  //       netFarControl.setValue(netFarValue);
  //     }
  //   }

  //   var stiltSum = [
  //     this.floorWiseForm.value.stilt[0].builtUpArea,
  //     this.floorWiseForm.value.stilt[0].areaFreeFAR,
  //     this.floorWiseForm.value.stilt[0].netFar,
  //   ].map(Number);

  //   let stillArray = this.floorWiseForm.controls['stilt'] as FormArray;
  //   if (stillArray.controls[index]) {
  //     let netFarControl = stillArray.controls[index].get('netFar');
  //     if (netFarControl) {
  //       let netFarValue = parseFloat((this.floorWiseForm.value.stilt[index].builtUpArea - this.floorWiseForm.value.stilt[index].areaFreeFAR).toFixed(3));
  //       netFarControl.setValue(netFarValue);
  //     }
  //   }

  //   var finalSum = [baseSum, floorSum, stiltSum].reduce((a, b) =>
  //     a.map((x, i) => x + b[i])
  //   );

  //   [
  //     this.floorWiseAreaSum.PBA,
  //     this.floorWiseAreaSum.AFAR,
  //     this.floorWiseAreaSum.NFAR = this.floorWiseAreaSum.PBA - this.floorWiseAreaSum.AFAR,
  //   ] = finalSum;
  //   this.floorWiseAreaSum.TFAR = floorSum[0];
  // }

  calculate(index: number) {
    var baseSum = [
      this.floorWiseForm.value.basement
        .map((basement: any) => basement.builtUpArea)
        .reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.basement
        .map((basement: any) => basement.areaFreeFAR)
        .reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.basement
        .map((basement: any) => basement.netFar)
        .reduce((a: any, b: any) => a + b, 0),
    ].map(Number);

    let basementArray = this.floorWiseForm.controls['basement'] as FormArray;
    if (basementArray.controls[index]) {
      let netFarControl = basementArray.controls[index].get('netFar');
      this.basementBuiltUpArea = this.floorWiseForm.value.basement[index].builtUpArea
      if (netFarControl) {
        let netFarValue = parseFloat((this.floorWiseForm.value.basement[index].builtUpArea - this.floorWiseForm.value.basement[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }

    var floorSum = [
      this.floorWiseForm.value.floor
        .map((floor: any) => floor.builtUpArea)
        .reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.floor
        .map((floor: any) => floor.areaFreeFAR)
        .reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.floor
        .map((floor: any) => floor.netFar)
        .reduce((a: any, b: any) => a + b, 0),
    ].map(Number);

    let arrayControl = this.floorWiseForm.controls['floor'] as FormArray;
    let floorWiseValue;
    if (arrayControl.controls[index]) {
      let netFarControl = arrayControl.controls[index].get('netFar');
      floorWiseValue = netFarControl
      this.floorBuiltUpArea = this.floorWiseForm.value.floor[index].builtUpArea
      if (netFarControl) {
        let netFarValue = parseFloat((this.floorWiseForm.value.floor[index].builtUpArea - this.floorWiseForm.value.floor[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }


    var stiltSum = [
      this.floorWiseForm.value.stilt[0].builtUpArea,
      this.floorWiseForm.value.stilt[0].areaFreeFAR,
      this.floorWiseForm.value.stilt[0].netFar,
    ].map(Number);

    let stillArray = this.floorWiseForm.controls['stilt'] as FormArray;
    if (stillArray.controls[index]) {
      let netFarControl = stillArray.controls[index].get('netFar');
      this.stiltBuiltUpArea = this.floorWiseForm.value.stilt[index].builtUpArea
      if (netFarControl) {
        let netFarValue = parseFloat((this.floorWiseForm.value.stilt[index].builtUpArea - this.floorWiseForm.value.stilt[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }

    var taraSum = [
      this.floorWiseForm.value.tarace
        .map((tarace: any) => tarace.builtUpArea)
        .reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.tarace
        .map((tarace: any) => tarace.areaFreeFAR)
        .reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.tarace
        .map((tarace: any) => tarace.netFar)
        .reduce((a: any, b: any) => a + b, 0),
    ].map(Number);

    let taraceArray = this.floorWiseForm.controls['tarace'] as FormArray;
    if (taraceArray.controls[index]) {
      let netFarControl = taraceArray.controls[index].get('netFar');
      this.tarraceBuiltUpArea = this.floorWiseForm.value.tarace[index].builtUpArea
      if (netFarControl) {
        let netFarValue = parseFloat((this.floorWiseForm.value.tarace[index].builtUpArea - this.floorWiseForm.value.tarace[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }

    var finalSum = [baseSum, floorSum, stiltSum,taraSum].reduce((a, b) =>
      a.map((x, i) => x + b[i])
    );

    [
      this.floorWiseAreaSum.PBA,
      this.floorWiseAreaSum.AFAR,
      this.floorWiseAreaSum.NFAR
    ] = finalSum;

    this.floorWiseAreaSum.NFAR = this.floorWiseAreaSum.PBA - this.floorWiseAreaSum.AFAR;
    this.floorWiseAreaSum.TFAR = floorSum[0];
  }


  calculatePlotAreaRoadWinding() {
    // this.netPlotAreaTotal = this.areaDetailsForm.value.areaAffectedUnderRoadWidening - this.areaDetailsForm.value.plotArea
    const PL = this.areaDetailsForm.value.plotArea;
    const AAURW = this.areaDetailsForm.value.areaAffectedUnderRoadWidening;

    var newNetPlotArea: any = 0;

    newNetPlotArea = parseFloat(PL ? PL : 0) - parseFloat(AAURW ? AAURW : 0);
    newNetPlotArea = Number(newNetPlotArea > 0 ? newNetPlotArea : 0).toFixed(3);

    this.areaDetailsForm.get(['netPlotArea'])?.setValue(Number(newNetPlotArea));
  }
  myObject = {
    a: 10,
    b: -5,
    c: {
      d: 20,
      e: -8
    },
    f: {
      g: -15,
      h: {
        i: 30,
        j: -12
      }
    }
  };
  negativeValues: number[] = [];
  findNegativeValues(obj: any) {
    for (const key in obj) {
      if (typeof obj[key] === 'number') {
        if (obj[key] < 0) {
          this.negativeValues.push(obj[key]);
        }
      } else if (typeof obj[key] === 'object') {
        this.findNegativeValues(obj[key]);
      }
    }
  }
  floorWiseSubmit() {
    this.floorWiseForm.patchValue({
      totalProposedBuiltUpArea: this.floorWiseAreaSum.PBA,
    });
    this.floorWiseForm.patchValue({
      totalCoveredArea: this.floorWiseAreaSum.TFAR,
    });
    this.floorWiseForm.patchValue({
      totalAreaFreeFromFar: this.floorWiseAreaSum.AFAR,
    });
    this.floorWiseForm.patchValue({
      totoalNetFarArea: this.floorWiseAreaSum.NFAR,
    });
    this.ALLDATASTORE.floorWiseAreaModel = this.floorWiseForm.value;
    this.findNegativeValues(this.floorWiseForm.value)
    console.log("negativeValues", this.negativeValues);
    console.log("negativeValues", this.negativeValues.length != 0);

    console.log('-------', this.ALLDATASTORE.floorWiseAreaModel);
    if (this.floorWiseForm.invalid) {
      console.log('propertyDetailForm invalid');
      return
    } else if (this.floorWiseForm.value.totoalNetFarArea < 0) {
      alert("Please check Net FAR Area Value not accept nagitive value")
      return
    } else if (this.negativeValues.length > 0) {
      alert("nagitive value not accept")
      this.negativeValues = []
      this.negativeValues.length = 0
      return
    } else {
      if (this.floorWiseForm.value.totalProposedBuiltUpArea > 0) {
        console.log("data save to object", this.ALLDATASTORE.floorWiseAreaModel)
        this.selectedIndex += 1
        this.pvcdetail = false;
        // this.negativeValues=[]
      } else {
        alert('Any one field must be filled to continue');
      }
    }
    // this.negativeValues=[]
  }

  proposedVitalSubmit() {
    this.ALLDATASTORE.vitalComponentDetails = this.proposedVital.value;
    console.log('data', this.ALLDATASTORE.vitalComponentDetails);
    console.log('final--data', this.ALLDATASTORE);
    if (this.proposedVital.invalid) {
      console.log('propertyDetailForm');
    } else {
      this.selectedIndex += 1
      this.labourDetails = false;
    }
  }

  labourDepartmentSubmit() {
    this.labourDepartmentForm.get('totalWorkers')?.setValue(this.labourDepartmentForm.value.maleWorkers + this.labourDepartmentForm.value.femaleWorkers)
    console.log("labourDepartmentSubmit", this.labourDepartmentForm.value)
    if (this.labourDepartmentForm.invalid) {
      console.log('labourDepartmentForm');
    } else {
      this.selectedIndex += 1
      this.attachedDrwing = false;
      this.ALLDATASTORE.workerDetails = this.labourDepartmentForm.value;
    }
  }

  checkFileType(event: any, extensions = ['pdf', 'PDF']) {
    var fileData = event.target.files[0];
    if (!fileData) return false;
    var ext = fileData.name.split('.').slice(-1)[0];

    if (!extensions.includes(ext)) {
      alert('File type is incorrect.');
      return false;
    }
    if (fileData.size > 15728640) {
      alert('File Size must be below 15MB.');
      return false;
    }
    return true;
  }

  uploadAttechedFileDwg(event: any, fileName: any, index: number, extensions = ['dwg']) {
    var fileData = event.target.files[0];
    // var base64 = event.target.result.split(',')[1];
    if (!this.checkFileType(event, extensions)) {
      event.target.value = '';
      (this.attechmentDocument.get([fileName]) as FormArray)
        ?.at(index)
        .patchValue({
          docName: '',
          docFileName: '',
          docContentType: '',
          docByteStream: '',
        });
      return;
    };

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      console.log(base64)
      let jsonData = {
        docName: fileData.name.split(".")[0],
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: base64,
        // buildingPlanReqDetailGenId: this.reqGenId
      }
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);     
        (this.attechmentDocument.get([fileName]) as FormArray)?.at(index).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          "docName": res.data.docName,
        })

      });
    };

    // console.log("jsonData", jsonData);

    if (fileData.size > 15728640) {
      event.target.value = '';
      alert('Please Upload under 15 MB File');
      return;
    }


  }

  fileDownload(i: number, plan: any, extention = 'dwg') {
    var a = document.createElement('a');
    if (plan == 'BuildingPlan') {

      a.href = `data:application/${extention};base64,` + this.attechmentDocument.value.buildingPlan[i].docByteStream;
      a.download = `${this.attechmentDocument.value.buildingPlan[i].docFileName}`;
    } else if (plan == 'LayoutPlan') {
      a.href = `data:application/${extention};base64,` + this.attechmentDocument.value.layoutPlan[i].docByteStream;
      a.download = `${this.attechmentDocument.value.layoutPlan[i].docFileName}`;
    } else if (plan == 'otherPlan') {
      a.href = `data:application/${extention};base64,` + this.attechmentDocument.value.otherPlan[i].docByteStream;
      a.download = `${this.attechmentDocument.value.otherPlan[i].docFileName}`;
    }

    a.click();
  }

  removeDownloadFile(arrayName: any, index: number) {
    (this.attechmentDocument.get([arrayName]) as FormArray)
      .at(index)
      .patchValue({
        docName: '',
        docFileName: '',
        docContentType: '',
        docByteStream: '',
      });
  }
  understandCheck: boolean = false
  understand(data: any) {
    // console.log("data",data)
    // console.log("data value",data.target.checked)
    this.understandCheck = data.target.checked
  }
  AlldataSubmit() {
    console.log("this.attechmentDocument", this.attechmentDocument)
    if (this.attechmentDocument.invalid) {
      return
    } else {
      this.spinerLoader = true;
      this.attechmentDocument.value.otherPlan =
        this.attechmentDocument.value.otherPlan.filter((obj: any) => {
          console.log('-------', obj);
          return obj?.docByteStream || obj?.docContentType;
        });
      let data: any = localStorage.getItem('userData');
      data = JSON.parse(data);
      this.ALLDATASTORE.drawingDetails = this.attechmentDocument.value;
      // this.ALLDATASTORE.propertyDetails.colonyId = (this.ALLDATASTORE.propertyDetails.colonyId).toString();
      this.ALLDATASTORE.createdBy = data?.mcdApplicationUser.biometricId;
      this.ALLDATASTORE.updatedBy = data?.mcdApplicationUser.biometricId;
      console.log('currentUSer', this.ALLDATASTORE);
      // this.apiConstant.submitSaralForm1
      // http://172.18.1.175:9011/obps/save/sanctionform
      this.service
        .postService(this.apiConstant.submitSaralForm1, this.ALLDATASTORE)
        .subscribe(
          (res: any) => {
            setTimeout(() => {
              this.spinerLoader = true;
            }, 1000);
            console.log('successfull--res', res.data);
            let genID: any = res.data.ObpAreaDetails.buildingPlanReqDetailGenId;
            let requestID: any = res.data.ObpAreaDetails.buildingPlanReqDetailId;
            this.refreshTempDashboard(genID)

            console.log('requestID', requestID);
            const queryParams: NavigationExtras = {
              queryParams: {
                reqGenID: genID,
                reqId: requestID
              }
            };
            this.router.navigate([
              `/main/dashboard/${this.ROUTES[this.FORM_NAME]}/success/`,
              `${genID}`,
            ], queryParams);
          },
          (error) => {
            this.spinerLoader = true;
          }
        );
    }
  }
  refreshTempDashboard(genId:any){
    // let requestData: any = '?tempId=' + this.service.tempId;
    // requestData = requestData + '&requestGenId' + genId
     let urlparams = {
      'tempId':this.service.tempId,
      'requestGenId':genId

    }
    this.service.postPutService(API_PATH.propertyOwner.tempDashboardUpdate,urlparams).subscribe((res:any)=>{
      // this.ownerTempview = res.data
       //this.getArchitectDetails()
    })
  }
  saralOneView: any;
  showColonyName: string = '';
  URLData: any;

  getSingleColony(id: any) {
    let request = id;
    this.service
      .getDService(this.apiConstant.saralSingleColony, request)
      .subscribe((res: any) => {
        if (res.flag == 200) {
          this.colonyData = res.data;
          this.showColonyName = res.data[0].colonyName;
        }
      });
  }

  radioChange(event: any) {
    if (event.value == "NO") {
      this.siteLocationForm.controls["isApprovalTaken"].reset();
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
