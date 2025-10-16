import { ChangeDetectorRef, Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, NavigationExtras, Params, Router } from '@angular/router';
import { DatePipe, Location } from '@angular/common'; // Explicitly import Location
import { CustomValidator } from 'src/app/form/formValidators';
import { McdService } from 'src/app/services/mcd.service';
import { PaymentReceiptBankService } from 'src/app/services/paymentReceiptBank.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { CancelChallanComponent } from '../../common-components/cancel-challan/cancel-challan.component';
import { SARALJSON } from 'src/app/CONSTANTS/cosntant';

@Component({
  selector: 'app-addition-alteration-form-one',
  templateUrl: './addition-alteration-form-one.component.html',
  styleUrls: ['./addition-alteration-form-one.component.scss']
})
export class AdditionAlterationFormOneComponent {

  FORM_TYPE = '';
  FORM_NAME = '';
  USER: any; 
  GEN_ID = "";
  APP_ID: any;
  REQ_ID: any;
  userToken: any;
  JWTTokens: any;
  moduleType: any;
  isBuildingSubtype: any;
  isNotifiedRoad: any;
  isPloatArea: any;
  zoneName: any;
  module: any;
  raisedRequest: boolean = false;
  selectedIndex: number = 6;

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
  displayedColumns1: string[] = ['position', 'data'];
  ChecklistForm!: FormGroup;
  undertakingForm!: FormGroup;
  underTackingData: any;
  displayedColumns: string[] = ['position', 'undertakings'];
  apiConstant = API_PATH;
  saralTwoView: any;
  planDetailForm!: FormGroup;
  AESDetailsForm!: FormGroup;
  architectLicenceNumberData: any;


  ALLDATASTORE: any = SARALJSON;
   ownerAreaDetailTab:boolean = true;
    areaCheckBoxForm! : FormGroup;
  showAreaDetails: boolean = false;
  areaDetailsForm: any;
 cornerPlotdataMin: boolean = true;
  cornerPlotdataMax: boolean = false;
  cornerPlotNumber: number = 105;
  underRoadWidening: boolean = false;
  plotAreaValue: number = 0;

  structureEngineerForm!:FormGroup;
  vitalCheckBoxForm!:FormGroup;
  floorWiseCheckBoxForm ! :FormGroup;

  constructor(
    private service: McdService,
    private fb: FormBuilder,
    public router: Router,
    private activatedRoute: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    public datepipe: DatePipe,
  ) {
  }

  ngOnInit(): void {
    this.FORM_TYPE = 'Addition Alterarion';
    this.FORM_NAME = 'SANCTION';
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    this.USER = user;
    this.APP_ID = user?.mcdApplicationUser?.biometricId;

    this.activatedRoute.queryParams.subscribe((params: Params) => {
      this.REQ_ID = params['reqId'] ?? '';
      this.GEN_ID = params['reqGenID'] ?? '';
      this.module = params['module'] ?? '';
    });

    let tokens: any = localStorage.getItem('userData');
    let JWTToken = JSON.parse(tokens)
    this.userToken = JWTToken.jwtToken;
    this.JWTTokens = JSON.parse(tokens)

    console.log("tokens", this.JWTTokens.userId);
    this.buildChecklistForm();
    this.buildundertakingForm();
    this.getUnderTackingData();

    //creating form contoller 
    this.buildPlanDetailForm();
    this.buildstructuralEngineerDetailsForm();

    //calling previous details
    this.viewAllDataAdditionAlteration();
    let filtertData = user.mcdApplicationUser.biometricId;
    this.getArchitechtureData(filtertData.toLowerCase());
   this.sameAsPreviousForm();

   this.buildareaDetailsForm();
   this.buildFloorWiseForm();
   this.buildProposedVitalForm();
   this.attechmentDocumentForm();
   this.getsuperVisorLicenceNumber();
   this.buildsupervisionIIForm();
   this.getSE();
   this.buildDelhiJalBoardForm();
   this.buildlabourDepartmentDetailsForm();
   this.buildbuildingPhotographForm();

    setTimeout(() => {
      this.areaCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showAreaDetails = true;
          console.log('Value is '+this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showAreaDetails = false;
          this.ownerAreaDetailTab = true;
        }
      }
    );

    this.areaDetailsForm.controls['isCornerPlot'].valueChanges.subscribe(
      (value:any) => {
        this.areaDetailsForm.get(['plotArea'])?.setValue(0);
        this.calculatePlotAreaRoadWinding();
      }
    );

    this.areaDetailsForm.controls[
      'isAreaUnderRoadWidening'
    ].valueChanges.subscribe((value:any) => {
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

    this.floorWiseCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showFloorAreaDetails = true;
          console.log('Value is '+this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showFloorAreaDetails = false;
          this.floorWiseTab = true;
        }
      }
    );
    
    this.vitalCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showVitalComponent = true;
          
        } else {
          this.showVitalComponent = false;
          this.pvtTab = true;
        }
      }
    );

    this.atchDrawingCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showAtch = true;
          
        } else {
          this.showAtch = false;
          this.attachDrwingTab = true;
        }
      }
    );

    this.ownerDocCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showOwnerDoc = true;
          
        } else {
          this.showOwnerDoc = false;
          this.ownrShipDoc = true
        }
      }
    );
    this.SupervisionForm.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showSuperVision = true;
          console.log('Value is '+this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showSuperVision = false;
          this.supervisiontwo =true;
        }
      }
    );

     this.structureEngineerForm.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showStructureEngineer = true;
          console.log('Value is '+this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showStructureEngineer = false;
          this.seTab = true;
        }
      }
    );
    this.jalBoardFormCheck.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showJalBoard = true;
          console.log('Value is '+this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showJalBoard = false;
          this.djbTab = true;
        }
      }
    );
    this.labourCheckBoxForm.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showlabour = true;
          console.log('Value is '+this.saralTwoView.areaDetails.plotArea);
        } else {
          this.showlabour = false;
          this.labourDetailsTab =true;
        }
      }
    );
    this.buildPicCheckBox.controls['samePrevious'].valueChanges.subscribe(
      (value:any) => {
        console.log(value +"value is");
        if(value){
          this.showBuildPic = true;
          
        } else {
          this.showBuildPic = false;
        }
      }
    );
    }, 2000);    
     this.listOwnerShipForm = this.fb.group({
      listOwnerShipDocFileDoc: this.fb.array([this.addOwnerShipDocs()])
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

  calculatePlotAreaRoadWinding() {
    // this.netPlotAreaTotal = this.areaDetailsForm.value.areaAffectedUnderRoadWidening - this.areaDetailsForm.value.plotArea
    const PL = this.areaDetailsForm.value.plotArea;
    const AAURW = this.areaDetailsForm.value.areaAffectedUnderRoadWidening;

    var newNetPlotArea: any = 0;

    newNetPlotArea = parseFloat(PL ? PL : 0) - parseFloat(AAURW ? AAURW : 0);
    newNetPlotArea = Number(newNetPlotArea > 0 ? newNetPlotArea : 0).toFixed(3);

    this.areaDetailsForm.get(['netPlotArea'])?.setValue(Number(newNetPlotArea));
  }

  // to get details from view api 
  viewAllDataAdditionAlteration() {
    let requestData: any = this.GEN_ID;
    this.service.getDService(this.apiConstant.additionAlteration.getAllDataDetailsForCaf1AndCaf2, requestData).subscribe((res: any) => {
console.warn(res.data,"viewAllDataAdditionAlteration");
      // this.spinerLoader = false;
      this.saralTwoView = res.data;
      this.areaDetailsForm?.patchValue(res.data.areaDetails);

      //   this.renderTwo = true//---------------------------------------tbd
      //   console.log("success", this.saralTwoView)
      // this.activeUser = this.saralTwoView.geoCordinate.createdBy?.toLowerCase();
      //   console.log("this.activeUser", this.activeUser)
      //   this.getArchitechtureData(this.activeUser)
      //   this.getNocHistoty(this.saralTwoView.createdBy, this.saralTwoView.buildingPlanReqDetailGenId)
    })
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

  getZoneName(data: any) {
    let buildingSubtypeArr = ["Residential Plotted Development", "Village Abadi", "Unauthorized Regularized Colony"]
    this.isPloatArea = data[1]
    this.zoneName = data[0]
    this.isNotifiedRoad = data[4]
    this.moduleType = data[6]
    if (buildingSubtypeArr.includes(data[2]) != true) {
      this.isBuildingSubtype = data[2]
    }
  }

  raisedForAdditonAlteration() {
    this.raisedRequest = true;
  }

  tabChanged(data: any) {
    this.selectedIndex = data.index;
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

  ChecklistFormSubmit() {
    console.log(this.ChecklistForm.value);
    if (this.ChecklistForm.value.agree == '' || this.ChecklistForm.value.agree == false) {
      return
    } else {
      // this.underTackingDetails = false;
      this.selectedIndex += 1
    }
  }

  undertakingFormSubmit() {
    console.log(this.undertakingForm.value);
    if (this.undertakingForm.value.agree == '' || this.undertakingForm.value.agree == false) {
    } else {
      // this.planDetailss = false;
      this.selectedIndex += 1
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
  buildPlanDetailForm() {
    this.planDetailForm = this.fb.group({
      planTypeId: ['', [Validators.required]],
      buildingType: ['', [Validators.required]],
      buildingSubTypeId: ['', [Validators.required]],
    });
  }

  architectEngSubmit() {
    this.selectedIndex += 1;
  }

  nextStep() {
    this.selectedIndex += 1;
  }

  previousStep() {
    this.selectedIndex -= 1;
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

  
  areaDetailsHide(){
    this.selectedIndex +=1;
    this.ownerAreaDetailTab = false;
  }

  sameAsPreviousForm(){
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
    this.vitalCheckBoxForm =this.fb.group({
      samePrevious: [''],
    })
    this.buildPicCheckBox =this.fb.group({
      samePrevious: [''],
    })
    this.atchDrawingCheckBoxForm = this.fb.group({
      samePrevious: [''],
    });
    this.ownerDocCheckBoxForm = this.fb.group({
      samePrevious: [''],
    });
 }

 //floor-wise
 floorWiseTab:boolean =true;
 floorWiseForm: any;
  negativeValues: number[] = [];
  pvcdetail!: boolean;
  showFloorAreaDetails: boolean = false;
  indexValudBasement: number = 1;
  indexValudShow: number = 2;
  indexValueFloor: number = 1;

  get basement(): FormArray {
    return this.floorWiseForm.get('basement') as FormArray;
  }

  get stilt(): FormArray {
    return this.floorWiseForm.get('stilt') as FormArray;
  }

  get floor(): FormArray {
    return this.floorWiseForm.get('floor') as FormArray;
  }

  get basementFormControls() {
    return (this.floorWiseForm.controls['basement'] as FormArray).controls;
  }

   get floorFormControls() {
    return (this.floorWiseForm.controls['floor'] as FormArray).controls;
  }

  get stiltFormControls() {
    return (this.floorWiseForm.controls['stilt'] as FormArray).controls;
  }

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
        this.floorWiseTab=false;
        this.pvcdetail = false;
        // this.negativeValues=[]
      } else {
        alert('Any one field must be filled to continue');
      }
    }
    // this.negativeValues=[]
  }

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
  floorWiseAreaSum = {
    PBA: 0,
    AFAR: 0,
    NFAR: 0,
    TFAR: 0,
  };

  buildFloorWiseForm() {
    this.floorWiseForm = this.fb.group({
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
  }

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

  nextFloorWise(){
    this.selectedIndex +=1;
    this.floorWiseTab = false;
  }


  //Proposed Vital Component Details
  showVitalComponent!:boolean;
  pvtTab:boolean = true;
  proposedVital!: FormGroup;
  inputValueHeight = '1';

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

    proposedVitalSubmit() {
    this.ALLDATASTORE.vitalComponentDetails = this.proposedVital.value;
    console.log('data', this.ALLDATASTORE.vitalComponentDetails);
    console.log('final--data', this.ALLDATASTORE);
    if (this.proposedVital.invalid) {
      console.log('propertyDetailForm');
    } else {
      this.selectedIndex += 1;
      this.pvtTab= false;
    }
  }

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

  proposedVitalNext(){
    this.selectedIndex +=1;
    this.pvtTab = false;
  }

//Drwing
  attachDrwingTab:boolean = true;
  attechmentDocument!: FormGroup;
  atchDrawingCheckBoxForm!:FormGroup;
  showAtch!:boolean;
  understandCheck: boolean = false

  attachDocumentSubmit(){
    this.attechmentDocument.value.otherPlan =
        this.attechmentDocument.value.otherPlan.filter((obj: any) => {
          console.log('-------', obj);
          return obj?.docByteStream || obj?.docContentType;
        });
    this.ALLDATASTORE.drawingDetails = this.attechmentDocument.value;
    console.log('Attachment Value is '+this.ALLDATASTORE.drawingDetails);
    if (this.attechmentDocument.invalid) {
      console.log('propertyDetailForm');
    } else {
      this.selectedIndex += 1
      this.attachDrwingTab= false;
    }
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
          docUUID:['']
        })],
        [Validators.maxLength(10)]
      ),
    });
  }

   fileTypeForm() {
    return this.fb.group({
      docContentType: ['', ],
      docFileName: ['', Validators.required],
      docName: ['', ],
      docByteStream: ['', ],
      docUUID:['']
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

   uploadAttechedFileDwg(event: any,fileName: any,index: number,extensions = ['dwg']) {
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
        docFileName:fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: base64,
        buildingPlanReqDetailGenId: this.GEN_ID
      }
      this.service.postService(this.apiConstant.additionAlteration.additionAlterationDmsInsert, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);     
        (this.attechmentDocument.get([fileName]) as FormArray)?.at(index).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
        })
  
      });
    };
  
    if (fileData.size > 15728640) {
      event.target.value = '';
      alert('Please Upload under 15 MB File');
      return;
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

  addmoreOtherDocument() {
    this.otherPlan.push(
      this.fb.group({
        docName: 'OtherPlan',
        docContentType: null,
        docFileName: null,
        docByteStream: null,
        docUUID:''
      })
    );
  }
  removemoreOtherDocument(data: any) {
    this.otherPlan.removeAt(data);
  }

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

  understand(data: any) {
    // console.log("data",data)
    // console.log("data value",data.target.checked)
    this.understandCheck = data.target.checked
  }

  //Owner
  ownrShipDoc:boolean=true;
  ownerDocCheckBoxForm!:FormGroup;
  showOwnerDoc!:boolean;
  listOwnerShipForm!: FormGroup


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

  addOwnerShipDocs() {
    return this.fb.group({
      documentType: ['', [Validators.required]],
      nameOfDocument: [''],
      docName: [''],
      docContentType: [''],
      docFileName: ['',[Validators.required]],
      docByteStream: ['', []],
      docUUID:['']
    })
  }

  get ownershipDocuments(): FormArray {
      return this.listOwnerShipForm.get('listOwnerShipDocFileDoc') as FormArray
    }

    submitListOwnerShipForm() {
    this.ALLDATASTORE.listOwnerShipDocFileDoc = this.listOwnerShipForm.value.listOwnerShipDocFileDoc;
    console.log("listOwnerShipDocFileDoc", this.ALLDATASTORE.listOwnerShipDocFileDoc);
    this.hideOwnership();
  }

  hideOwnership(){
    this.selectedIndex +=1;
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

    ownershipDocumentDetailsFile(event: any, count: number, formName: any, formArrayName: string,docType:string) {
    if (!this.checkFileType(event)) {
      event.target.value = "";
      return
    }
    var fileData = event.target.files[0];

     //<!-- Aman -- Start -->
    // if(formArrayName === 'isTreePhotographInside'){
    //   if (fileData && fileData.type === 'application/pdf') {
    //   this.uploadedTreePhotographFiles[count] = fileData; // ✅ Store file for view/delete buttons
    //   }
    // }else if(formArrayName === 'isTreephotoGraphOutside'){
    //   if (fileData && fileData.type === 'application/pdf') {
    //   this.uploadedTreePhotographOutside[count] = fileData; // ✅ Store file for view/delete buttons
    //   }
    // }else 
    if (formArrayName === 'photoGraphDetails'){
      this.uploadedbuildingPhotographFiles[count] = fileData; // ✅ Store file for view/delete buttons
    }else{
       if (fileData && fileData.type === 'application/pdf') {
       this.uploadedFiles[count] = fileData; // ✅ Store file for view/delete buttons
      }
    }
    //<!-- Aman -- End -->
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

  convertByteStreamToUUID(fileData: any, event: any, form: any, inputList: string, index: any, docType: any) {
    let jsonData = {
      docName: "",
      docFileName: fileData.name,
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      buildingPlanReqDetailGenId: this.GEN_ID
    }
    // console.log("jsonData", jsonData);
    this.service.postService(this.apiConstant.additionAlteration.additionAlterationDmsInsert, jsonData).subscribe((res: any) => {
       console.log("responseData======", res.data);  
      if(res){
        (form.get([inputList]) as FormArray)?.at(index).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          "doctype": docType
        })
      }
    });
     console.log("Heloooooooo",(form.get([inputList]) as FormArray)?.at(index));
  }


  //Supervision
   supervisiontwo:boolean = true;
   SupervisionForm!:FormGroup;
   showSuperVision!:Boolean;
   superVisorDetails!: FormGroup;
   superVisorLicenceNumbers: any = [];

  getsuperVisorLicenceNumber() {
    let requestData;
    this.service.getService(this.apiConstant.supervisor2LicenceNo, requestData).subscribe((res: any) => {
      this.superVisorLicenceNumbers = res.data
      if (res.flag == 200) {
      }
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
      buildingPlanReqDetailGenId: this.GEN_ID,
      supervisorType: ["SV"]
    });
    (this.superVisorDetails as FormGroup).disable();
    (this.superVisorDetails as FormGroup).get(['licenseNum'])?.enable()
  }

  supervisionIIFormSubmit() {
    this.ALLDATASTORE.superVisorDetails = this.superVisorDetails.getRawValue()
    this.hideSupervisipn();
  }

  hideSupervisipn(){
    this.selectedIndex +=1;
    this.supervisiontwo= false;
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

  //Structural Engineer Details
  seTab:boolean=true;
  showStructureEngineer!: boolean;
  structuraldetails!:FormGroup;
  SENumbers: object | any = {};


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

  structuralEngineerDetailsSubmit() {
    this.ALLDATASTORE.structuraldetails = this.structuraldetails.getRawValue()
    this.hideStructuralEngineer();
  }

  hideStructuralEngineer(){
    this.selectedIndex +=1;
     this.seTab=false;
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

  getSE() {
    let requestData;
    this.service.getService(this.apiConstant.SE2LicenceNo, requestData).subscribe((res: any) => {
      this.SENumbers = res.data
      if (res.flag == 200) {
      }
    })
  }

  // djb
  djbTab:boolean = true;
  jalBoardFormCheck!:FormGroup;
  showJalBoard!:boolean; 
  djbDetails!:FormGroup;
  connectionNumber:boolean=false;
  numberOfConnectionArray=[1,2,3,4,5,6,7,8,9,10]

  buildDelhiJalBoardForm() {
    this.djbDetails = this.fb.group({
      isWaterConnection: ['No', [Validators.required]],
      noOfConn: ['', [Validators.required]],
      connectionNumber: [''],
      appType: ['null']
    })
    console.log("this.djbDetails", this.djbDetails.value);

  }
  delhiJalBoardSubmit() {
    this.ALLDATASTORE.djbDetails = this.djbDetails.value;
    this.nextStep13();
  }

  nextStep13(){
    this.selectedIndex +=1;
    this.djbTab = false;
  }

  haveConnection(data:any){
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

  // Labour Department Details
  lbrTab:boolean = true;
  labourCheckBoxForm! : FormGroup;
  showlabour!:boolean;
  labourDetailsTab!: boolean;
  labourDetailsForm!:FormGroup;


  buildlabourDepartmentDetailsForm() {
    this.labourDetailsForm = this.fb.group({
      startOfConstructionDate: ['', [Validators.required]],
      endOfConstructionDate: ['', [Validators.required]]
    })
  }

  labourDepartmentDetailsSubmit() {
    this.labourDetailsForm.value.startOfConstructionDate = this.datepipe.transform(this.labourDetailsForm.get(['startOfConstructionDate'])?.value, 'dd-MM-yyyy')
    this.labourDetailsForm.value.endOfConstructionDate = this.datepipe.transform(this.labourDetailsForm.get(['endOfConstructionDate'])?.value, 'dd-MM-yyyy')
    this.ALLDATASTORE.labourDetails = this.labourDetailsForm.value
    console.log("labourDepartmentDetailsForm", this.ALLDATASTORE)
    this.hideLabr();
  }

  hideLabr(){
    this.selectedIndex +=1;
    this.lbrTab = false;
  }

  today = new Date();
  startAfterDate45 = new Date(new Date().setDate(this.today.getDate() + 45));  
  selectDateAfterOneYEar = this.startAfterDate45.getFullYear() + 1;
  newYearDate = new Date(new Date().getTime() + (1872 * 24 * 60 * 60 * 1000));


  // Building Photograph Details
  buildPicCheckBox!:FormGroup;
  showBuildPic!:boolean;
  buildingPhotographForm!:FormGroup;
  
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
    docUUID:[""]
  })
}
get buildingPhotographDocument(): FormArray {
  return this.buildingPhotographForm.get('photoGraphDetails') as FormArray
}
addbuildingPhotograph() {
  this.buildingPhotographDocument.push(this.buildingPhoto())
}
// removebuildingPhotograph(data: any) {
//   this.buildingPhotographDocument.removeAt(data)
// }

photographSubmit() {
    console.log("this.buildingPhotographForm.value.photoGraphDetails", this.buildingPhotographForm.value.photoGraphDetails)
    console.log("value "+this.buildingPhotographForm.valid)
    this.ALLDATASTORE.photoGraphDetails = this.buildingPhotographForm.value.photoGraphDetails
  }


  // Submit
  spinerLoader!: boolean;
  success = false;
  URL = "";

  AlldataSubmit() {
     
        this.spinerLoader = true;
        
        let data: any = localStorage.getItem('userData');
        data = JSON.parse(data);
       
        this.ALLDATASTORE.planDetails = this.saralTwoView.planDetails;
        this.ALLDATASTORE.propertyDetails = this.saralTwoView.propertyDetails;
        this.ALLDATASTORE.architectLicenceNumberData = this.architectLicenceNumberData;
        this.ALLDATASTORE.geoCordinate = this.saralTwoView.geoCordinate;
        // if(this.showPreviousOwnerDetails){
          this.ALLDATASTORE.architectureDetailsModel = this.saralTwoView.architectureDetailsModel;
        // }
        
        
        if(this.showAreaDetails){
          this.ALLDATASTORE.areaDetails = this.saralTwoView.areaDetails;
        }
        if(this.showFloorAreaDetails){
          this.ALLDATASTORE.floorWiseAreaModel = this.saralTwoView.floorWiseAreaModel
        }
        if(this.showSuperVision){
          this.ALLDATASTORE.superVisorDetails= this.saralTwoView.superVisorDetails;
        }
        if(this.showStructureEngineer){
          this.ALLDATASTORE.structuraldetails = this.saralTwoView.structuraldetails;
        }
        if(this.showVitalComponent){
          this.ALLDATASTORE.vitalComponentDetails = this.saralTwoView.vitalComponentDetails
        }
       if(this.showJalBoard){
        this.ALLDATASTORE.djbDetails = this.saralTwoView.djbDetails
       }
       if(this.showlabour){
        this.ALLDATASTORE.labourDetails=this.saralTwoView.labourDetails;
       }
       if(this.showBuildPic){
        this.ALLDATASTORE.photoGraphDetails = this.saralTwoView.photoGraphDetails
       }
       if(this.showAtch){
        this.ALLDATASTORE.drawingDetails = this.saralTwoView.drawingDetails;
       }
       if(this.showOwnerDoc){
        this.ALLDATASTORE.listOwnerShipDocFileDoc=this.saralTwoView.listOwnerShipDocFileDoc;
       }
        
      this.ALLDATASTORE.createdBy = data?.mcdApplicationUser.biometricId;
      this.ALLDATASTORE.updatedBy = data?.mcdApplicationUser.biometricId;
      this.ALLDATASTORE.obpModuleType = 13;
      this.ALLDATASTORE.buildingPlanReqDetailId = this.saralTwoView.buildingPlanReqDetailId;
        
      console.warn('currentUSer', this.ALLDATASTORE);
        // this.apiConstant.submitSaralForm1
        // http://172.18.1.175:9011/obps/save/sanctionform
        this.service
          .postService(this.apiConstant.additionAlteration.saveDataForAdditionAlteration, this.ALLDATASTORE)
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
              this.URL =  `main/addition-alteration/form-one-view?reqGenID=${genID}`;
              this.spinerLoader = false
              this.success = true
            },
            (error) => {
              this.spinerLoader = false;
            }
          );
      
    }


  openRequest(){
    window.open(this.URL, '_blank');
  }

    //<!-- Aman -- Start -->
      viewDocument(ev: any, uuid: string, docContentType: string): void {
        console.warn("uuid", uuid, "docContentType", docContentType);
        ev.preventDefault();
    
        let contentType: string = '';
        const extension = docContentType.split('.').pop()?.toLowerCase();
    
        switch (extension) {
          case 'pdf':
            contentType = 'application/pdf';
            break;
          case 'jpeg':
          case 'jpg':
            contentType = 'image/jpeg';
            break;
          default:
            contentType = 'application/octet-stream';
            break;
        }
    
        const request = {
          "docContentType": contentType,
          "docName": docContentType,
          "docByteStream": "",
          "docFileName": docContentType,
          "docUUID": uuid,
          "docId": null
        };
    
        this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
          console.log("API response: ", res);
          const byteStream = res?.data?.docByteStream;
    
          if (byteStream) {
            let fileBlob = new Blob();
            if (contentType === "application/pdf") {
              fileBlob = new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'application/pdf' });
            } else if (contentType === "image/jpeg") {
              fileBlob = new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'image/jpeg' });
            }
    
            const fileUrl = URL.createObjectURL(fileBlob);
            window.open(fileUrl, '_blank');
          } else {
            console.error("No file data received or the file could not be found.");
          }
        }, (err) => {
          console.error("Error fetching the document: ", err);
        });
      }


       uploadedFiles: (File | null)[] = [];
      uploadedbuildingPhotographFiles: (File | null)[] = [];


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

//<!-- Aman -- Start -->
  removebuildingPhotograph(formArrayNames: any, count: any) {
    formArrayNames.removeAt(count)
    this.deletebuildingPhotograph(count);
  }
  //<!-- Aman -- End -->
}