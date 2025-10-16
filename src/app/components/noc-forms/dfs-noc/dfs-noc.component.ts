
// Bug: API has dd mm ss
//--------------Imports--------------------
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { Location } from '@angular/common'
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
  selector: 'app-dfs-noc',
  templateUrl: './dfs-noc.component.html',
  styleUrls: ['./dfs-noc.component.scss', '../../../shared-styles/saral-form-one.scss']
})

export class DfsNOCComponent {

  apiConstant = API_PATH;
  oldfile: string = ''
  uuid: string = ''
  spinerLoader: boolean = false;
  fileUploadAPI: boolean = false;
  selectedIndex: number = 0;

  errorMessage: any = '';
  FROM_TITLE = ''
  FORM_NAME = "";
  ROUTES: any = {
    'SARAL': 'saralBuildingPlan',
    'UPTO500': 'upto500BuildingPlan',
    'SANCTION': 'sanctionBuildingPlan'
  }

  userDetails: any;
  fileTypeValidate: boolean = false;
  filenoname: boolean = false;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  filenotype: boolean = false;
  isReferBack: string = ''
  form2disable: boolean = true;
  form3disable: boolean = true;
  form4disable: boolean = true;
  form5disable: boolean = true;
  firServicesNocFormPart1!: FormGroup;
  firServicesNocFormPart2!: FormGroup;
  firServicesNocFormPart3!: FormGroup;
  firServicesNocFormPart4!: FormGroup;
  firServicesNocFormPart5!: FormGroup;
  ALLDATA: any = {};

  divisionValues: any = [{ "name": "East Delhi", "id": 1 },
  { "name": "North West Delhi", "id": 2 },
  { "name": "West Delhi", "id": 3 },
  { "name": "South West Delhi", "id": 4 },
  { "name": "South Delhi", "id": 5 },
  { "name": "Central Delhi", "id": 6 }];
  documentType: any = ['Layout', 'Drawing File', 'Smoke Management Drawing', 'Firefighting Drawing (including cross section of water tanks)', 'Other'];

  requestId: any;
  reqGenID: any;

  constructor(private router: Router,
    private fb: FormBuilder,
    private service: McdService,
    private location: Location,
    private activatedRoute: ActivatedRoute) {

    let userData: any = localStorage.getItem('userData');
    this.userDetails = JSON.parse(userData).mcdApplicationUser.biometricId;

  }

  ngOnInit(): void {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;

    this.isReferBack = queryParams.params.referBack
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;
    console.log("Fire Services NOC >> " + this.requestId + " " + this.reqGenID);
    this.FORM_NAME = this.getFormName();
    this.buildNocFormPart1();
    this.buildNocFormPart2();
    this.buildNocFormPart3();
    this.buildNocFormPart4();
    this.buildNocFormPart5();
  }

  getFormName() {
    if (this.router.url.includes("saralBuildingPlan")) {
      // this.ALLDATASTORE.obpModuleType = 1
      this.FROM_TITLE = 'Saral Scheme Building Plan'
      return 'SARAL'
    } else if (this.router.url.includes("upto500BuildingPlan")) {
      this.FROM_TITLE = 'Upto 500 Scheme Building Plan'
      // this.ALLDATASTORE.obpModuleType = 3
      return 'UPTO500'
    } else if (this.router.url.includes("sanctionBuildingPlan")) {
      this.FROM_TITLE = 'Sanction Scheme of Building Plan'
      // this.ALLDATASTORE.obpModuleType = 4
      return 'SANCTION'
    }
    else if (this.router.url.includes("buildingplanregistration")) {
      this.FROM_TITLE = 'Building Plan Registration'
      // this.ALLDATASTORE.obpModuleType = 4
      return 'BUILDING_REG'
    }
    else if (this.router.url.includes("fireServicesNOC")) {
      this.FROM_TITLE = 'Delhi Fire Services NOC Form'
      // this.ALLDATASTORE.obpModuleType = 4
      return 'NOC_FORM'
    }
    return ''
  }
  //////////BUILD FORM
  buildNocFormPart1() {
    this.firServicesNocFormPart1 = this.fb.group({
      divison: ['', [Validators.required]],
      typeOfOccupancy: ['', [Validators.required, Validators.maxLength(200)]],
      buildingHt: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      numberOfFloors: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      coveredAreaAtGroundFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      floorArea: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      numberOfBasement: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      basementFloorAreaIfAny: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      totalCoveredAreaInDFS: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      roadWidth: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      gateWidth: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      internalRoadWidth: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      buildingLineDistance: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      accessRemarks: ['', Validators.maxLength(500)],
      travelDistance: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      deadTravelDistance: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      upperFloorStaicase: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      basementStaircase: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      widthOfUpperFloorStaircase: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      widthOfBasementsStaircase: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      provisionOfStaircase: ['', [Validators.required]],
      fireTower: ['', [Validators.required]],
      noOfStairCaseToTerrace: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      ramp: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      isFireCheckDoorProtectionExits: ['', [Validators.required]],
      isPressurizationProtectionExits: ['', [Validators.required]],
      widthOfCorridor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      doorWidth: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      doorLength: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      exitsRemarks: ['', Validators.maxLength(500)]
    });
  }

  buildNocFormPart2() {
    this.firServicesNocFormPart2 = this.fb.group({
      compartmentLength: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      compartmentsAtUpperLevel: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      compartmentsAtBasementLevel: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      compartmentFireWall: ['', [Validators.required]],
      isFireCurtainRating: ['', [Validators.required]],
      waterCurtain: ['', [Validators.required]],
      isFireDampers: ['', [Validators.required]],
      isFireCheckDoorCompartment: ['', [Validators.required]],
      compartmentRemarks: ['', Validators.maxLength(500)],
      mechanicalNaturalVentilation: ['', [Validators.required, Validators.maxLength(200)]],
      basementsAirChanges: ['', [Validators.required]],
      upperFloorsAirChange: ['', [Validators.required]],
      freshAir: ['', [Validators.required]],
      exhaustAirDischargeCeilingLevel: ['', [Validators.required]],
      locOfFreshAir: ['', [Validators.required]],
      exhaustAirCutOuts: ['', [Validators.required]],
      ventilationOfFreshAir: ['', [Validators.required]],
      smokeRemarks: ['', Validators.maxLength(500)],
      totalNoFireExtinguishersEachFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      fireExtinguishersRemarks: ['', Validators.maxLength(500)],
      firstAidlocation: ['', [Validators.required]],
      firstAidNoOnFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      firstAidRemarks: ['', Validators.maxLength(500)],
      typeOfDetectors: ['', [Validators.required, Validators.maxLength(200)]],
      falseCeiling: ['', [Validators.required]],
      provisionOfDetectorsInDuct: ['', [Validators.required]],
      fireDetectionRemarks: ['', Validators.maxLength(500)],
      electricFireAlarm: ['', [Validators.required]],
      publicAddressSystem: ['', [Validators.required]],
    });
  }

  buildNocFormPart3() {
    this.firServicesNocFormPart3 = this.fb.group({
      numberOfSprinklerHead: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      basementSprinkler: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      upperFloorSprinkler: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      sprinklerFalseCeiling: ['', [Validators.required]],
      calculation: ['', [Validators.required]],
      sprinklerfireServicesInlet: ['', [Validators.required]],
      sizeOfRiser: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      noOfHydrantsPerFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      staircaseLocation: ['', [Validators.required]],
      hoseBoxesNearLandingValve: ['', [Validators.required]],
      internalHydrantfireServicesInlet: ['', [Validators.required]],
      internalHydrantsRemarks: ['', Validators.maxLength(500)],
      noOfYardHydrantsPerFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      distbetweenHydrants: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      hoseBox: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      yardHydrantsRemarks: ['', Validators.maxLength(500)],
      locationOfPumpRoom: ['', [Validators.required, Validators.maxLength(200)]],
      dischargeOfGroundLevelPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      headOfGroundLevelPMainPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      noOfMainPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      jockeyPumpOutput: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      jockeyPumpHead: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      numberOfJockeyPumps: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      standbyPumpOutput: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      standbyPumpHead: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      pumpHouseAccess: ['', [Validators.required]],
      dischargeOfTerraceLevelPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      headTerraceLevelPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      pumpingRemarks: ['', Validators.maxLength(500)]
    });
  }

  buildNocFormPart4() {
    this.firServicesNocFormPart4 = this.fb.group({
      locationOfUndergroundTank: ['', [Validators.required, Validators.maxLength(200)]],
      undergroundTankCapacity: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      drawOffConnection: ['', [Validators.required]],
      fireServiceInlet: ['', [Validators.required]],
      accessToTank: ['', [Validators.required]],
      overheadTankCapacity: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      ladderForInspection: ['', [Validators.required]],
      crossSectionDrawingTank: ['', [Validators.required]],
      waterStorageRemarks: ['', Validators.maxLength(500)],
      exitSignage: ['', [Validators.required]],
      noOfPassengerLifts: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      noOfCarLifts: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      noOfFireLifts: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      firemenLiftSwich: ['', [Validators.required]],
      pressurizationOfLiftShaft: ['', [Validators.required]],
      pressurizationOfLiftLobby: ['', [Validators.required]],
      provisonRemarks: ['', Validators.maxLength(500)],
      powerSupply: ['', [Validators.required]],
      levelFloor: ['', [Validators.required, Validators.maxLength(200)]],
      areaAtEachLevel: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      directAccessToStaircase: ['', [Validators.required]],
      fireCheckFloor: ['', [Validators.required]],
      refugeRemarks: ['', Validators.maxLength(500)],
      proposedLocationOfControl: ['', [Validators.required]],
      provisionOfFireSafetyOfficer: ['', [Validators.required]],
      controlRoomRemarks: ['', Validators.maxLength(500)],
      fireProtectionSystems: ['', Validators.maxLength(500)]
    });
  }

  buildNocFormPart5() {
    this.firServicesNocFormPart5 = this.fb.group({
      // documentType: ['', [Validators.required, Validators.maxLength(200)]],
      drawing: this.documentForm(),
      remarks: ['', Validators.maxLength(500)],
      degreeCertificate: ['', this.fb.array([this.addOwnerShipDocs()])],
      // listOwnerShipDocFileDoc: this.fb.array([this.addOwnerShipDocs()])
    });
  }
  ////////////
  documentForm() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', [Validators.maxLength(500)]),
      }),
    ]);
  }
  valiReq() {
    return [Validators.required];
  }
  addOwnerShipDocs() {
    return this.fb.group({
      docContentType: ['', [Validators.required]], // either pdf/dwg
      docName: [''], // document type like layout
      docByteStream: ['', [Validators.required]],
      docFileName: [''], // file name
      docId: [''],
      docUuId: [''],
      buildingPlanReqDetailGenId: 0
    })
  }
  get degreeCertificate(): FormArray {
    console.log(this.firServicesNocFormPart5);
    return this.firServicesNocFormPart5.get('degreeCertificate') as FormArray
  }
  previousStep() {
    this.selectedIndex -= 1;
  }

  tabChanged(data: any) {
    this.selectedIndex = data.index;
  }

  nextStep() {
    this.selectedIndex += 1;
  }
  /*uploadDocuments(event: any, formName: any, formArrayName: string) {
    if (!this.checkFileType(event)) {
      event.target.value = "";
      return
    }

    var fileData = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(fileData);

    reader.onload = (event: any) => {
      console.log(event.target.result.split(',')[1])
      let arr = event.target.result.split(',')[1];
      let base64 = arr;
      // this.firServicesNocFormPart5 = event.target.result;

      (formName.get([formArrayName])).patchValue({
        "docContentType": fileData.name.split(".")[1],
        "docName": this.firServicesNocFormPart5.value.documentName,
        "docByteStream": base64,
        "docFileName": fileData.name.split(".")[0],
        "documentType": this.firServicesNocFormPart5.value.documentType,
        "buildingPlanReqDetailGenId":this.reqGenID,
        "docId": 0,
        "docUuId": 0
      })
      console.log("---------->", formName.value);
      // return
    };

  }*/
  getListValues(form: any, arrList: any): FormArray {
    // console.log((form?.get([arrList]) as FormArray).value);
    return form?.get([arrList]) as FormArray;

  }
showDwgLabel:boolean = false;
  uploadDocuments(event: any, form: any, inputList: string, index: number = 0) {
    console.log(form.value[inputList][index].docContentType);
    this.fileTypeValidate = false;
    this.filenoname = false
    this.fileSizeValidate = false;
    this.filenotype = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileNotFound = true;
      console.log('file not present');
      return;
    }
    // console.log(fileData.name);
    // console.log(fileData.name.split(/\.(?=[^\.]+$)/)[1]);
    if (form.value[inputList][index].docContentType == 'Layout' || form.value[inputList][index].docContentType == 'Drawing File' || form.value[inputList][index].docContentType == 'Smoke Management Drawing' || form.value[inputList][index].docContentType == 'Firefighting Drawing (including cross section of water tanks)'){
      if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'dwg') {
        this.showDwgLabel = true;
        event.target.value = '';
        (form.get([inputList]) as FormArray).at(index).reset('');
        this.fileTypeValidate = true;
        console.log('Please upload dwg file');
        return;
      }
    }
    else if(form.value[inputList][index].docContentType == 'Other'){
      if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf') {
        this.showDwgLabel = false;
        event.target.value = '';
        (form.get([inputList]) as FormArray).at(index).reset('');
        this.fileTypeValidate = true;
        console.log('Please re-check type');
        return;
      }
    }
      

    if (fileData.size > 5242880) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileSizeValidate = true;
      console.log('Please re-check file');
      return;
    }
    if (!form.value[inputList][index].docFileName) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.filenoname = true;
      console.log('Please Enter a name');
      return;
    }
    if (!form.value[inputList][index].docContentType) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.filenotype = true;
      console.log('Please Selecct doc type');
      return;
    }

    //First Removeing previous copy
    if (form.value[inputList][index].docByteStream)
      this.removeDocumentCall(form, inputList, this.uuid, this.oldfile, index)

    //Now adding new copy
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      this.oldfile = form.value[inputList][index].docFileName
      inputValue = event.target.result;
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        docByteStream: inputValue.slice(28),
        docName: "dfs",
        docContentType: (form.value[inputList][index].docContentType == "") ? 'pdf' : form.value[inputList][index].docContentType,
      })

      const dataSave = {
        ...form.value[inputList][index], createdBy: this.userDetails,
        buildingPlanReqDetailGenId: this.reqGenID,
        docId: index,
        docUuId: null,
        nocDocType: form.value[inputList][index].docContentType,
        docContentType: 'pdf'
      }

      this.saveDocument(dataSave)

      console.log(form.value[inputList])
    };
    /////////

  }
  /* fileDownload(fileList: string, i: number) {
     var a = document.createElement('a');
     a.href = `data:application/pdf;base64,${(this.form1.get([fileList]) as FormArray).at(
       i
     ).value.docByteStream}`
     a.download =
       `${(this.form1.get([fileList]) as FormArray).at(i).value.docName
       }.pdf` || 'unnamed.pdf';
     a.click();
   }
   addMoreDocument(formName: any, inputList: string) {
     this.errorMessage="";
     (formName.get([inputList]) as FormArray).push(
       this.fb.group({
         docContentType: this.fb.control('', this.valiReq()),
         docFileName: this.fb.control('', this.valiReq()),
         docByteStream: this.fb.control('', this.valiReq()),
         docName: this.fb.control('', this.valiReq()),
       })
     );
   }
 */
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

  removeDocumentCall(formName: any, inputList: string, uuid: string, filen: string, index: number) {
    const dataRemove = {
      ...formName.value[inputList][index], createdBy: this.userDetails,
      buildingPlanReqDetailGenId: this.reqGenID,
      docId: index,
      docUuId: uuid,
      docFileName: filen,
      nocDocType: formName.value[inputList][index].docContentType,
      docContentType: 'pdf'
    }
    this.rmvDocument(dataRemove)

  }

  /*  removeDocument(formName: any, inputList: string, index: number) {
      if(formName.value[inputList][index].docByteStream)
        this.removeDocumentCall(formName,inputList,index)
      console.log('this.FINAL_FORM ', formName.value);
      (formName.get([inputList]) as FormArray).removeAt(index);
      //this.disabledOption();
  
    }*/
  checkFileType(event: any) {
    var fileData = event.target.files[0];

    if (!fileData) return false;
    if (fileData.type !== 'application/pdf' && fileData.type !== 'application/PDF' && fileData.type !== 'application/Pdf') {
      alert("Incorrect file type.");
      return false;
    }
    if (fileData.size > 15728640) {
      alert("please check the size your file under of 15MB");
      return false;
    }
    return true;
  }

  /*uploadDocumentsAPI(){
    let request=this.firServicesNocFormPart5.value.degreeCertificate
    this.fileUploadAPI=false
    console.log(request)

  }
  removeDocumentsAPI() {

  }*/
  //////////SUbmit FORM
  submitNocFormPart1() {
    if (this.firServicesNocFormPart1.invalid) {
      return;
    }
    else {
      this.selectedIndex += 1;
      console.log("firServicesNocFormPart1", this.firServicesNocFormPart1.value)
      this.ALLDATA = { ...this.firServicesNocFormPart1.value }
      this.form2disable = false;
    }
  }

  submitNocFormPart2() {
    if (this.firServicesNocFormPart2.invalid) {
      return;
    }
    else {
      this.selectedIndex += 1;
      console.log("firServicesNocFormPart2", this.firServicesNocFormPart2.value)
      this.ALLDATA = { ...this.ALLDATA, ...this.firServicesNocFormPart2.value }
      this.form3disable = false;
    }
  }

  submitNocFormPart3() {
    if (this.firServicesNocFormPart3.invalid) {
      return;
    }
    else {
      this.selectedIndex += 1;
      console.log("firServicesNocFormPart3", this.firServicesNocFormPart3.value)
      this.ALLDATA = { ...this.ALLDATA, ...this.firServicesNocFormPart3.value }
      this.form4disable = false;

    }
  }

  submitNocFormPart4() {
    if (this.firServicesNocFormPart4.invalid) {
      return;
    }
    else {
      this.selectedIndex += 1;
      console.log("firServicesNocFormPart4", this.firServicesNocFormPart4.value)
      this.ALLDATA = { ...this.ALLDATA, ...this.firServicesNocFormPart4.value }
      this.form5disable = false;

    }
  }
  submitNocFormPart5() {
    if (this.firServicesNocFormPart5.invalid) {
      return;
    }
    else {
      this.selectedIndex += 1;
      console.log("firServicesNocFormPart5", this.firServicesNocFormPart5.value)
      this.ALLDATA = { ...this.ALLDATA, created_by: this.userDetails, remarks: this.firServicesNocFormPart5.value.remarks, ownerShipProofDocContentType: this.firServicesNocFormPart5.value.drawing[0].docContentType, declaration1: 'Y', declaration2: 'Y' }
      for (let key in this.ALLDATA) {
        if (typeof this.ALLDATA[key] === 'number') {
          this.ALLDATA[key] = this.ALLDATA[key].toString();
        }
      }
      this.ALLDATA = {
        ...this.ALLDATA,
        obpPlanReqDetailGenId: parseInt(this.reqGenID),
        numberOfFloors: parseInt(this.ALLDATA.numberOfFloors)
      }
      console.log(this.ALLDATA)
      this.submitCompleteNocForm()
    }
  }
  /////////////////////////
  submitCompleteNocForm() {
    console.log("queryParams", this.ALLDATA)
    this.service
      .postService(this.apiConstant.Noc.saveFormDfsNoc, this.ALLDATA)
      .subscribe((data: any) => {
        console.log(data, this.apiConstant.Noc.saveFormDfsNoc);
        const request = {
          "buildingPlanReqDetailGenId": this.reqGenID,
          "buildingPlanReqDetailId": this.requestId,
          dfs: 'Y'
        }
        this.service.postService(API_PATH.postNocStatus, request).subscribe((res: any) => {
          console.log("succepostNocStatuspostNocStatusss", res);
          this.spinerLoader = false;
          if (this.isReferBack != '' || this.isReferBack != null || this.isReferBack != undefined) {
            this.backButton()
          } else {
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

  saveDocument(DATA: any) {
    this.service
      .postService(this.apiConstant.dfs.saveDocument, DATA)//data must be in required format
      .subscribe(
        (data: any) => {
          console.log(data, this.apiConstant.dfs.saveDocument);
          this.uuid = data.data.docUuId
        }
      )
  }
  rmvDocument(DATA: any) {
    this.service
      .postService(this.apiConstant.dfs.removeDocument, DATA)//data must be in required format
      .subscribe(
        (data: any) => {
          console.log(data, this.apiConstant.dfs.removeDocument);
        }
      )
  }
}


