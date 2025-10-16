import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { SARALJSON } from 'src/app/CONSTANTS/cosntant';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { NotifyRoadModalPopupComponent } from '../../dashboard/notify-road-modal-popup/notify-road-modal-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-completion-sanction',
  templateUrl: './completion-sanction.component.html',
  styleUrls: ['./completion-sanction.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class CompletionSanctionComponent {
  getRiskType!: boolean;
  spinerLoader!: boolean;
  moduleTypes!: string | null;
  reviseDetailsId!: boolean;
  reqGenId!: string | null;
  selectedIndex: number = 0;
  isTreeData: boolean = false;
  isTreeRadioButton: string = ''
  @Output() getCafTwoData: EventEmitter<any> = new EventEmitter();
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
  ChecklistForm!: FormGroup;
  undertakingForm!: FormGroup;
  underTackingDetails!: boolean;
  apiConstant = API_PATH;
  underTackingData: any;
  planDetailss!: boolean;
  displayedColumns: string[] = ['position', 'undertakings'];
  clickedRows = new Set<any>();
  displayedColumns1: string[] = ['position', 'data'];

  planDetailForm!: FormGroup;
  planDetailShow: boolean = false;
  showUndertaking: boolean = false;
  siteLocationForm!: FormGroup;
  ALLDATASTORE: any = SARALJSON;
  propertyDetails!: boolean;
  FORM_NAME = "";
  buildingType: any;
  planType: any = [{ id: 1, name: 'Fresh' }];
  buildingSubTypes: any = [];
  colonyData: any;
  attechDrowningLabelName!: string;
  labourDetailsTab!: boolean;
  zoneData: any;
  propertyDetailForm!: FormGroup;
  ownerCheckBoxForm!: FormGroup;
  areaCheckBoxForm!: FormGroup;
  floorWiseCheckBoxForm !: FormGroup;
  labourCheckBoxForm!: FormGroup;
  areaDetailsForm: any;
  floorWiseForm: any;
  wardData: any;
  districtData: any;
  ownerDetails!: boolean;
  houseTax = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  namesOfRoad: any;
  areaDetails!: boolean;
  floorWiseArea!: boolean;
  pvcdetail!: boolean;
  labourDetails!: boolean;
  attachedDrwing!: boolean;
  FROM_TITLE!: string;
  plotAreaValue: number = 0;
  AESDetailsForm!: FormGroup;
  structuralEng!: boolean;
  saralOneView: any;
  byLowErrorReport: any;
  byLowErrorReportFile: any;
  saral1Loaded!: boolean;
  architectLicenceNumberData: any;
  saralTwoView: any;
  renderTwo = false;
  activeUser: any;
  nocHistory: any;
  isPlinthStatus: any;
  showPreviousOwnerDetails!: boolean;
  docFileCount: number = 0;
  userIdProf: any;
  OWNER_TYPES: any = {
    "individualOwner": false,
    "privateCompony": false,
    "partnership": false,
    "otherOwner": false,
  };
  architectureDetailsModel!: FormGroup
  alertMessage: string = '';
  runtimeVariables: { [key: number]: any } = {};
  runtimeVariablesPvt: { [key: number]: any } = {};
  runtimeVariablesPartner: { [key: number]: any } = {};
  runtimeVariablesOther: { [key: number]: any } = {};
  showAreaDetails: boolean = false;
  showFloorAreaDetails: boolean = false;
  showStructureEngineer!: boolean;

  success = false
  URL = ""
  genId = ""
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
  showBuildPic!: boolean;
  showOwnerDoc!: boolean;
  constructor(private router: Router,
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private service: McdService,
    private dialogRef: MatDialog,
    public datepipe: DatePipe,
  ) {
    // this.moduleTypes = this.activatedRoute.snapshot.params.status;

    this.activatedRoute.paramMap.subscribe(params => {
      this.moduleTypes = params.get("status")
    })
    console.log("moduleTypes==============", this.moduleTypes);
    // reqGenID=303749
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.reqGenId = queryParams.params.reqGenID;
    this.genId = queryParams.params.reqId
    console.log("moduleTypes==============", this.reqGenId);

    //console.log("workFlowDetail", this.apiConstant.Plinth.workFlowDetail);


  }
  SupervisionForm!: FormGroup;
  structureEngineerForm!: FormGroup;
  showJalBoard!: boolean;
  showlabour!: boolean;
  showAtch!: boolean;
  moduleType: any;
  ngOnInit(): void {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.moduleType = queryParams.params.modID
    this.FORM_NAME = this.getFormName();
    this.getSE();
    this.getsuperVisorLicenceNumber();
    this.buildsupervisionIIForm();
    this.buildstructuralEngineerDetailsForm();
    this.areaDetailsTab = false
    this.ownerAreaDetailTab = false
    this.floorWiseTab = false
    this.pvtTab = false
    this.attachDrwingTab = false
    this.ownrShipDoc = false
    this.supervisiontwo = false
    this.seTab = false
    this.djbTab = false
    this.lbrTab = false
    // this.buildArchitectureDetailsModel()
    this.architectureDetailsModel = this.fb.group({
      // individualOwner: this.fb.array([ this.newIndivisualOwnerNew()]),
      // privateCompany : this.fb.array([this.newPvtCompany()]),
      // partnership: this.fb.array([this.newPartnershipProperty()]),
      // otherOwner: this.fb.array([this.newPartnershipProperty()]),
    })
    this.isTreeRadioButton = 'Y'
    this.buildPlanDetailForm();
    this.buildundertakingForm();
    this.buildChecklistForm();
    this.buildpropertyDetailForm();
    this.buildareaDetailsForm();
    this.getUnderTackingData();
    this.getZone();
    this.buildFloorWiseForm();
    this.calculateTotalAreas()
    // this.floorWiseForm.valueChanges.subscribe(() => {
    //   this.calculateTotalAreas();
    // });
    this.getViewAllDataSaralOne();
    this.getViewAllDataSaralTwo();
    this.ownerCheckBoxDetailForm();

    this.attechmentDocumentForm();
    this.buildProposedVitalForm();
    // this.buildLabourDepartmentForm();
    this.buildSiteLocationForm();
    this.sameAsPreviousForm();
    this.buildDelhiJalBoardForm();
    this.buildbuildingPhotographForm();
    this.buildlabourDepartmentDetailsForm();

    // 

    this.addTreePhotographInside(1)
    this.addTreePhotographOutside()
    this.areaCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showAreaDetails = true;
          console.log('Value is ' + this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showAreaDetails = false;
          this.ownerAreaDetailTab = true;
        }
      }
    );

    // this.floorWiseCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
    //   (value: any) => {
    //     console.log(value + "value is");
    //     if (value) {
    //       this.showFloorAreaDetails = true;
    //       console.log('Value is ' + this.saralTwoView.areaDetails.plotArea);
    //     } else {
    //       this.showFloorAreaDetails = false;
    //       this.floorWiseTab = true;
    //     }
    //   }
    // );
    this.structureEngineerForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showStructureEngineer = true;
          console.log('Value is ' + this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showStructureEngineer = false;
          this.seTab = true;
        }
      }
    );
    this.jalBoardFormCheck.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showJalBoard = true;
          console.log('Value is ' + this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showJalBoard = false;
          this.djbTab = true;
        }
      }
    );
    this.SupervisionForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showSuperVision = true;
          console.log('Value is ' + this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showSuperVision = false;
          this.supervisiontwo = true;
        }
      }
    );
    this.labourCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showlabour = true;
          console.log('Value is ' + this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showlabour = false;
          this.labourDetailsTab = true;
        }
      }
    );
    this.buildPicCheckBox.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showBuildPic = true;

        } else {
          this.showBuildPic = false;
        }
      }
    );
    this.ownerDocCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showOwnerDoc = true;

        } else {
          this.showOwnerDoc = false;
          this.ownrShipDoc = true
        }
      }
    );

    this.listOwnerShipForm = this.fb.group({
      listOwnerShipDocFileDoc: this.fb.array([this.addOwnerShipDocs()])
    });

    this.SupervisionForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showSuperVision = true;

        } else {
          this.showSuperVision = false;
          this.supervisiontwo = true;
        }
      }
    );

    this.vitalCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showVitalComponent = true;

        } else {
          this.showVitalComponent = false;
          this.pvtTab = true;
        }
      }
    );


    this.atchDrawingCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showAtch = true;

        } else {
          this.showAtch = false;
          this.attachDrwingTab = true;
        }
      }
    );

    this.underTackingDetails = false;
    this.planDetailss = false;
    this.propertyDetails = false;
    this.ownerDetails = false;
    this.areaDetails = false;
    this.floorWiseArea = false;
    this.pvcdetail = false;
    this.labourDetails = false;
    this.attachedDrwing = false;
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    let filtertData = data.mcdApplicationUser.biometricId;


    this.getArchitechtureData(filtertData.toLowerCase());

    this.propertyDetailForm.get(['fallsOnNotifiedRoad'])?.valueChanges.subscribe(
      (value) => {
        const controlList = ['notifiedRoad', 'nameOfTheRoad', 'stretch', 'row']
        for (const control of controlList) {
          this.propertyDetailForm.get([control])?.reset();

          if (value === 'NO') {
            this.propertyDetailForm.get([control])?.clearValidators();
            this.propertyDetailForm.get([control])?.updateValueAndValidity();
          } else {
            this.propertyDetailForm.get([control])?.addValidators([Validators.required]);
            this.propertyDetailForm.get([control])?.updateValueAndValidity();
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
        })
      }
    );



    this.areaDetailsForm.controls['isCornerPlot'].valueChanges.subscribe(
      (value: any) => {
        this.areaDetailsForm.get(['plotArea'])?.setValue(0);
        this.calculatePlotAreaRoadWinding();
      }
    );

    this.areaDetailsForm.controls[
      'isAreaUnderRoadWidening'
    ].valueChanges.subscribe((value: any) => {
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
    if (localStorageJson.role == '22-11') {
      this.plotAreaValue = 500;
    } else if (localStorageJson.role == '22-12') {
      this.plotAreaValue = 200;
    } else {
      this.plotAreaValue = 100000000000;
    }

  }
  showSuperVision!: Boolean;
  buildPicCheckBox!: FormGroup;
  vitalCheckBoxForm!: FormGroup;
  atchDrawingCheckBoxForm!: FormGroup;
  ownerDocCheckBoxForm!: FormGroup;
  sameAsPreviousForm() {
    this.areaCheckBoxForm = this.fb.group({
      samePrevious: [''],
      iOwner: [''],
      address: [''],
      ltdCompany: [''],
      cmpany: [''],
      other: ['']
    })
    this.floorWiseCheckBoxForm = this.fb.group({
      samePrevious: [''],
    })
    this.structureEngineerForm = this.fb.group({
      samePrevious: [''],
    })
    this.SupervisionForm = this.fb.group({
      samePrevious: [''],
    });
    this.jalBoardFormCheck = this.fb.group({
      samePrevious: [''],
    })
    this.labourCheckBoxForm = this.fb.group({
      samePrevious: [''],
    })
    this.vitalCheckBoxForm = this.fb.group({
      samePrevious: [''],
    })
    this.buildPicCheckBox = this.fb.group({
      samePrevious: [''],
    })
    this.atchDrawingCheckBoxForm = this.fb.group({
      samePrevious: [''],
    });
    this.ownerDocCheckBoxForm = this.fb.group({
      samePrevious: [''],
    });
  }

  previousStep() {
    this.selectedIndex -= 1;

  }
  buildingPhotographForm!: FormGroup;

  buildbuildingPhotographForm() {
    this.buildingPhotographForm = this.fb.group({
      photoGraphDetails: this.fb.array([this.buildingPhoto(), this.buildingPhoto()], [Validators.minLength(1), Validators.maxLength(10)])
    })
  }

  buildingPhoto() {
    return this.fb.group({
      docName: ["", [Validators.required]],
      docContentType: ["", []],
      docFileName: ["", []],
      docByteStream: ["", []],
      docUUID: [""]
    })
  }
  get buildingPhotographDocument(): FormArray {
    return this.buildingPhotographForm.get('photoGraphDetails') as FormArray
  }
  addbuildingPhotograph() {
    this.buildingPhotographDocument.push(this.buildingPhoto())
  }
  removebuildingPhotograph(data: any) {
    this.buildingPhotographDocument.removeAt(data)
  }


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
  removeTreePhotographInside(index: number) {
    console.log("isTreeInsideCount remove:- ", this.isTreephotoGraphInside.value.length);
    this.isTreephotoGraphInside.removeAt(index);
  }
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
  removeTreePhotographOutside(index: number) {
    console.log("isTreephotoGraphOutside remove:- ", this.isTreephotoGraphOutside.value.length);
    this.isTreephotoGraphOutside.removeAt(index);
  }
  get isTreephotoGraphOutside() {
    return this.djbDetails.get('isTreephotoGraphOutside') as FormArray;
  }

  superVisorDetails!: FormGroup;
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
      buildingPlanReqDetailGenId: this.reqGenId,
      supervisorType: ["SV"]
    });
    (this.superVisorDetails as FormGroup).disable();
    (this.superVisorDetails as FormGroup).get(['licenseNum'])?.enable()
  }
  structuraldetails!: FormGroup;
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
  djbDetails!: FormGroup;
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
  labourDetailsForm!: FormGroup;
  buildlabourDepartmentDetailsForm() {
    this.labourDetailsForm = this.fb.group({
      startOfConstructionDate: ['', [Validators.required]],
      endOfConstructionDate: ['', [Validators.required]]
    })
  }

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
    } else if (this.router.url.includes("revise-Details")) {
      this.FROM_TITLE = 'Revise Scheme of Building Plan'
      this.ALLDATASTORE.obpModuleType = 8
      return 'SANCTION'
    }
    return ''
  }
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

  floorWiseTab: boolean = true;
  floorWiseSubmit() {
    if (this.floorWiseForm.invalid) {
      console.log(this.floorWiseForm);
    } else {
      this.ALLDATASTORE.floorWiseAreaModel = this.floorWiseForm.value;
      this.selectedIndex += 1
      this.floorWiseTab = false;
      this.attachDrwingTab = false;
    }

    /** this.floorWiseForm.patchValue({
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
         this.floorWiseTab = false;
         this.pvcdetail = false;
         // this.negativeValues=[]
       } else {
         alert('Any one field must be filled to continue');
       }
     }
      */
    // this.negativeValues=[]
  }

  get ownershipDocuments(): FormArray {
    return this.listOwnerShipForm.get('listOwnerShipDocFileDoc') as FormArray
  }

  selectDocumentOwnership(index: any) {
    if (this.ownershipDocuments.at(index).value.documentType != "Other") {
      this.remReq(index)
      return false
    }
    this.addReq(index)
    return true
  }
  addReq(index: number): void {
    (this.listOwnerShipForm.get(['listOwnerShipDocFileDoc']) as FormArray).at(index).get(['nameOfDocument'])?.addValidators([Validators.required]);
    //  (this.listOwnerShipForm.get(['listOwnerShipDocFileDoc']) as FormArray).at(index).get(['nameOfDocument'])?.updateValueAndValidity()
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
    this.ownershipDocuments.removeAt(data)
  }

  OtherFileDownload: [] | any = [];

  // Old changes 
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
        docName: "",
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: base64,
        buildingPlanReqDetailGenId: this.reqGenId
      }
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);     
        (this.attechmentDocument.get([fileName]) as FormArray)?.at(index).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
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
  convertByteStreamToUUID(fileData: any, event: any, form: any, inputList: string, index: any, docType: any) {
    let jsonData = {
      docName: "",
      docFileName: fileData.name,
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      buildingPlanReqDetailGenId: this.reqGenId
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
  // old
  //OWNER pic upload
  uploadPhoto(event: any, arrList: string, parentIndex: number, att: string) {
    var fileData = event.target.files[0]
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    var inputValue = ""
    // console.log("jsonData", jsonData);

    if (fileData.size > 15728640) {
      event.target.value = '';
      alert('Please Upload under 15 MB File');
      return;
    }
    reader.onload = (event: any) => {
      inputValue = event.target.result;
      let jsonData = {
        docName: "",
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        buildingPlanReqDetailGenId: this.reqGenId
      }
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);     
        (this.architectureDetailsModel.get([arrList]) as FormArray)?.at(parentIndex).get([att])?.patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
        })

      });
    }



  }

  uploadFile(event: any, form: any, inputList: string, index: number = 0, docType: string) {
    console.log("Form", form);
    console.log("Input List", inputList);
    const fileData = event.target.files[0];
    console.log("FileData", fileData);

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      // var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      this.convertByteStreamToUUID(fileData, event, form, inputList, index, docType);
    };
  }


  // uploadFile(event: any, parentIndex: number, childIndex: number, arrList: string) {
  //   if (!this.checkFileType(event)) {
  //     event.target.value = "";
  //     ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
  //       "docFileName": "",
  //       "docContentType": "",
  //       "docByteStream": "",
  //       "docName": ""
  //     })
  //     return
  //   }
  //   var fileData = event.target.files[0]
  //   let reader = new FileReader();
  //   reader.readAsDataURL(event.target.files[0]);
  //   var inputValue = ""
  //   reader.onload = (event: any) => {
  //     inputValue = event.target.result;
  //     ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
  //       "docFileName": fileData.name.split(".")[1],
  //       "docContentType": fileData.name.split(".")[1],
  //       "docByteStream": inputValue.split(",")[1],
  //       "docName": fileData.name.split(".")[0]
  //     })
  //     console.log("in onload function", (this.architectureDetailsModel.value));

  //   }
  // }
  //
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
        docName: "",
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        buildingPlanReqDetailGenId: this.reqGenId
      }
      // console.log("jsonData", jsonData);
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);     
        ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
        })

      });
      console.log("in onload function", (this.architectureDetailsModel.value));

    }
  }



  ownershipDocumentDetailsFile(event: any, count: number, formName: any, formArrayName: string, docType: string) {
    if (!this.checkFileType(event)) {
      event.target.value = "";
      return
    }
    var fileData = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      // var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      this.convertByteStreamToUUID(fileData, event, formName, formArrayName, count, docType);
    };


  }

  // convertByteStreamToUUID(fileData: any, event: any, formName: any, formArrayName: string, count: any, docType: any) {
  //   let jsonData = {
  //     docName: "",
  //     docFileName: "",
  //     docContentType: "",
  //     docByteStream: "",
  //     buildingPlanReqDetailGenId: this.reqGenId
  //   }
  //   // console.log("jsonData", jsonData);
  //   this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
  //     // console.log("responseData======", res);     
  //     (formName.get([formArrayName]) as FormArray)?.at(count).patchValue({
  //       "docFileName": res.docFileName,
  //       "docContentType": res.docContentType,
  //       "docUUID": res.docUUID,
  //       "doctype": docType
  //     })

  //   });
  //   // console.log("Heloooooooo",(form.get([inputList]) as FormArray)?.at(index));
  // }


  pvtTab: boolean = true;
  proposedVitalSubmit() {
    this.ALLDATASTORE.vitalComponentDetails = this.proposedVital.value;
    console.log('data', this.ALLDATASTORE.vitalComponentDetails);
    console.log('final--data', this.ALLDATASTORE);
    if (this.proposedVital.invalid) {
      console.log('propertyDetailForm');
    } else {
      this.selectedIndex += 1;
      this.pvtTab = false;
    }
  }
  attachDrwingTab: boolean = true;
  attachDocumentSubmit() {
    this.attechmentDocument.value.otherPlan =
      this.attechmentDocument.value.otherPlan.filter((obj: any) => {
        console.log('-------', obj);
        return obj?.docByteStream || obj?.docContentType;
      });
    this.ALLDATASTORE.drawingDetails = this.attechmentDocument.value;
    console.log('Attachment Value is ' + this.ALLDATASTORE.drawingDetails);
    if (this.attechmentDocument.invalid) {
      console.log('propertyDetailForm');
    } else {
      this.selectedIndex += 1
      this.attachDrwingTab = false;
    }
  }
  structuralEngineerDetailsSubmit() {
    this.ALLDATASTORE.structuraldetails = this.structuraldetails.getRawValue()
    // console.log("structuraldetails", this.ALLDATASTORE)
    this.hideStructuralEngineer();
  }
  delhiJalBoardSubmit() {
    console.log("this.djbDetails.value", this.jalBoardFormCheck.value?.samePrevious)
    if (this.jalBoardFormCheck.value?.samePrevious == true) {

    }
    /**
         * {
        "isWaterConnection": "No",
        "noOfConn": "",
        "connectionNumber": "",
        "appType": "null",
        "isTree": "N",
        "isNoTree": "",
        "isTreePhotographInside": [
            {
                "docName": "",
                "docContentType": null,
                "docFileName": null,
                "docByteStream": null,
                "docUUID": null
            }
        ],
        "isTreephotoGraphOutside": [
            {
                "docName": "",
                "docContentType": null,
                "docFileName": null,
                "docByteStream": null,
                "docUUID": null
            }
        ]
    }
 */
    // this.djbDetails.patchValue({
    //   // isWaterConnection: this.saralTwoView.djbDetails.isWaterConnection,
    //   // noOfConn: this.saralTwoView.djbDetails.noOfConn,
    //   // connectionNumber: this.saralTwoView.djbDetails.connectionNumber,
    //   // appType: this.saralTwoView.djbDetails.appType,
    //   // isTree: this.saralTwoView.djbDetails.isTree,
    //   // isNoTree: this.saralTwoView.djbDetails.isNoTree,
    //   // isTreePhotographInside: this.saralTwoView.djbDetails.isTreePhotographInside,
    //   // isTreephotoGraphOutside: this.saralTwoView.djbDetails.isTreephotoGraphOutside,
    // })

    if (this.djbDetails.value?.isTree == 'Y') {
      if (this.djbDetails.value.isTreePhotographInside[0].docUUID == null && this.djbDetails.value.isTreephotoGraphOutside[0].docUUID == null) {
        alert("please upload the file")
        return
      }
    }
    else if (this.djbDetails.value?.isTree == 'N') {
      if (this.djbDetails.value.isNoTree != true) {
        alert("please click the checkbox of i agree")
        return
      }
    }
    console.log("this.djbDetails.value", this.djbDetails.value)
    this.ALLDATASTORE.djbDetails = this.djbDetails.value;
    this.nextStep13();
  }
  addOwnerShipDocs() {
    return this.fb.group({
      documentType: ['', [Validators.required]],
      nameOfDocument: [''],
      docName: [''],
      docContentType: [''],
      docFileName: ['', [Validators.required]],
      docByteStream: ['', []],
      docUUID: ['']
    })
  }
  listOwnerShipForm!: FormGroup
  submitListOwnerShipForm() {
    this.ALLDATASTORE.listOwnerShipDocFileDoc = this.listOwnerShipForm.value.listOwnerShipDocFileDoc;
    console.log("listOwnerShipDocFileDoc", this.ALLDATASTORE.listOwnerShipDocFileDoc);
    this.hideOwnership();
  }
  supervisionIIFormSubmit() {
    this.ALLDATASTORE.superVisorDetails = this.superVisorDetails.getRawValue()
    this.hideSupervisipn();
  }

  superVisorLicenceNumbers: any = [];
  getsuperVisorLicenceNumber() {
    let requestData;
    this.service.getService(this.apiConstant.supervisor2LicenceNo, requestData).subscribe((res: any) => {
      this.superVisorLicenceNumbers = res.data
      if (res.flag == 200) {
      }
    })
  }

  SENumbers: object | any = {};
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


  hideOtherTabs!: boolean;
  ownerCheckBoxDetailForm() {
    this.ownerCheckBoxForm = this.fb.group({
      samePrevious: [''],
    })

    this.ownerCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value: any) => {
        console.log(value + "value is");
        if (value) {
          this.showPreviousOwnerDetails = true;
          this.hideOtherTabs = true;
          console.log('Value is ' + this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showPreviousOwnerDetails = false;
          this.hideOtherTabs = false;
          this.areaDetailsTab = true;
        }
      }
    );

  }
  nextPlanDetails() {
    this.selectedIndex += 1;
  }
  ownerAreaDetailTab: boolean = true;
  areaDetailsSubmit() {
    if (this.areaDetailsForm.invalid) {
      return
    } else {
      this.ALLDATASTORE.areaDetails = this.areaDetailsForm.value;
      console.log('data', this.areaDetailsForm.value);
      this.selectedIndex += 1;
      this.ownerAreaDetailTab = false;
    }
  }

  labourDepartmentDetailsSubmit() {

    this.labourDetailsForm.value.startOfConstructionDate = this.datepipe.transform(this.labourDetailsForm.get(['startOfConstructionDate'])?.value, 'dd-MM-yyyy')
    this.labourDetailsForm.value.endOfConstructionDate = this.datepipe.transform(this.labourDetailsForm.get(['endOfConstructionDate'])?.value, 'dd-MM-yyyy')
    this.ALLDATASTORE.labourDetails = this.labourDetailsForm.value
    console.log("labourDepartmentDetailsForm", this.ALLDATASTORE)
    this.hideLabr();
  }

  photographSubmit() {
    console.log("this.buildingPhotographForm.value.photoGraphDetails", this.buildingPhotographForm.value.photoGraphDetails)
    console.log("value " + this.buildingPhotographForm.valid)
    this.ALLDATASTORE.photoGraphDetails = this.buildingPhotographForm.value.photoGraphDetails

    // let requestID = 123456;
    // this.router.navigate(['/main/dashboard/saralBuildingPlan/successFinal', `${requestID}`]);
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
      this.showPreviousOwnerDetails = false;
    } else if (ownerType === 'privateCompony') {
      this.showPreviousOwnerDetails = false;
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPvtCompany()]))
    } else if (ownerType === 'partnership') {
      this.showPreviousOwnerDetails = false;
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPartnershipProperty(ownerType)]))
    } else {
      this.showPreviousOwnerDetails = false;
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPartnershipProperty(ownerType)]))
    }
    return
  }

  getIDProfArrayOther(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionOther(parentIndex);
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
        docByteStream: ['', [Validators.required]],
        docUUID: ['']
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', [Validators.required]],
        docUUID: ['']
      })])
    })
  };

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
        docByteStream: ['', []],
        docUUID: ['']
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', []],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', []],
        docUUID: ['']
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
        docByteStream: ['', []],
        docUUID: ['']
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', []],
        docUUID: ['']
      })]),
      signatoryFile: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: ['', []],
        docUUID: ['']
      })
    });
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
  areaDetailsTab: boolean = true;
  submitArchitectureDetailsModel() {
    if (Object.keys(this.architectureDetailsModel.value).length == 0) {
      alert("please check any checkbox")
      return
    }
    this.ALLDATASTORE.architectureDetailsModel = this.architectureDetailsModel.value;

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
    // if (this.architectureDetailsModel.invalid) {
    //   return
    // }
    // this.architectureDetailsModel.patchValue(this.architectureDetailsModel.value.ownerName)
    let dummyTest = this.architectureDetailsModel.value.individualOwner
    // for(let i=0;i<dummyTest.length;i++){
    // dummyTest[i].ownerName=(dummyTest[i].ownerName).toUpperCase();
    // }
    console.log("dummyTest", dummyTest);
    console.log("architectureDetailsModel==>", this.architectureDetailsModel);
    this.selectedIndex += 1;
    this.areaDetails = false;
    this.areaDetailsTab = false;
  }

  ValidationError(data: any) {
    console.log("this.architectureDetailsModel.value.pinCode", this.architectureDetailsModel.value.pinCode)
  }


  salutation: any = ['Mr.', 'Ms.', 'Miss.', 'M/S.', 'Mrs.'];
  getPhotoProoffileDoc(parentIndex: number, arrList: string) {
    return ((this.architectureDetailsModel?.get([arrList])) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray;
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
  nextStep() {
    this.selectedIndex = +1;
  }
  nextStep3() {
    this.selectedIndex += 1
  }
  proposedVitalNext() {
    this.selectedIndex += 1;
    this.pvtTab = false;
  }
  supervisiontwo: boolean = true;
  hideSupervisipn() {
    this.selectedIndex += 1;
    this.supervisiontwo = false;
  }
  djbTab: boolean = true;
  nextStep13() {
    this.selectedIndex += 1;
    this.djbTab = false;
  }
  lbrTab: boolean = true;
  hideLabr() {
    this.selectedIndex += 1;
    this.lbrTab = false;
  }
  addNewRowData: any = [];
  addNewRow() {
    this.addNewRowData.push(+1)
    console.log(this.addNewRowData)
    // alert("hello")
  }
  ownrShipDoc: boolean = true;
  hideOwnership() {
    this.selectedIndex += 1;
    this.ownrShipDoc = false;
  }
  seTab: boolean = true;
  hideStructuralEngineer() {
    this.selectedIndex += 1;
    this.seTab = false;
  }
  nextFloorWise() {
    this.selectedIndex += 1;
    this.floorWiseTab = false;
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

  calculate(index: number) {
    var baseSum = [
      this.floorWiseForm.value.basement.map((basement: any) => basement.builtUpArea).reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.basement.map((basement: any) => basement.areaFreeFAR).reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.basement.map((basement: any) => basement.netFar).reduce((a: any, b: any) => a + b, 0),
    ].map(Number);

    let basementArray = this.floorWiseForm.controls['basement'] as FormArray;
    if (basementArray.controls[index]) {
      let netFarControl = basementArray.controls[index].get('netFar');
      if (netFarControl) {
        let netFarValue = parseFloat((this.floorWiseForm.value.basement[index].builtUpArea - this.floorWiseForm.value.basement[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }

    var floorSum = [
      this.floorWiseForm.value.floor.map((floor: any) => floor.builtUpArea).reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.floor.map((floor: any) => floor.areaFreeFAR).reduce((a: any, b: any) => a + b, 0),
      this.floorWiseForm.value.floor.map((floor: any) => floor.netFar).reduce((a: any, b: any) => a + b, 0),
    ].map(Number);

    let arrayControl = this.floorWiseForm.controls['floor'] as FormArray;
    let floorWiseValue;
    if (arrayControl.controls[index]) {
      let netFarControl = arrayControl.controls[index].get('netFar');
      floorWiseValue = netFarControl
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
      if (netFarControl) {
        let netFarValue = parseFloat((this.floorWiseForm.value.stilt[index].builtUpArea - this.floorWiseForm.value.stilt[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }

    var finalSum = [baseSum, floorSum, stiltSum].reduce((a, b) =>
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
  numberOfConnectionArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  connectionNumber: boolean = false;
  numberOfConnection: boolean = false;
  haveConnection(data: any) {
    if (!data) {
      this.connectionNumber = false;
      this.djbDetails.get(['connectionNumber'])?.clearValidators();
      this.djbDetails.get(['connectionNumber'])?.reset();
      this.djbDetails.get(['noOfConn'])?.setValidators([Validators.required]);
      this.djbDetails.get(['noOfConn'])?.updateValueAndValidity();
      return
    }
    this.connectionNumber = true;
    this.djbDetails.get(['noOfConn'])?.clearValidators();
    this.djbDetails.get(['noOfConn'])?.reset();
    this.djbDetails.get(['connectionNumber'])?.setValidators([Validators.required]);
    this.djbDetails.get(['connectionNumber'])?.updateValueAndValidity();
  }

  attachDrawing() {
    this.selectedIndex += 1;
  }
  attechmentDocument!: FormGroup;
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
  ownershipDocumenttyp = [
    'Perpetual Lease Dead',
    'Lease Dead',
    'Conveyance Dead',
    'Sale Dead',
    'Relinquishment Dead',
    'Gift Dead',
    'Will',
    'Mutation from DDA/L&DO',
    'GPS/SPA',
    'NOC from lessor',
    'Other ownership Document',
    'Resolution in favour of Signatory',
    'Other',
  ]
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
          docUUID: ['']
        })],
        [Validators.maxLength(10)]
      ),
    });
  }

  get layoutPlan(): FormArray {
    return this.attechmentDocument.get('layoutPlan') as FormArray;
  }

  get buildingPlan(): FormArray {
    return this.attechmentDocument.get('buildingPlan') as FormArray;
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
        docUUID: ''
      })
    );
  }
  removemoreOtherDocument(data: any) {
    this.otherPlan.removeAt(data);
  }



  fileDownload(i: number, plan: any, extention = 'dwg') {
    var a = document.createElement('a');
    if (plan == 'BuildingPlan') {

      a.href = `data:application/${extention},` + this.attechmentDocument.value.buildingPlan[i].docUUID;
      a.download = `${this.attechmentDocument.value.buildingPlan[i].docFileName}`;
    } else if (plan == 'LayoutPlan') {
      a.href = `data:application/${extention},` + this.attechmentDocument.value.layoutPlan[i].docUUID;
      a.download = `${this.attechmentDocument.value.layoutPlan[i].docFileName}`;
    } else if (plan == 'otherPlan') {
      a.href = `data:application/${extention},` + this.attechmentDocument.value.otherPlan[i].docUUID;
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

  fileTypeForm() {

    return this.fb.group({
      docContentType: ['',],
      docFileName: ['', Validators.required],
      docName: ['',],
      docByteStream: ['',],
      docUUID: ['']
    });
  }

  understandCheck: boolean = false
  understand(data: any) {
    // console.log("data",data)
    // console.log("data value",data.target.checked)
    this.understandCheck = data.target.checked
  }
  ROUTES: any = {
    'SARAL': 'saralBuildingPlan',
    'UPTO500': 'upto500BuildingPlan',
    'SANCTION': 'sanctionBuildingPlan'
  }
  showVitalComponent!: boolean;
  jalBoardFormCheck!: FormGroup;
  AlldataSubmit() {

    this.spinerLoader = true;

    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);

    this.ALLDATASTORE.planDetails = this.saralTwoView.planDetails;
    this.ALLDATASTORE.propertyDetails = this.saralTwoView.propertyDetails;
    this.ALLDATASTORE.architectLicenceNumberData = this.architectLicenceNumberData;
    this.ALLDATASTORE.geoCordinate = this.saralTwoView.geoCordinate;
    this.ALLDATASTORE.areaDetails = this.saralTwoView.areaDetails;
    this.ALLDATASTORE.labourDetails = this.saralTwoView.labourDetails;
    this.ALLDATASTORE.superVisorDetails = this.saralTwoView.superVisorDetails;
    this.ALLDATASTORE.structuraldetails = this.saralTwoView.structuraldetails;


    this.ALLDATASTORE.vitalComponentDetails = this.saralTwoView.vitalComponentDetails;
    this.ALLDATASTORE.startOfConstructionDate = this.saralTwoView.startOfConstructionDate;
    if (this.showPreviousOwnerDetails) {
      this.ALLDATASTORE.architectureDetailsModel = this.saralTwoView.architectureDetailsModel;
    }


    if (this.showAreaDetails) {
      this.ALLDATASTORE.areaDetails = this.saralTwoView.areaDetails;
    }
    if (this.showFloorAreaDetails) {
      this.ALLDATASTORE.floorWiseAreaModel = this.saralTwoView.floorWiseAreaModel
    }
    // if (this.showSuperVision) {
    //   this.ALLDATASTORE.superVisorDetails = this.saralTwoView.superVisorDetails;
    // }
    // if (this.showStructureEngineer) {
    //   this.ALLDATASTORE.structuraldetails = this.saralTwoView.structuraldetails;
    // }
    if (this.showVitalComponent) {
      this.ALLDATASTORE.vitalComponentDetails = this.saralTwoView.vitalComponentDetails
    }
    // if (this.showJalBoard) {
    //   this.ALLDATASTORE.djbDetails = this.saralTwoView.djbDetails
    // }
    // if (this.showlabour) {
    //   this.ALLDATASTORE.labourDetails = this.saralTwoView.labourDetails;
    // }
    if (this.showBuildPic) {
      this.ALLDATASTORE.photoGraphDetails = this.saralTwoView.photoGraphDetails
    }
    if (this.showAtch) {
      this.ALLDATASTORE.drawingDetails = this.saralTwoView.drawingDetails;
    }
    if (this.showOwnerDoc) {
      this.ALLDATASTORE.listOwnerShipDocFileDoc = this.saralTwoView.listOwnerShipDocFileDoc;
    }

    this.ALLDATASTORE.createdBy = data?.mcdApplicationUser.biometricId;
    this.ALLDATASTORE.updatedBy = data?.mcdApplicationUser.biometricId;
    this.ALLDATASTORE.obpModuleType = 9;
    this.ALLDATASTORE.buildingPlanReqDetailId = this.saralTwoView.buildingPlanReqDetailId;
    //this.ALLDATASTORE.updatedBy = this.saralTwoView.obpModuleType;
    console.log('currentUSer', this.ALLDATASTORE);
    // this.apiConstant.submitSaralForm1
    // http://172.18.1.175:9011/obps/save/sanctionform
    this.service
      .postService(this.apiConstant.completionCertificate.completionFormDataSubmitOnCAf1Caf2, this.ALLDATASTORE)
      .subscribe(
        (res: any) => {
          this.spinerLoader = true;
          console.log('successfull--res-------------------', res.data);
          this.spinerLoader = false;
          let genID: any = res.data.obp_building_plan_req.buildingPlanReqDetailGenId;
          let requestID: any = res.data.obp_building_plan_req.buildingPlanReqDetailId;

          console.log('requestID', requestID);
          const queryParams: NavigationExtras = {
            queryParams: {
              reqGenID: genID,
              reqId: requestID
            }
          };
          this.URL = `main/dashboard/revise-dashboard/formView?reqGenID=${genID}&reqId=${requestID}`;
          this.spinerLoader = false
          this.success = true
          // this.router.navigate([
          //   `/main/dashboard/${this.ROUTES[this.FORM_NAME]}/success/`,
          //   `${genID}`,
          // ],queryParams);
        },
        (error) => {
          this.spinerLoader = false;
        }
      );

  }




  getArchitechtureData(user: string) {
    let request: any = encodeURIComponent(user)
    console.log("request", request)
    console.log("user", user)
    let requestData: any = '?licenceNo=' + request;
    console.log("get active user data", requestData)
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

  calculatePlotAreaRoadWinding() {
    // this.netPlotAreaTotal = this.areaDetailsForm.value.areaAffectedUnderRoadWidening - this.areaDetailsForm.value.plotArea
    const PL = this.areaDetailsForm.value.plotArea;
    const AAURW = this.areaDetailsForm.value.areaAffectedUnderRoadWidening;

    var newNetPlotArea: any = 0;

    newNetPlotArea = parseFloat(PL ? PL : 0) - parseFloat(AAURW ? AAURW : 0);
    newNetPlotArea = Number(newNetPlotArea > 0 ? newNetPlotArea : 0).toFixed(3);

    this.areaDetailsForm.get(['netPlotArea'])?.setValue(Number(newNetPlotArea));
  }
  buildChecklistForm() {
    this.ChecklistForm = this.fb.group({
      agree: ['true'],
    });
  }
  buildundertakingForm() {
    this.undertakingForm = this.fb.group({
      agree: ['true'],
    });
  }
  buildPlanDetailForm() {
    this.planDetailForm = this.fb.group({
      planTypeId: ['', [Validators.required]],
      buildingType: ['', [Validators.required]],
      buildingSubTypeId: ['', [Validators.required]],
    });
  }

  architectEngSubmit() {
    this.structuralEng = false;
    this.selectedIndex += 1;
  }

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
  //


  // to get details from view api 

  getViewAllDataSaralTwo() {
    let requestData: any = this.reqGenId;
    this.service.getDService(this.apiConstant.completionCertificate.completionDashboardViewData, requestData).subscribe((res: any) => {
      
      console.log("getViewAllDataSaralTwo", res)

      this.spinerLoader = false;
      this.saralTwoView = res.data;

      this.renderTwo = true//---------------------------------------tbd
      console.log("success", this.saralTwoView)
      // console.log("success123", this.saralTwoView.geoCordinate.createdBy.toLowerCase())
      this.activeUser = this.saralTwoView.geoCordinate.createdBy?.toLowerCase();
      console.log("this.activeUser", this.activeUser)
      this.getArchitechtureData(this.activeUser)
      this.getNocHistoty(this.saralTwoView.createdBy, this.saralTwoView.buildingPlanReqDetailGenId)
      this.floorWiseForm.get('sactionArea').patchValue(res.data.floorWiseAreaModelOther);
      this.calculateTotalAreas()


    })
  }

  nextStep7() {
    this.selectedIndex += 1;
  }
  nextStep8() {
    this.selectedIndex += 1;
  }
  nextStep9() {
    this.selectedIndex += 1;
  }
  nextStep10() {
    this.selectedIndex += 1;
  }
  nextStep11() {
    this.selectedIndex += 1;
  }
  nextStep12() {
    this.selectedIndex += 1;
  }
  areaDetailsHide() {
    this.selectedIndex += 1;
    this.ownerAreaDetailTab = false;
  }
  ownerDetailsHide() {
    this.selectedIndex += 1;
    this.areaDetailsTab = false;
  }

  nextStep4() {
    this.selectedIndex += 1;
  }
  cornerPlotdataMin: boolean = true;
  cornerPlotdataMax: boolean = false;
  cornerPlotNumber: number = 105;
  underRoadWidening: boolean = false;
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
      this.areaDetailsForm.value.plotArea = Number(this.inputValue);
    } else {
      this.areaDetailsForm.value.plotArea = this.inputValue;
      this.areaDetailsForm.get(['plotArea'])?.setValue(Number(this.inputValue));
    }
  }

  inputValueHeight = '1';
  proposedVital!: FormGroup;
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

  getNocHistoty(create: any, id: any) {
    let user = create.toLowerCase()
    const request = {
      "buildingPlanReqDetailGenId": id,
      "loginId": user,
      "moduleTypeId": this.moduleType ? this.moduleType : "4"
    }
    this.service.postService(API_PATH.nocDepartmentHistory, request).subscribe((res) => {
      // alert()
      console.log("nocDepartmentHistory  ==================>", res);
      this.nocHistory = res
    })
  }

  buildProposedVitalForm() {
    this.proposedVital = this.fb.group({
      groundCoverageInPerc: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      groundCoverageInSqmt: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      farInPerc: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      farInSqmt: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      parkingStandardECS: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      dwellingUnit: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      rowInSqmt: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      frontSetback: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      rearSetback: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      sideOneSetback: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      sideTwoSetback: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      proposedHeightBuilding: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
    });
  }

  getViewAllDataSaralOne() {
    // http://172.18.1.175:9011/obps/getAllReqDetails
    // this.apiConstant.showSaralForm1
    // genId=303349
    let requestData: any = '?genId=' + `${this.reqGenId}`;
    console.log("getViewAllDataSaralOne---------", requestData)
    if (this.reqGenId != null) {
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


        this.saral1Loaded = true;

        // this.selectedIndex = 8;
        this.dialogRef.closeAll()
        // alert()
      })
    }
  }

  undertakingFormSubmit() {
    console.log(this.undertakingForm.value);
    if (this.undertakingForm.value.agree == '' || this.undertakingForm.value.agree == false) {
    } else {
      this.planDetailss = false;
      this.selectedIndex += 1
    }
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


  riskType(data: any) {

    if (data === "Low" || data === "Very Low") {
      this.getRiskType = true;
    }

    if (data === "Moderate" || data === "High") {
      this.getRiskType = false;
    }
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
  siteLocationSubmit() {
    this.siteLocationForm.value.approvalDate = this.datepipe.transform(this.siteLocationForm.get(['approvalDate'])?.value, 'dd-MM-yyyy')
    console.log(this.siteLocationForm.value.approvalDate, "testing")
    if (this.siteLocationForm.invalid) return

    this.ALLDATASTORE.siteLocation = this.siteLocationForm.value;
    console.log("this.ALLDATASTORE.siteLocation = this.siteLocationForm.getRawValue();", this.siteLocationForm)

    // console.log("this.siteLocationForm.value",this.siteLocationForm.value)
  }


  reviseSanctionDetails() {
    console.log('Details are ');
    this.reviseDetailsId = true;
  }
  tabChanged(data: any) {
    this.selectedIndex = data.index;
  }

  ChecklistFormSubmit() {
    console.log(this.ChecklistForm.value);
    if (this.ChecklistForm.value.agree == '' || this.ChecklistForm.value.agree == false) {
      return
    } else {
      this.underTackingDetails = false;
      this.selectedIndex += 11
    }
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
    // console.log("test",this.propertyDetailForm.value)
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
      plotArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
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
  propertyDetailSubmit() {
    if (this.propertyDetailForm.invalid) return
    console.log(this.propertyDetailForm.value)
    this.ALLDATASTORE.propertyDetails = this.propertyDetailForm.value;
    this.selectedIndex += 1
    this.ownerDetails = false;
  }
  floorWiseAreaSum = {
    PBA: 0,
    AFAR: 0,
    NFAR: 0,
    TFAR: 0,
  };
  SactionAreafloorWiseAreaSum = {
    PBA: 0,
    AFAR: 0,
    NFAR: 0,
    TFAR: 0,
  };
  CompletionAreafloorWiseAreaSum = {
    PBA: 0,
    AFAR: 0,
    NFAR: 0,
    TFAR: 0,
  };
  DiffrenceAreafloorWiseAreaSum = {
    PBA: 0,
    AFAR: 0,
    NFAR: 0,
    TFAR: 0,
  };
  buildFloorWiseForm() {
    /**
       * this.floorWiseForm = this.fb.group({
        basement: this.fb.array(
          [
            this.fb.group({
              floorName: [`basement 1`],
              areaFreeFAR: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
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
            areaFreeFAR: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            netFar: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            displayOrder: [`1`],
          }),
        ]),
        floor: this.fb.array(
          [
            this.fb.group({
              floorName: [`floor 0`],
              areaFreeFAR: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
              builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
              netFar: [null],
              displayOrder: [`0`],
            }),
          ],
          [Validators.maxLength(100)]
        ),
        slno: [''],
        totalProposedBuiltUpArea: [0],
        totalCoveredArea: [0],
        areaFreFromGroundCoverage: [0],
        netGroundCoverage: [0],
        totalAreaFreeFromFar: [0],
        totoalNetFarArea: [0],
      });
    */

    this.floorWiseForm = this.fb.group({
      slno: [''],
      sAtotalProposedBuiltUpArea: [0],
      sAtotalCoveredArea: [0],
      sAareaFreFromGroundCoverage: [0],
      sAnetGroundCoverage: [0],
      sAtotalAreaFreeFromFar: [0],
      sAtotoalNetFarArea: [0],
      cAtotalProposedBuiltUpArea: [0],
      cAtotalCoveredArea: [0],
      cAareaFreFromGroundCoverage: [0],
      cAnetGroundCoverage: [0],
      cAtotalAreaFreeFromFar: [0],
      cAtotoalNetFarArea: [0],
      dAtotalProposedBuiltUpArea: [0],
      dAtotalCoveredArea: [0],
      dAareaFreFromGroundCoverage: [0],
      dAnetGroundCoverage: [0],
      dAtotalAreaFreeFromFar: [0],
      dAtotoalNetFarArea: [0],



      sactionArea: this.createAreaFormGroup(),
      completionArea: this.createAreaFormGroup(),
      diffrenceArea: this.createAreaFormGroup()
    });
  }
  createAreaFormGroup() {
    return this.fb.group({
      basement: this.fb.array([this.createFloorGroup('basement 1')], [Validators.maxLength(4)]),
      stilt: this.fb.array([this.createFloorGroup('stilt 1')]),
      floor: this.fb.array([this.createFloorGroup('floor 0')], [Validators.maxLength(100)])
    });
  }

  createFloorGroup(floorName: string) {
    const displayOrder = floorName.replace(/[^0-9]/g, '');
    return this.fb.group({
      floorNames: [floorName],
      areaFreeFAR: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      builtUpArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      netFar: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      displayOrder: [displayOrder],
    });
  }

  addArea(areaType: string, area: string) {
    // completionArea, diffrenceArea, sactionArea
    let completionAreaFormArray = this.floorWiseForm.get(area).get(areaType) as FormArray;
    completionAreaFormArray.push(this.createFloorGroup(`${areaType} ${completionAreaFormArray.length + 1}`));

    let diffrenceAreaFormArray = this.floorWiseForm.get('diffrenceArea').get(areaType) as FormArray;
    diffrenceAreaFormArray.push(this.createFloorGroup(`${areaType} ${diffrenceAreaFormArray.length + 1}`));

    let sactionAreaFormArray = this.floorWiseForm.get('sactionArea').get(areaType) as FormArray;
    sactionAreaFormArray.push(this.createFloorGroup(`${areaType} ${sactionAreaFormArray.length + 1}`));


  }
  addCompletionArea() {
    this.addArea('basement', 'completionArea');
  }

  addDiffrenceArea() {
    this.addArea('basement', 'diffrenceArea');
  }
  // calculateDifference(typeField: string) {
  //   const sactionArea = this.floorWiseForm.get('sactionArea').value;
  //   const completionArea = this.floorWiseForm.get('completionArea').value;

  //   Object.keys(sactionArea).forEach(areaType => {
  //     const sactionAreaArray = sactionArea[areaType];
  //     const completionAreaArray = completionArea[areaType];

  //     for (let i = 0; i < sactionAreaArray.length; i++) {
  //       const sactionAreaValue = sactionAreaArray[i][typeField] || 0;
  //       const completionAreaValue = completionAreaArray[i][typeField] || 0;

  //       const difference = sactionAreaValue - completionAreaValue;


  //       // Use numeric index directly without converting to string
  //       const differenceForm = this.floorWiseForm.get('diffrenceArea').get(areaType).get(i.toString());
  //       differenceForm.get(typeField).setValue(difference);
  //     }
  //   });
  // }
  calculateDifference(typeField: string) {
    const sactionArea = this.floorWiseForm.get('sactionArea').value;
    const completionArea = this.floorWiseForm.get('completionArea').value;
    console.log("sactionArea", sactionArea);
    console.log("completionArea", completionArea);


    Object.keys(sactionArea).forEach(areaType => {
      const sactionAreaArray = sactionArea[areaType];
      const completionAreaArray = completionArea[areaType];

      for (let i = 0; i < sactionAreaArray.length; i++) {
        const sactionAreaValue = sactionAreaArray[i][typeField] || 0;
        const completionAreaValue = completionAreaArray[i][typeField] || 0;

        let difference = sactionAreaValue - completionAreaValue;

        // If the difference is negative, set it to 0
        difference = Math.max(difference, 0);

        // Use numeric index directly without converting to string
        const differenceForm = this.floorWiseForm.get('diffrenceArea').get(areaType).get(i.toString());
        differenceForm.get(typeField).setValue(difference);
      }
    });
    this.calculateTotalAreas()
  }


  calculateTotalAreas() {
    this.calculateTotalArea('sactionArea', 'sAtotalProposedBuiltUpArea', 'sAtotalCoveredArea', 'sAtotalAreaFreeFromFar', 'sAtotoalNetFarArea');
    this.calculateTotalArea('completionArea', 'cAtotalProposedBuiltUpArea', 'cAtotalCoveredArea', 'cAtotalAreaFreeFromFar', 'cAtotoalNetFarArea');
    this.calculateTotalArea('diffrenceArea', 'dAtotalProposedBuiltUpArea', 'dAtotalCoveredArea', 'dAtotalAreaFreeFromFar', 'dAtotoalNetFarArea');
  }

  calculateTotalArea(area: string, totalProposedBuiltUpArea: string, totalCoveredArea: string, totalAreaFreeFromFar: string, totalNetFarArea: string) {
    const areaForm = this.floorWiseForm.get(area).value;

    const totalProposedBuiltUpAreaValue = this.sumValues(areaForm, 'builtUpArea');
    const totalCoveredAreaValue = this.sumValues(areaForm, 'builtUpArea', ['stilt', 'basement']);
    const totalAreaFreeFromFarValue = this.sumValues(areaForm, 'areaFreeFAR');
    const totalNetFarAreaValue = this.sumValues(areaForm, 'netFar');

    this.floorWiseForm.get(totalProposedBuiltUpArea).setValue(totalProposedBuiltUpAreaValue);
    this.floorWiseForm.get(totalCoveredArea).setValue(totalCoveredAreaValue);
    this.floorWiseForm.get(totalAreaFreeFromFar).setValue(totalAreaFreeFromFarValue);
    this.floorWiseForm.get(totalNetFarArea).setValue(totalNetFarAreaValue);
  }

  sumValues(areaForm: any, field: string, excludedTypes: string[] = []): number {
    let sum = 0;

    Object.keys(areaForm).forEach(areaType => {
      if (!excludedTypes.includes(areaType)) {
        const areaTypeArray = areaForm[areaType];
        for (let i = 0; i < areaTypeArray.length; i++) {
          sum += parseFloat(areaTypeArray[i][field]) || 0;
        }
      }
    });

    return sum;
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
          areaFreeFAR: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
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
        areaFreeFAR: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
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
  toggelGovt(event: any) {
    if (event.checked == true) {
      // alert()
      this.siteLocationForm.patchValue({ govtSponsoredPlotFlag: 'T' })
    }

    console.log("Is plot used for Government ", event.checked)
  }
  radioChange(event: any) {
    if (event.value == "NO") {
      this.siteLocationForm.controls["isApprovalTaken"].reset();
    }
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
    this.service.getIValue(this.apiConstant.reviseSanction.reviseDownloadData, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");
      // a.href = "data:application/base64," + res?.data?.docByteStream
      a.href = "data:application/dwg;base64," + res?.data?.docByteStream
      a.download = name
      a.click();
    })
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
  openRequest() {
    window.open(this.URL, '_blank');
  }

}
