import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { SARALJSON } from 'src/app/CONSTANTS/cosntant';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-rejection-reapply-sanction',
  templateUrl: './rejection-reapply-sanction.component.html',
  styleUrls: ['./rejection-reapply-sanction.component.scss']
})
export class RejectionReapplySanctionComponent {

  getRiskType!: boolean;
  spinerLoader!: boolean;
  moduleTypes!: string | null;
  reviseDetailsId!: boolean;
  reqGenId!: string | null;
  selectedIndex: number = 0;
  isTreeData: boolean = false;
  isTreeRadioButton: string = ''
  @Output() getCafTwoData: EventEmitter<any> = new EventEmitter();
  showDynamicID: boolean = true;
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
  // labourDetails!: boolean;
  labourDetails!: FormGroup;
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
  buildingPhotographTab: boolean = true;
  // =======================================

  newYearDate = new Date(new Date().getTime() + (1872 * 24 * 60 * 60 * 1000)); // <-------------------------- dont change this
  showBuildPic!: boolean;
  showOwnerDoc!: boolean;
  floorWiseTab: boolean = true;
  proposedVital!: FormGroup;
  allSaralView: any
  listOwnerShipForm!: FormGroup;
  superVisorDetails!: FormGroup;
  buildingPhotographForm!: FormGroup;
  rejectionReasonForm!: FormGroup;
  fileTypeValidate: boolean = false;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  geoCordinate!: FormGroup;
  SupervisionForm!: FormGroup;
  structureEngineerForm!: FormGroup;
  showJalBoard!: boolean;
  showlabour!: boolean;
  showAtch!: boolean;
  moduleType: any;
  areaDetailsTab: boolean = true;
  ownerAreaDetailTab: boolean = true;
  areaDetailTab: boolean = true;
  isstructuralEngineerSelected!: boolean;
  isSupervisorSelected!: boolean;
  buildingPhotographChecked!: boolean;
  jalBoardChecked!: boolean;
  ownerShipDocChecked!: boolean;
  isAteaDetailsChecked!: boolean;
  floorAreaDetailsChecked!: boolean;
  islabourDepartmentChecked!: boolean;
  underRoadWidening: boolean = false;
  structuraldetails!: FormGroup;
  REQ_GEN_ID: any;
  REQ_ID: any;
  ownerDetailsTab: boolean = true;
  cornerPlotdataMin: boolean = true;
  cornerPlotdataMax: boolean = false;
  djbDetails!: FormGroup;

  // Area Details Functionalities
  floorWiseAreaSum = {
    PBA: 0,
    AFAR: 0,
    NFAR: 0,
    TFAR: 0,
  };

  supervisiontwoTab: boolean = true;
  structuralEngineerTab: boolean = true;
  djbTabTabs: boolean = true;
  labourDeptTab: boolean = true;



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

  ngOnInit(): void {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.moduleType = queryParams.params.modID
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqId;
    this.getAllRejectionReapplyCAFDetails();
    this.getViewAllDataSaralOne();


    // Form Control call
    this.buildChecklistForm();
    this.buildundertakingForm();
    this.buildPlanDetailForm();
    this.buildpropertyDetailForm();
    this.buildAESDetailsForm();
    this.buildgeoCordinateDetailsForm();
    this.buildownerDetailsModel()
    this.buildareaDetailsForm();
    this.buildFloorWiseForm();
    this.buildProposedVitalForm();
    this.attechmentDocumentForm();
    this.buildownershipDocumentForm();
    this.buildsupervisionIIForm();
    this.buildstructuralEngineerDetailsForm();
    this.buildDelhiJalBoardForm();
    this.buildlabourDepartmentDetailsForm();
    this.buildbuildingPhotographForm();
    this.buildRejectionReasonForm();


    this.getSE()
    //  // API call to get list of Undertaking
     this.getUnderTackingData();


    this.getsuperVisorLicenceNumber()

    // this.getZone();
    // this.buildFloorWiseForm();
    // this.getViewAllDataSaralOne();
    // this.getViewAllDataSaralTwo();
    this.ownerCheckBoxDetailForm();
    this.areaDetailsTab = false
    this.ownerAreaDetailTab = false
    // this.floorWiseTab = false
    // this.pvtTab = false
    // this.attachDrwingTab = false
    // this.ownrShipDoc = false
    this.supervisiontwo = false
    this.seTab = false
    this.djbTab = false
    this.lbrTab = false
    const checkUserRole: any = localStorage.getItem('userData');
    const localStorageJson = JSON.parse(checkUserRole)
    const filtertData = localStorageJson.mcdApplicationUser.biometricId;
    console.log("filtertData", filtertData);
    this.getArchitechtureData(filtertData.toLowerCase());
    // Area details
    this.areaDetailsForm.controls['isCornerPlot'].valueChanges.subscribe(
      () => {
        this.areaDetailsForm.get(['plotArea'])?.setValue(0);
        this.calculatePlotAreaRoadWinding();
      }
    );




  }


  getAllRejectionReapplyCAFDetails() {
    let requestData: any = this.reqGenId;
    this.service.getRejectionReapplyCAFData(this.apiConstant.rejectionReapply.getAllRejectionReapplyData, requestData).subscribe((res: any) => {
      console.log("getViewAllRejectionReapplyData", res)

      if (res && res?.data) {
        this.spinerLoader = false;
        this.saralTwoView = res?.data;
        this.renderTwo = true//---------------------------------------tbd
        console.log("success", this.saralTwoView)
        // console.log("success123", this.saralTwoView.geoCordinate.createdBy.toLowerCase())
        this.activeUser = this.saralTwoView.geoCordinate.createdBy?.toLowerCase();
        console.log("this.activeUser", this.activeUser)
      }
    })
  }

  get floor(): FormArray {
    return this.floorWiseForm.get('floor') as FormArray;
  }

  indexValudBasement: number = 1;
  get basement(): FormArray {
    return this.floorWiseForm.get('basement') as FormArray;
  }
  indexValudShow: number = 2;

  get stilt(): FormArray {
    return this.floorWiseForm.get('stilt') as FormArray;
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


  riskType(data: any) {

    if (data === "Low" || data === "Very Low") {
      this.getRiskType = true;
    }

    if (data === "Moderate" || data === "High") {
      this.getRiskType = false;
    }
  }

  previousStep() {
    this.selectedIndex -= 1;

  }

  rejectionReapplySanctionDetails() {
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
      this.selectedIndex += 6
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

  // 01. Checklist
  buildChecklistForm() {
    this.ChecklistForm = this.fb.group({
      agree: { value: true, disabled: true }
      //agree: ['true'],
    });
  }
  // 02. Undertaking
  buildundertakingForm() {
    this.undertakingForm = this.fb.group({
      agree: { value: true, disabled: true }
    });
  }

  // 03. Plan Details
  buildPlanDetailForm() {
    this.planDetailForm = this.fb.group({
      planTypeId: ['', [Validators.required]],
      buildingType: ['', [Validators.required]],
      buildingSubTypeId: ['', [Validators.required]],
      buildingSubTypeName: ['', [Validators.required]],
      buildingTypeName: ['', [Validators.required]],
    });
  }
  //04. Property Details
  buildpropertyDetailForm() {
    this.propertyDetailForm = this.fb.group({
      zoneId: [],
      zoneName: [''],
      wardName: [''],
      colonyName: [''],
      locality: [''],
      district: [''],
      houseTaxCategory: [''],
      upicNo: [''],
      block: [''],
      propertyNo: [''],
      address: [''],
      requestCategories: [''],
      riskType: [''],
      fallsOnNotifiedRoad: ['NO'],
      colonyId: [''],
      districtName: [''],
      wardId: [''],
    });
  }
  // 05. Architect/Engineer/Supervisor Details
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
  // 06. GEO-LOCATION
  buildgeoCordinateDetailsForm() {
    this.geoCordinate = this.fb.group({
      cordinates: [''],
      buildingHeight: [''],
      siteElevation: [''],
    })
  }

  // 7. Owners Details
  buildownerDetailsModel() {
    this.architectureDetailsModel = this.fb.group({
    })
  }

  //8. Area Details
  buildareaDetailsForm() {
    this.areaDetailsForm = this.fb.group({
      isCornerPlot: ['NO', [Validators.required]],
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

  //09.  Floor Wise Area
  buildFloorWiseForm() {
    this.floorWiseForm = this.fb.group({
      basement: this.fb.array(
        [
          this.fb.group({
            floorName: [`basement 1`],
            areaFreeFAR: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            netFar: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            // netFar: [{ value: '', disabled: false }, [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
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
  }
  //10. Vital Proposed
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
  // 11. Attach Drawing/PDF
  attechmentDocumentForm() {
    this.attechmentDocument = this.fb.group({
      buildingPlan: this.fb.array([this.fileTypeForm()], [Validators.required]),
      layoutPlan: this.fb.array([this.fileTypeForm()], [Validators.required]),
      otherPlan: this.fb.array(
        [this.fb.group({
          docContentType: [''],
          docFileName: [''],
          docName: ['otherPlan'],
          docByteStream: [''],
          docUUID: ['']
        })],
        [Validators.maxLength(10)]
      ),
      // understand: new FormControl(false, [Validators.required, Validators.pattern('true')]),
    });
  }


  buildownershipDocumentForm() {
    this.listOwnerShipForm = this.fb.group({
      listOwnerShipDocFileDoc: this.fb.array([this.addOwnerShipDocs()])
    })
  }
  get ownershipDocuments(): FormArray {
    return this.listOwnerShipForm.get('listOwnerShipDocFileDoc') as FormArray
  }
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

  //12. SUPERVISOR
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
      buildingPlanReqDetailGenId: this.REQ_GEN_ID,
      supervisorType: ["SV"]
    });
    (this.superVisorDetails as FormGroup).disable();
    (this.superVisorDetails as FormGroup).get(['licenseNum'])?.enable()
  }


  //14. Structural Engineer Details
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
    });
    (this.structuraldetails as FormGroup).disable();
    (this.structuraldetails as FormGroup).get(['licenseNum'])?.enable()
  }

  // 15. Delhi Jal Board Details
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

  // 15. Labour Department Details
  buildlabourDepartmentDetailsForm() {
    this.labourDetails = this.fb.group({
      startOfConstructionDate: ['', [Validators.required]],
      endOfConstructionDate: ['', [Validators.required]]
    })
  }

  // Building Photograph Details
  buildbuildingPhotographForm() {
    this.buildingPhotographForm = this.fb.group({
      photoGraphDetails: this.fb.array([this.buildingPhoto(), this.buildingPhoto()], [Validators.minLength(1), Validators.maxLength(10)])
    })
  }


  //Rejection Reason Form Build

  buildRejectionReasonForm(){
    this.rejectionReasonForm = this.fb.group({
      rejectionReapplyReason: ['',[Validators.required]]
    })
  }

  SELicenceNumber(data: any) {
    //console.log("data====", data);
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
        //console.log("this.structuraldetails.", this.structuraldetails.getRawValue());
      }
    })
  }

  getSE() {
    let requestData;
    this.service.getService(this.apiConstant.SE2LicenceNo, requestData).subscribe((res: any) => {
      //console.log("apiConstant.SE2LicenceNo", res);
      this.SENumbers = res.data;
      //console.log("SENumbers", this.SENumbers);
      if (res.flag == 200) {
      }
    })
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

  haveConnection(isWaterConnection: any) {
    if (!isWaterConnection) {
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


  fileTypeForm() {
    return this.fb.group({
      docContentType: [''],
      docFileName: ['', Validators.required],
      docName: ['',],
      docByteStream: ['',],
      docUUID: ['']
    });
  }


  architectEngSubmit() {
    this.structuralEng = false;
    // this.selectedIndex += 1;
    this.AESDetailsForm.patchValue({
      licenseNum: this.saralTwoView?.createdBy,
      name: this.architectLicenceNumberData.firstName + " " + this.architectLicenceNumberData?.lastName,
      address: this.architectLicenceNumberData.address,
      landlineNumber: this.architectLicenceNumberData.landLineNo,
      mobile: this.architectLicenceNumberData.mobileNo,
      email: this.architectLicenceNumberData.email,
      alternetEmail: this.architectLicenceNumberData.alternateEmail,
      registrationMonth: this.architectLicenceNumberData.validMonth,
      registrationYear: this.architectLicenceNumberData.validYear,
    })

    // console.log(this.AESDetailsForm.value, "AESDetailsForm");
    if (this.AESDetailsForm.invalid) {
      return;
    } else {
      this.selectedIndex += 1;
      this.allFormData.superVisorDetails = this.AESDetailsForm.value;
      console.log("allFormData.architectDetails", this.allFormData);
    }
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

  getUnderTackingData() {
    let request = {};
    this.service
      .getService(this.apiConstant.undertaking, request)
      .subscribe((res: any) => {
        this.underTackingData = res.data;
        console.log(this.underTackingData);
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

  nextPlanDetails() {
    this.selectedIndex += 1;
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


  nextStep4() {
    this.selectedIndex += 1;
  }

  nextStep7() {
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

  nextFloorWise() {
    this.selectedIndex += 1;
    this.floorWiseTab = false;
  }

  pvtTab: boolean = true;
  proposedVitalSubmit() {
    this.allFormData.vitalComponentDetails = this.proposedVital.value;
    console.log('data', this.allFormData.vitalComponentDetails);
    console.log('final--data', this.allFormData);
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


  ownrShipDoc: boolean = true;
  hideOwnership() {
    this.selectedIndex += 1;
    this.ownrShipDoc = false;
  }
  supervisiontwo: boolean = true;
  hideSupervisipn() {
    this.selectedIndex += 1;
    this.supervisiontwo = false;
  }

  seTab: boolean = true;
  hideStructuralEngineer() {
    this.selectedIndex += 1;
    this.seTab = false;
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

  getIDProfArrayOther(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionOther(parentIndex);
  }

  salutation: any = ['Mr.', 'Ms.', 'Miss.', 'M/S.', 'Mrs.'];
  getPhotoProoffileDoc(parentIndex: number, arrList: string) {
    return ((this.architectureDetailsModel?.get([arrList])) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray;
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

  ValidationError(data: any) {
    console.log("this.architectureDetailsModel.value.pinCode", this.architectureDetailsModel.value.pinCode)
  }

  isDisabledOwner: boolean = false
  getIDProfArray(event: any, parentIndex: any, childIndex: any) {
    this.disabledOption(parentIndex);
  }

  getIDProfArrayPrivate(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionPrivate(parentIndex);
  }

  sameAsPrevious(event: any, tabName: any): void {
    const isSameAsPrevious = event.checked;
    //  7. OWNER DETAILS CHECKBOOX
    if (tabName === 'ownerDetails') {
      // console.log("this.allSaralView?.ownerDetails", this.allSaralView?.architectureDetailsModel);
      if (isSameAsPrevious) {
        // this.architectureDetailsModel.patchValue(this.allSaralView?.architectureDetailsModel);
        //this.allFormData.architectureDetailsModel = this.allSaralView.architectureDetailsModel;
        // console.log("architectureDetailsModel", this.allFormData);
        this.showPreviousOwnerDetails = true;
      }
      else {
        //this.architectureDetailsModel.reset();
        this.showPreviousOwnerDetails = false;
      }
    }

    // 8. AREA DETAILS
    if (tabName === 'areaDetails') {
      if (isSameAsPrevious) {
        this.areaDetailsForm.patchValue(this.saralTwoView?.areaDetails);
        // console.log(" AreaDetails Checked", this.areaDetailsForm.value);
        this.isAteaDetailsChecked = true;
      }
      else {
        this.underRoadWidening = false;
        this.areaDetailsForm.reset({
          isCornerPlot: 'NO',
          consentlikeToHandoverAreaForRoadWidening: 'NO',
          isAreaUnderRoadWidening: 'NO',
          isRequiredToGetTheFARBenefit: 'NO',
          wantToTakeTheBenefitOfLowerCategory: 'NO',
          groundCoverage: 'NO',
          mechanicalVentilation: "YES"
        });
        // console.log(" AreaDetails Uncheck", this.areaDetailsForm.value);
        this.isAteaDetailsChecked = false;
      }
    }
    // 9. Floor Wise Area DETAILS
    if (tabName === 'floorWieAreaDetails') {
      // console.log("this.allSaralView?.floorWiseAreaModel", this.allSaralView?.floorWiseAreaModel);
      if (isSameAsPrevious) {
        this.floorWiseForm.patchValue({
          floorWiseAreaModel: this.saralTwoView?.floorWiseAreaModel
        });
        //console.log("floorWiseForm", this.floorWiseForm)
        this.floorAreaDetailsChecked = true;
      } else {
        //this.floorWiseForm.reset();
        this.floorAreaDetailsChecked = false;
      }
    }

    //  10.Proposed vital Component Details
    if (tabName === 'proposedVitalDetails') {
      // console.log('proposedVital values:', this.allSaralView?.vitalComponentDetails);
      if (isSameAsPrevious) {
        Object.keys(this.proposedVital.controls).forEach(controlName => {
          this.proposedVital.controls[controlName].disable();
        });

        this.proposedVital.patchValue(this.saralTwoView?.vitalComponentDetails);

      } else {
        Object.keys(this.proposedVital.controls).forEach(controlName => {
          this.proposedVital.controls[controlName].enable();
        });
        this.proposedVital.reset();
      }
    }



    //  12.Ownership Document Details
    if (tabName === 'ownerShipDocDetails') {
      // console.log("this.listOwnerShipForm", this.listOwnerShipForm);
      if (isSameAsPrevious) {
        // console.log('listOwnerShipDocFileDoc values:', this.allSaralView?.listOwnerShipDocFileDoc);

        // let patchedValues:any = [];
        // this.allSaralView?.listOwnerShipDocFileDoc.forEach((doc: any) => {
        //   console.log("Document", doc);
        //   patchedValues.push({
        //     documentType: doc.documentType || 'documentType' ,
        //     nameOfDocument: doc.nameOfDocument || 'nameOfDocument' ,
        //     docName: doc.docName || 'docName' ,
        //     docContentType: doc.docContentType,
        //     docFileName: doc.docFileName || 'docFileName',
        //     docByteStream: doc.docByteStream,
        //     docUUID: doc.docUUID
        //   });
        // });
        // this.listOwnerShipForm.value.listOwnerShipDocFileDoc = patchedValues;

        this.listOwnerShipForm.value.listOwnerShipDocFileDoc = this.saralTwoView?.listOwnerShipDocFileDoc;

        // console.log(" this.listOwnerShipForm", this.listOwnerShipForm.value);
        this.ownerShipDocChecked = true;
      } else {
        this.ownerShipDocChecked = false;
      }
    }




    // 13. SUPERVISOR DETAILS CHECKBOX

    if (tabName === 'superVisorDetails') {
      // console.log("this.allSaralView?.superVisorDetails", this.allSaralView?.superVisorDetails);
      if (isSameAsPrevious) {
        this.superVisorDetails.patchValue(this.saralTwoView?.superVisorDetails);
        this.isSupervisorSelected = true;
        this.superVisorDetails?.controls["isApprovalTaken"]?.disable();

      } else {
        this.superVisorDetails?.controls["isApprovalTaken"]?.enable();
        this.isSupervisorSelected = false;
        this.superVisorDetails.reset();
      }
    }

    // 14.STRUCTURAL ENGINNER DETAILS CHECKBOX
    if (tabName === 'seDetails') {
      // console.log("this.allSaralView?.structuraldetails", this.allSaralView?.structuraldetails);
      if (isSameAsPrevious) {
        this.structuraldetails.patchValue(this.saralTwoView?.structuraldetails);
        this.isstructuralEngineerSelected = true;
        this.structuraldetails?.controls["licenseNum"]?.disable();

      } else {
        this.structuraldetails?.controls["licenseNum"]?.enable();
        this.isstructuralEngineerSelected = false;
        this.structuraldetails.reset();
      }
    }


    // 15. Delhi Jal Board Details
    if (tabName === 'jalBoardDetails') {
      // console.log("this.allSaralView?.djbDetails", this.allSaralView?.djbDetails);
      if (isSameAsPrevious) {
        // this.djbDetails.patchValue(this.allSaralView?.djbDetails);
        this.jalBoardChecked = true;
      } else {
        // this.djbDetails.reset({
        //   appType: "",
        //   isWaterConnection: 'No',
        //   isTree: 'N',
        //   connectionNumber: "",
        //   isNoTree: ""
        // });
        this.jalBoardChecked = false;
      }
    }

    // 16. LABOUR DEPARTMENT CHECKBOX
    if (tabName === 'laburDetails') {
      // console.log("this.allSaralView?.labourDetails", this.allSaralView?.labourDetails);
      if (isSameAsPrevious) {
        if (this.saralTwoView?.labourDetails?.startOfConstructionDate !== null || this.saralTwoView?.labourDetails?.endOfConstructionDate !== null) {
          const labourDetailsData = this.convertDateFormat(this.saralTwoView?.labourDetails);
          // console.log("labourDetailsData", labourDetailsData);
          this.labourDetails.patchValue(labourDetailsData);
          this.islabourDepartmentChecked = true;
        }

      } else {
        this.islabourDepartmentChecked = false;
      }
    }

    // 17. Building Photograph Details CHECKBOX
    if (tabName === 'buildingPhotographDetails') {
      if (isSameAsPrevious) {
        // console.log("this.allSaralView?.photoGraphDetails", this.allSaralView?.photoGraphDetails);
        this.buildingPhotographForm.patchValue({
          photoGraphDetails: this.saralTwoView?.photoGraphDetails
        });
        this.buildingPhotographChecked = true;
      } else {
        this.buildingPhotographChecked = false;
        this.buildingPhotographForm.reset();
      }
    }

  }


  convertDateFormat(labourDetails: any) {
    function formatDate(inputDate: string): string {
      const [day, month, year] = inputDate?.split('/');
      return `${day}-${month}-${year}`;
    }
    const convertedLabourDetails: any = {};
    for (const key in labourDetails) {
      if (labourDetails.hasOwnProperty(key)) {
        convertedLabourDetails[key] = formatDate(labourDetails[key]);
      }
    }
    return convertedLabourDetails;
  }

  get buildingPhotographDocument(): FormArray {
    return this.buildingPhotographForm.get('photoGraphDetails') as FormArray
  }

  get buildingPlan(): FormArray {
    return this.attechmentDocument.get('buildingPlan') as FormArray;
  }
  get layoutPlan(): FormArray {
    return this.attechmentDocument.get('layoutPlan') as FormArray;
  }
  get otherPlan(): FormArray {
    return this.attechmentDocument.get('otherPlan') as FormArray;
  }

  removebuildingPhotograph(data: any) {
    this.buildingPhotographDocument.removeAt(data)
  }

  addbuildingPhotograph() {
    this.buildingPhotographDocument.push(this.buildingPhoto())
  }

  // Building Photograph Details
  buildingPhoto() {
    return this.fb.group({
      docName: ["", [Validators.required]],
      docContentType: ["", [Validators.required]],
      docFileName: ["", [Validators.required]],
      docByteStream: [""],
      docUUID: [""],
    })
  }

  uploadDocuments(event: any, form: any, inputList: string, docName: string, index: number = 0) {
    // console.log("Hello", form);
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      this.fileNotFound = true;
      (form.get([inputList]) as FormArray).at(index).reset('');
      console.log('file not present');
      return;
    }

    if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf' && fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'PDF') {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate = true;
      this.fileSizeValidate = false;
      console.log('Please re-check type');
      return;
    }
    if (fileData.size > 5242880) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate = false;
      this.fileSizeValidate = true;
      console.log('File Size must be below 5 MB');
      return;
    }
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = "";
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      this.convertByteStreamToUUID(fileData, base64, form, inputList, docName, index);
    };
  }

  convertByteStreamToUUID(fileData: any, byteStream: any, form: any, inputList: string, docName: string, index: any,) {
    let jsonData = {
      docName: docName,
      docFileName: fileData.name.split('.')[0],
      docContentType: fileData.name.split('.')[1],
      docByteStream: byteStream,
      documentType: form?.value[inputList][index]?.documentType ? form?.value[inputList][index]?.documentType : '',
      buildingPlanReqDetailGenId: this.REQ_GEN_ID
    }
    // console.log("jsonData", jsonData);
    this.service.postService(this.apiConstant.SaralRevise.convertToUuid, jsonData).subscribe((res: any) => {
      //console.log("jsonData UUID Response", res);
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        "docFileName": res.docFileName,
        "docContentType": res.docContentType,
        "docUUID": res.docUUID,
        "docName": res.docName,
        "documentType": res.documentType
      })
    });
    // console.log("FormUploadValue", (form.get([inputList]) as FormArray)?.at(index).value);
  }


  downloadPdfFile(ev: any, name: string, uuid: string, contentType: string) {
    ev.preventDefault();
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


  allFormData: any = {};
  geoCordinateDetailsSubmit() {
    this.geoCordinate.patchValue({
      cordinates: this.saralTwoView.geoCordinate.cordinates,
      siteElevation: this.saralTwoView.geoCordinate.siteElevation,
      buildingHeight: this.saralTwoView.geoCordinate.siteElevation,
    })
    //console.log("geoCordinate==", this.geoCordinate.value);

    if (this.geoCordinate.invalid) {
      return;
    } else {
      this.selectedIndex += 1;
      this.allFormData.geoCordinate = this.geoCordinate.value;
      console.log("allFormData.geoCordinate", this.allFormData);
      // this.buildingPhotos = false;
    }

  }

  propertyDetailSubmit() {
    console.log("property Details", this.allSaralView?.propertyDetails);
    // this.propertyDetailForm.patchValue({
    //   zoneName: this.allSaralView?.propertyDetails?.zoneName,
    //   wardName: this.allSaralView?.propertyDetails?.wardName,
    //   colonyName: this.allSaralView?.propertyDetails?.colonyName,
    //   locality: this.allSaralView?.propertyDetails?.locality,
    //   district: this.allSaralView?.propertyDetails?.districtName,
    //   houseTaxCategory: this.allSaralView?.propertyDetails?.houseTaxCategory,
    //   upicNo: this.allSaralView?.propertyDetails?.upicNo,
    //   block: this.allSaralView?.propertyDetails?.block,
    //   propertyNo: this.allSaralView?.propertyDetails?.propertyNo,
    //   address: this.allSaralView?.propertyDetails?.address,
    //   requestCategories: this.allSaralView?.requestCategory,
    //   riskType: this.allSaralView?.riskType,
    //   version: this.allSaralView?.dwgVersion,
    //   fallsOnNotifiedRoad: this.allSaralView?.propertyDetails?.fallsOnNotifiedRoad,
    // })
    this.propertyDetailForm.patchValue(this.saralTwoView?.propertyDetails)
    // console.log("property Details", this.propertyDetailForm.value);
    if (this.propertyDetailForm.invalid) return;
    this.allFormData.propertyDetails = this.propertyDetailForm.value;
    console.log("allFormData.propertyDetails", this.allFormData);
    this.selectedIndex += 1
    // this.ownerDetails = false;
  }


  planDetailSubmit() {
    debugger
    console.log("this.allSaralView?.planDetails", this.saralTwoView?.planDetails);
    this.planDetailForm.patchValue(this.saralTwoView?.planDetails);
    if (this.planDetailForm.invalid) {
      return;
    } else {
      this.selectedIndex += 1;
      //  this.propertyDetails = false;
      this.allFormData.planDetails = this.planDetailForm.value;
      console.log("allFormData.planDetails",this.allFormData.planDetails);
    }
  }

  // API call to get data of CAF-2(Architect/Engineer/Supervisor Details)
  getArchitechtureData(user: any) {
    let requestData: any = '?licenceNo=' + user;
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        this.architectLicenceNumberData = res.data
        // console.log("getArchitechtureData", res.data)
      }
    })
  }


  submitarchitectureDetailsModel() {
    // console.log("this.allSaralViewXYZ", this.allSaralView);

    if (this.showPreviousOwnerDetails) {
      //this.architectureDetailsModel.reset();
      this.allFormData.architectureDetailsModel = this.saralTwoView?.architectureDetailsModel;
    }
    else {
      if (Object.keys(this.architectureDetailsModel.value).length == 0) {
        alert("Please Choose Atleast one Checkbox");
        return
      }
      this.allFormData.architectureDetailsModel = this.architectureDetailsModel.value;

      if (!this.allFormData.architectureDetailsModel["individualOwner"]) {
        console.log("individualOwner not present");
        this.allFormData.architectureDetailsModel["individualOwner"] = [];
      }
      if (!this.allFormData.architectureDetailsModel["privateCompony"]) {
        console.log("privateCompony not present");
        this.allFormData.architectureDetailsModel["privateCompony"] = [];
      }
      if (!this.allFormData.architectureDetailsModel["partnership"]) {
        console.log("partnership not present");
        this.allFormData.architectureDetailsModel["partnership"] = [];
      }
      if (!this.allFormData.architectureDetailsModel["otherOwner"]) {
        console.log("otherOwner not present");
        this.allFormData.architectureDetailsModel["otherOwner"] = [];
      }
      if (this.architectureDetailsModel.invalid) {
        console.log("architectureDetailsModel", this.architectureDetailsModel);
        this.fileNotFound = true;
        return
      }
    }

    this.selectedIndex += 1;
    this.ownerDetailsTab = false;
    console.log('ArchitectureDetailsModel', this.allFormData);

  }

  uploadPhoto(event: any, arrList: string, parentIndex: number, att: string, docName: string) {
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    this.fileNotFound = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      this.fileNotFound = true;
      (this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).reset('');
      console.log('file not present');
      return;
    }

    if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf' && fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'PDF') {
      event.target.value = '';
      (this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).reset('');
      this.fileTypeValidate = true;
      this.fileSizeValidate = false;
      console.log('Please re-check type');
      return;
    }

    if (fileData.size > 5242880) {
      event.target.value = '';
      (this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).reset('');
      this.fileTypeValidate = false;
      this.fileSizeValidate = true;
      console.log('Please re-check file');
      return;
    }

    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    var inputValue = ""

    reader.onload = (event: any) => {
      inputValue = event.target.result;
      let jsonData = {
        docName: docName,
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        buildingPlanReqDetailGenId: this.REQ_GEN_ID
      }
      this.service.postService(this.apiConstant.SaralRevise.convertToUuid, jsonData).subscribe((res: any) => {
        console.log("responseData======", res);
        console.log("inputlist name", (this.architectureDetailsModel.get([arrList]) as FormArray)?.at(parentIndex).get([att]));
        (this.architectureDetailsModel.get([arrList]) as FormArray)?.at(parentIndex).get([att])?.patchValue({
          "docFileName": res?.docFileName,
          "docContentType": res?.docContentType,
          "docUUID": res?.docUUID,
          "docName": res?.docName,
        })

      });
    }

  }

  uploadFile(event: any, parentIndex: number, childIndex: number, arrList: string) {
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      this.fileNotFound = true;
      ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).reset()
      console.log('file not present');
      return;
    }

    if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf' && fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'PDF') {
      event.target.value = '';
      ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).reset()
      this.fileTypeValidate = true;
      this.fileSizeValidate = false;
      console.log('Please re-check type');
      return;
    }

    if (fileData.size > 5242880) {
      event.target.value = '';
      ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).reset()
      this.fileNotFound = false;
      this.fileTypeValidate = false;
      this.fileSizeValidate = true;
      console.log('Please upload file below 5MB');
      return;
    }
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = ""
    reader.onload = (event: any) => {
      inputValue = event.target.result;
      let jsonData = {
        docName: fileData.name.split(".")[0],
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        buildingPlanReqDetailGenId: this.REQ_GEN_ID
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

  areaDetailsSubmit() {
    console.log('AreaDetailsForm valid', this.areaDetailsForm);
    if (this.areaDetailsForm.invalid) {
      return
    } else {
      this.allFormData.areaDetails = this.areaDetailsForm.value;
      // console.log('AreaDetailsForm valid', this.areaDetailsForm);
      console.log('areaDetails', this.allFormData);
      this.areaDetailTab = false;
      this.floorWiseArea = false;
      this.selectedIndex += 1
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

  calculatePlotAreaRoadWinding() {
    const PL = this.areaDetailsForm.value.plotArea;
    const AAURW = this.areaDetailsForm.value.areaAffectedUnderRoadWidening;

    var newNetPlotArea: any = 0;

    newNetPlotArea = parseFloat(PL ? PL : 0) - parseFloat(AAURW ? AAURW : 0);
    newNetPlotArea = Number(newNetPlotArea > 0 ? newNetPlotArea : 0).toFixed(3);

    this.areaDetailsForm.get(['netPlotArea'])?.setValue(Number(newNetPlotArea));
  }

  // Delhi Jal Board Details
  connectionNumber: boolean = false;
  numberOfConnectionArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  delhiJalBoardSubmit() {
    // console.log("this.djbDetails",this.djbDetails);
    // console.log("this.jalBoardChecked",this.jalBoardChecked);

    if (this.jalBoardChecked) {
      this.allFormData.djbDetails = this.saralTwoView?.djbDetails;
      //console.log("this.allFormData.djbDetails",this.allFormData.djbDetails);
    }
    else {
      if (this.djbDetails.invalid) {
        // console.log("this.djbDetails",this.djbDetails);
        return;
      }
      else {
        // console.log(this.djbDetails.value.isTreePhotographInside[0].docUUID != null)
        // console.log(this.djbDetails.value.isTreephotoGraphOutside[0].docUUID != null)
        if (this.djbDetails.value.isTree == 'Y') {
          if (this.djbDetails.value.isTreePhotographInside[0].docUUID == null && this.djbDetails.value.isTreephotoGraphOutside[0].docUUID == null) {
            alert("please upload the file")
            return
          }
        } else if (this.djbDetails.value.isTree == 'N') {
          if (this.djbDetails.value.isNoTree != true) {
            alert("please click the checkbox of i agree")
            return
          }
        }
        this.allFormData.djbDetails = this.djbDetails.value;
        //this.allFormData.djbDetails = this.djbDetails.getRawValue();
      }
    }
    console.log("delhiJalBoardForm", this.allFormData)
    this.nextStep()
    this.djbTabTabs = false;

  }

  nextStep() {
    this.selectedIndex += 1;
    console.log(this.selectedIndex);

  }

  floorWiseChecked() {
    this.allFormData.floorWiseAreaModel = this.saralTwoView?.floorWiseAreaModel;
    console.log('FloorWiseAreaModel', this.allFormData);
    this.floorWiseTab = false;
    this.selectedIndex += 1;
  }

  floorWiseSubmit() {
    console.log('propertyDetailForm-----', this.floorWiseForm);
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
    //this.allFormData.floorWiseAreaModel = this.floorWiseForm.getRawValue();
    this.allFormData.floorWiseAreaModel = this.floorWiseForm.value;
    this.findNegativeValues(this.floorWiseForm.value)
    // console.log("negativeValues", this.negativeValues);
    // console.log("negativeValues", this.negativeValues.length != 0);

    //console.log('-------', this.allFormData.floorWiseAreaModel);
    if (this.floorWiseForm.invalid) {
      console.log('propertyDetailForm invalid', this.floorWiseForm);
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
        console.log("allFormData", this.allFormData);
        this.selectedIndex += 1
        this.floorWiseTab = false;
      } else {
        alert('Any one field must be filled to continue');
      }
    }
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

  removeFloor(data: any) {
    this.floor.removeAt(data);
  }

  indexValueFloor: number = 1;
  addFloor(indexValueFloor: number) {

    this.floor.push(
      this.fb.group({
        floorName: ['floor' + (this.indexValueFloor)],
        areaFreeFAR: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
        builtUpArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
        netFar: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
        displayOrder: [this.indexValueFloor],
      })
    );
    this.indexValueFloor++;

  }

  // Floor wise Area Functionalities
  inputValueHeight = '1';
  getNumberInputHeight(data: any) {
    let stiltData: number = this.floorWiseForm.value.stilt[0].builtUpArea;
    let height: number;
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
      // this.proposedVital.value.proposedHeightBuilding = this.inputValueHeight;
    }
  }

  //// ATTATCH DRAWING DWG/PDF
  AttatchDrawingSubmit() {
    //console.log("attechmentDocument", this.attechmentDocument);
    if (this.attechmentDocument.invalid) {
      this.fileNotFound = true;
      return
    }
    else {
      if (!this.understandCheck) {
        alert("Please Select the checkbox");
        return
      }
      else {
        this.allFormData.drawingDetails = this.attechmentDocument.value;
        console.log("allFormData.attechmentDocument", this.allFormData);
        this.selectedIndex += 1;
        this.attachDrwingTab = false;
      }
    }

  }

  understandCheck: boolean = false
  understand(event: any) {

    const ischecked = event.checked;
    //console.log("ischecked", ischecked);
    if (ischecked) {
      this.understandCheck = true;
    }
    else
      this.understandCheck = false;
  }


  // event: any, form: any, inputList: string, docName:string, index: number = 0
  uploaddrawingDetailsFile(event: any, form: any, inputList: any, index: number, extensions = ['dwg']) {
    debugger
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    // console.log("testing drawing file",(form.get([inputList]) as FormArray)?.at(index).value.docByteStream)
    if (!this.checkFileType(event, extensions)) {
      event.target.value = '';
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        docName: '',
        docFileName: '',
        docContentType: '',
        docByteStream: '',
        docUUID: '',
      });
      return;
    }
    var fileData = event.target.files[0];
    if (fileData.size > 5242880) {
      this.fileTypeValidate = false;
      this.fileSizeValidate = true;
      event.target.value = '';
      console.log('Please Upload file under 5 MB Size');
      return;
    }

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = "";
    let docName = inputList;


    var inputValue = ""
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      // console.log(base64)
      let jsonData = {
        docName: inputList,
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: base64,
        buildingPlanReqDetailGenId: this.REQ_GEN_ID
      }
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);     
        (this.attechmentDocument.get([inputList]) as FormArray)?.at(index).patchValue({
          "docName": res.data.docName,
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          "docByteStream": res.data.docByteStream
        })

      });
    };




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

  addmoreOtherDocument() {
    this.otherPlan.push(
      this.fb.group({
        docContentType: [''],
        docFileName: [''],
        docName: ['otherPlan'],
        docByteStream: [''],
        docUUID: ['']
      })
    );
  }

  removemoreOtherDocument(data: any) {
    this.otherPlan.removeAt(data);
  }

  ownerShipFormSubmit() {
    if (this.ownerShipDocChecked) {
      this.allFormData.listOwnerShipDocFileDoc = this.listOwnerShipForm.value.listOwnerShipDocFileDoc;
    }
    else {
      if (this.listOwnerShipForm.invalid) {
        this.fileNotFound = true;
        return;
      } else {
        this.allFormData.listOwnerShipDocFileDoc = this.listOwnerShipForm.value.listOwnerShipDocFileDoc;
        console.log("listOwnerShipForm", this.listOwnerShipForm.value);
      }
    }
    console.log("listOwnerShipDocFileDoc", this.allFormData);
    this.selectedIndex += 1;
    this.ownrShipDoc = false;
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

  // Supervision
  superVisorLicenceNumbers: any = [];
  supervisionIIFormSubmit() {
    if (this.superVisorDetails.invalid) {
      return;
    }
    else {
      this.allFormData.superVisorDetails = this.superVisorDetails.getRawValue();
      console.log("superVisorDetails", this.allFormData);
      this.supervisiontwoTab = false
      this.nextStep();
    }
  }

  getsuperVisorLicenceNumber() {
    let requestData;
    this.service.getService(this.apiConstant.supervisor2LicenceNo, requestData).subscribe((res: any) => {
      this.superVisorLicenceNumbers = res.data
      if (res.flag == 200) {
      }
    })
  }

  superVisorLicenceNumber(data: any) {
    let request: any = encodeURIComponent(data);
    let requestData: any = '?licenceNo=' + request;
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data;
        // console.log("res.data[0]", res.data);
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
        //console.log("this.superVisorDetails.", this.superVisorDetails.getRawValue());
      }
    })
  }

  // Structural Eng Details 
  SENumbers!: string[];
  structuralEngineerDetailsSubmit() {
    if (this.structuraldetails.invalid) {
      return
    }
    else {
      this.allFormData.structuraldetails = this.structuraldetails.getRawValue()
      console.log("structuraldetails", this.allFormData);
      this.structuralEngineerTab = false;
      this.nextStep();
    }

  }

  getNumberInputMincafTwo(data: any, numberValueLength: number = 20) {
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

  // 15. Labour Department Details

  labourDepartmentDetailsSubmit() {
    if (this.islabourDepartmentChecked) {
      this.allFormData.labourDetails = this.labourDetails.value;
    }
    else {
      if (this.labourDetails.invalid) {
        return
      }
      this.labourDetails.value.startOfConstructionDate = this.datepipe.transform(this.labourDetails.get(['startOfConstructionDate'])?.value, 'dd-MM-yyyy')
      this.labourDetails.value.endOfConstructionDate = this.datepipe.transform(this.labourDetails.get(['endOfConstructionDate'])?.value, 'dd-MM-yyyy')
      this.allFormData.labourDetails = this.labourDetails.value
    }
    this.labourDeptTab = false;
    console.log("labourDepartmentDetailsForm", this.allFormData)
    this.nextStep();
  }


  photographSubmit() {
    console.log("buildingPhotographForm", this.buildingPhotographForm.value)
    if (this.buildingPhotographForm.invalid) {
      this.fileNotFound = true;
      return
    }
    else {
      console.log("this.buildingPhotographForm.value.photoGraphDetails", this.buildingPhotographForm.value.photoGraphDetails)
      this.allFormData.photoGraphDetails = this.buildingPhotographForm.value.photoGraphDetails
      console.log("photoGraphDetails", this.allFormData);
      this.buildingPhotographTab = false;
      this.nextStep();
      // this.AllRejectionReapplyDataSubmit();
    }

  }

  rejectionReasonSubmit(){
    if (this.rejectionReasonForm.invalid) {
      return
    }
    else {
      this.allFormData.rejectionRemarks = this.rejectionReasonForm.value.rejectionReapplyReason
      console.log("rejection Reason", this.allFormData);
      this.rejectionReasonTab = false;
      this.AllRejectionReapplyDataSubmit();
    }
  }


  rejectionReasonTab: boolean = true;

  showSuccessMsgBar:boolean = false;
  AllRejectionReapplyDataSubmit() {
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    this.allFormData.createdBy = data?.mcdApplicationUser.biometricId;
    this.allFormData.updatedBy = data?.mcdApplicationUser.biometricId;
    this.allFormData.obpModuleType = 10;
    this.allFormData.buildingPlanReqDetailId = this.REQ_ID;
    this.allFormData.buildingPlanReqDetailGenId = this.REQ_GEN_ID;
    this.allFormData.dwgVersion = this.saralTwoView.dwgVersion;
    this.allFormData.planDetails = this.saralTwoView?.planDetails;
    this.allFormData.propertyDetails = this.saralTwoView?.propertyDetails;
    this.allFormData.geoCordinate = this.saralTwoView?.geoCordinate;
    console.log("this.allFormData", this.allFormData);
    this.spinerLoader = true;
    // this.showSuccessMsgBar = true
    // this.router.navigate(['dashboard'])

    this.service.postRejectionReapply(this.apiConstant.rejectionReapply.postRejectionreapplyData, this.allFormData)
      .subscribe(
        (res: any) => {
          console.log("RESPONSE", res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          let genID: any = res.data.obp_building_plan_req.buildingPlanReqDetailGenId;
          let requestID: any = res.data.obp_building_plan_req.buildingPlanReqDetailId;
          console.log('successfull--res', res.data);
          console.log('requestID', requestID);
          const queryParams: NavigationExtras = {
            queryParams: {
              reqGenID: genID,
              reqId: requestID
            }
          };
          this.URL = `main/dashboard/rejection-reapply/formView?reqGenID=${genID}&reqId=${requestID}`;
          this.spinerLoader = false
          this.success = true;
          this.router.navigate(['dashboard'])
          

        });
  }

  openRequest() {
    window.open(this.URL, '_blank');
  }

  goToDashboard() {
    this.showDynamicID = false;
  }

}
