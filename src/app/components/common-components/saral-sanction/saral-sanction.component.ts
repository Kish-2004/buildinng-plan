import { ChangeDetectorRef, Component, LOCALE_ID } from '@angular/core';
import {
  FormArray,
  FormBuilder, FormGroup, MaxLengthValidator, Validators,
} from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common'
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { CustomValidator } from 'src/app/form/formValidators';
import { CancelChallanComponent } from '../cancel-challan/cancel-challan.component';

// import { Component } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { McdService } from 'src/app/services/mcd.service';
// import { API_PATH } from 'src/app/utility/reference/api-constant';

import { imgData } from '../../../CONSTANTS/paymentConstant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PaymentReceiptBankService } from 'src/app/services/paymentReceiptBank.service';

@Component({
  selector: 'app-saral-sanction',
  templateUrl: './saral-sanction.component.html',
  styleUrls: ['./saral-sanction.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class SaralSanctionComponent {
  selectConfirm: boolean = true;
  STATUS: any;
  STATUSName: any;
  LOADING = true;
  obj: any = {};
  NAME: any = [];
  VALUE: any = [];
  GEN_ID = "";
  APP_ID: any;
  REQ_ID: any;
  selectedIndex = 1;
  zoneName: any;
  JWTTokens: any;
  departmentalForm!: FormGroup;
  dummyForm!: FormGroup;
  FORM_TITLE: any;
  REQ_GEN_ID: any;
  FORM_TYPE = '';
  showPayButton = false;
  challanStatusRes = false;
  showSecondPayment = false;
  userToken: any;
  permitFeeDate: any;
  permitFeeData: any;
  isPloatArea: number = 0;
  isNotifiedRoad: any;
  isBuildingSubtype: string = ''
  customefeeType: any
  // payment receipt genrate function
  state: any;
  apiConstant = API_PATH;
  FEE_TYPE = ''
  name = 'Payment Receipt ';
  base64 = '';
  result: any;
  yStart: any;
  getStatusType: any
  getGenID: any;
  moduleType: string = ''
  //  completion
  isCompletion: boolean = false
  isRiskType: string = '';
  completionPlanFeeForm!: FormGroup;
  completionAdminITCharge: any;
  modID: any
  isCompletionPlanApproverd:boolean=false;
  // inspection
  isInspectionViewData: boolean = false;
  buildingTypeId:any;
  buildingSubType:any;
  ngOnInit(): void {
    this.FORM_TYPE = this.getFormName()
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    this.USER = user;
    this.APP_ID = user?.mcdApplicationUser?.biometricId;
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.modID = queryParams.params.modID
    const productId = queryParams.params.reqId;
    this.REQ_ID = productId;
    const reqGenID = queryParams.params.reqGenID;
    this.GEN_ID = reqGenID;
    this.REQ_GEN_ID = reqGenID;

    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }

    this.service.getDataService(this.apiConstant.showSaralForm1Gen, '?genId=' + this.GEN_ID).subscribe((res:any) => {
      this.buildingTypeId = res.data.planDetails.buildingType;
      this.buildingSubType = res.data.planDetails.buildingSubTypeId;
    })

    this.buildDepartmentalForm(this.isCompletion);
    this.getAdminITChargeFun(this.GEN_ID)
    this.buildCompletionPlanFeeForm()
    // this.addOtherField();
    this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      this.STATUS = res.statusId;
      this.STATUSName = res.statusDesc;
      this.isRiskType=res?.riskType
      this.customefeeType = this.STATUSName.includes('Revised') ? '8' : '1'
      console.log("status name", this.STATUSName);
      this.isCompletionPlanApproverd=res?.statusDesc.includes("Completion Certificate - Plan Approved")
    })
    this.addOtherField(1);
    this.getisInspectionViewData(this.GEN_ID)
    this.secondPayment();
    this.getChallanStatus();
    this.getPayment();
    this.getDepartmentData();
    if (this.isCompletion) {
      this.completoionGetDepartmentData()
      this.completionGetPayment(this.GEN_ID)
    }


    let tokens: any = localStorage.getItem('userData');
    let JWTToken = JSON.parse(tokens)
    this.userToken = JWTToken.jwtToken;
    this.JWTTokens = JSON.parse(tokens)

    console.log("tokens", this.JWTTokens.userId);


    // let checkUserRole: any = localStorage.getItem('userData');
    // let localStorageJson = JSON.parse(checkUserRole)
    // if (localStorageJson.role == '22-11') {
    //   // this.plotAreaValue = 500;
    // } else if (localStorageJson.role == '22-12') {
    //   // this.plotAreaValue = 200;
    // } 
    // else {
    //   // this.plotAreaValue = 100000000000;
    // }
    // var json = JSON.parse(string);
    // let JWTTokens = JSON.parse(localStorage.getItem('userData'));

    //  console.log("JWTToken",userToken);

    //  if(JWTTokens.jwtToken == "fake-jwt-token") {
    //   //  this.showUserRoute = false;
    //   alert()
    //  }
  }
  // ngAfterViewInit(){

  // }
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    public router: Router,
    private activatedRoute: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private location: Location,
    private dialogRef: MatDialog,
    private paymentReceiptGen: PaymentReceiptBankService
  ) {
    this.isCompletion = this.router.url.includes("completion")

  }
  getAdminITChargeFun(id: any) {
    // getAdminITCharge
    let req = `requestGenId=${id}`
    this.service.getServiceURL(this.apiConstant.completionCertificate.getAdminITCharge + req).subscribe((res: any) => {
      console.log("getAdminITChargeFun", res);
      this.completionAdminITCharge = res
    })
  }
  buildCompletionPlanFeeForm() {

    this.completionPlanFeeForm = this.fb.group({
      buildingPlanReqDetailGenId: this.GEN_ID,
      createdBy: [''],
      areaText: ['', [Validators.required]],
      areaCharge: ['', [Validators.required]],
      preOccupancyText: ['', [Validators.required]],
      preOccupancyCharge: ['', [Validators.required]],
      infringementOfSetBackText: ['', [Validators.required]],
      infringementOfSetBackCharge: ['', [Validators.required]],
      deviationOfAreasText: ['', [Validators.required]],
      deviationOfAreasCharge: ['', [Validators.required]],
      deviationOfHeightText: ['', [Validators.required]],
      deviationOfHeightCharge: ['', [Validators.required]],
      deviationOfWidthText: ['', [Validators.required]],
      deviationOfWidthCharge: ['', [Validators.required]],
      increaseInSizeText: ['', [Validators.required]],
      increaseInSizeCharge: ['', [Validators.required]],
      endWallsUptoText: ['', [Validators.required]],
      endWallsUptoCharge: ['', [Validators.required]],
      enclosingOfFrontBalconyText: ['', [Validators.required]],
      enclosingOfFrontBalconyCharge: ['', [Validators.required]],
      toiletOnTerceText: ['', [Validators.required]],
      toiletOnTerceCharge: ['', [Validators.required]],
      plinthStepsInSetBackText: ['', [Validators.required]],
      plinthStepsInSetBackCharge: ['', [Validators.required]],

      partitionWallsProvidedText: ['', [Validators.required]],
      partitionWallsProvidedCharge: [''],
      extraSlabInMumtyText: ['', [Validators.required]],
      extraSlabInMumtyCharge: ['', [Validators.required]],
      compoundingChargesText: ['', [Validators.required]],
      compoundingChargesCharge: ['', [Validators.required]],
      adminItCharge: [''],
      permitFee: [''],
      // adminItCharge:this.completionAdminITCharge,
      otherFields: this.fb.array([]),


      // asi: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      // duac: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      // dmrc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      // railway: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      // aai: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      // djb: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
    });
  }
  get otherFields(): FormArray {
    return this.completionPlanFeeForm.get('otherFields') as FormArray;
  }
  completionAddFloor: number = 0
  addOtherField(index: any) {
    this.completionAddFloor++
    const newRow = this.fb.group({
      otherText: [`otherText${this.completionAddFloor}`],
      otherArea: ['', Validators.maxLength(1000)],
      otherCharge: ['', Validators.maxLength(1000)]
    });

    this.otherFields.push(newRow);
  }

  removeOtherField(index: number) {
    this.completionAddFloor--
    this.otherFields.removeAt(index);
  }

  otherChargeCalculate: any
  calculateOtherFieldCharge(index: number, rate: number) {
    // const control = this.otherFields?.at(index);
    const control = this.otherFields.at(index);
    if (control && control.get('area')) {
      // const areaValue = control.get('area')?.value;
      const areaValue = control.get('area')?.value;
      const calculatedValue = areaValue !== null ? areaValue + rate : 0;
      control.get('charges')?.patchValue(calculatedValue);
      this.otherChargeCalculate = calculatedValue
      return calculatedValue;
    } else {
      return 0; // or handle the case where control is undefined
    }
  }
  calculateOtherCharge(index: number, data: any) {
    console.log(index);
    console.log(data);


  }
  inputValue = '1';

  getNumberInputMin(data: any, formName: any, formControlName: string, plotNumber: number) {
    if (data.target.value.length === 0 || data.target.value.startsWith('00')) {
      this.inputValue = '';
      data.target.value = '';
      return;
    }

    if (parseFloat(data.target.value) <= plotNumber) {
      this.inputValue = data.target.value;
      formName.get(formControlName)?.setValue(this.inputValue);
    } else {
      formName.get(formControlName)?.setValue(Number(this.inputValue));
    }
  }
  // calculateCharge(controlName: string, rate: number, alternativeRate: number = 0) {
  //   const controlValue = this.completionPlanFeeForm.get(controlName)?.value;
  //   return controlValue !== null ? controlValue * rate : controlValue * alternativeRate;
  // }
  calculateCharge(controlName: string, rate: number, alternativeRate: number = 0) {
    const controlValue = this.completionPlanFeeForm.get(controlName)?.value;
    const calculatedValue = controlValue !== null ? controlValue * rate : controlValue * alternativeRate;
    this.completionPlanFeeForm.get(controlName.replace('Text', 'Charge'))?.patchValue(calculatedValue);
    return calculatedValue;
  }
  buildDepartmentalForm(completionrequest: any) {
    console.log("buildDepartmentalForm", completionrequest);
    if (completionrequest) {
      this.departmentalForm = this.fb.group({
        duac: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        djb: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        "moduleType": "9",
        "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
        "buildingPlanReqDetailId": this.GEN_ID,
      });
    } else {
      if(this.FORM_TYPE==='REJECTION_REAPPLY'){
        this.departmentalForm = this.fb.group({
          asi: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          duac: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          dmrc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          railway: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          aai: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          hcc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          // djb: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          "treeCutting": "",
          "dpcc": "",
          "djb": "",
          "dfs": "",
          "cif": "",
          // "asi": "no",
          "moduleType": "10",
          "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
          "buildingPlanReqDetailId": this.GEN_ID,
        });
  
      }
      else{
        this.departmentalForm = this.fb.group({
          asi: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          duac: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          dmrc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          railway: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          aai: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          hcc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          // djb: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
          "treeCutting": "",
          "dpcc": "",
          "djb": "",
          "dfs": "",
          "cif": "",
          // "asi": "no",
          "moduleType": "4",
          "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
          "buildingPlanReqDetailId": this.GEN_ID,
        });
  
      }
     
    }
  }
  completionInspeectinoViewData: any;
  completionInspeectinoView(data: any) {
    console.log("completionInspeectinoView", data.inspectionDate != null || data.inspectionDate != '');
    if (data.inspectionDate != null || data.inspectionDate != '') {
      this.next()
    }

  }
  getZoneName(data: any) {
    // isPloatArea
    let buildingSubtypeArr = ["Residential Plotted Development", "Village Abadi", "Unauthorized Regularized Colony"]
    this.isPloatArea = data[1]
    this.zoneName = data[0]
    this.isNotifiedRoad = data[4]
    this.moduleType = data[6]
    // this.isRiskType = data[5]
    // console.log("isRiskType", this.isRiskType)
    if (buildingSubtypeArr.includes(data[2]) != true) {
      this.isBuildingSubtype = data[2]
    }
    if(this.modID=='9'){
      //this.completionCallDept();
    }else{
      this.callDept();

    }
  }


  submitDeptForm() {
    console.log("departmentalForm", this.departmentalForm);

    let checkUserRole: any = localStorage.getItem('userData');
    let localStorageJson = JSON.parse(checkUserRole)
    function getObjectKey(obj: { [x: string]: any; }, value: any) {
      return Object.keys(obj).filter(
        (key) => obj[key] === value
      );
    }
    const key = getObjectKey(this.departmentalForm.getRawValue(), 'Y');
    console.log("----isBuildingSubtype", this.isBuildingSubtype.length);
    if (localStorageJson.role.includes('22-11')) {
      this.submitToEnginear();
    } else if (localStorageJson.role.includes('22-12')) {
      this.submitToSupervisor()
    } else {
      // this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
      //   console.log("succepostNocStatuspostNocStatusss", res);
      //   this.incrementIndex()
      // })
      // alert("architech click")
      if (this.isBuildingSubtype.length == 0) {
        if (this.isPloatArea < 500) {
          if (key.length != 0) {
            // alert("done-1")
            this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
              console.log("succepostNocStatuspostNocStatusss", res);
              this.incrementIndex()
            })
          } else if (this.isNotifiedRoad == "YES") {
            // alert("done-2")
            this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
              console.log("succepostNocStatuspostNocStatusss", res);
              this.incrementIndex()
            })
          } else {
            alert("Kindly fill at least one NOC in case of Residential & having plot are less than 500 sqm")
            return
          }
        } else {
          // alert("done-3")
          this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
            console.log("succepostNocStatuspostNocStatusss", res);
            this.incrementIndex()
          })
        }
      } else {
        // alert("done-4")
        this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
          console.log("succepostNocStatuspostNocStatusss", res);
          this.incrementIndex()
        })
      }

    }
  }
  submitCompletionDeptForm() {
    console.log("departmentalForm", this.departmentalForm);
    console.log("departmentalForm", this.departmentalForm.getRawValue());
    if (this.departmentalForm.invalid) {
      return
    } else {
      this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
        console.log("succepostNocStatuspostNocStatusss", res);
        this.incrementIndex()
        if(this.modID=='9'){
          this.completionCallDept();
        }
        
      })
    }

    // let checkUserRole: any = localStorage.getItem('userData');
    // let localStorageJson = JSON.parse(checkUserRole)
    // function getObjectKey(obj: { [x: string]: any; }, value: any) {
    //   return Object.keys(obj).filter(
    //     (key) => obj[key] === value
    //   );
    // }
    // const key = getObjectKey(this.departmentalForm.getRawValue(), 'Y');
    // console.log("----isBuildingSubtype", this.isBuildingSubtype.length);
    // if (localStorageJson.role.includes('22-11')) {
    //   this.submitToEnginear();
    // } else if (localStorageJson.role.includes('22-12')) {
    //   this.submitToSupervisor()
    // } else {
    //   // this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
    //   //   console.log("succepostNocStatuspostNocStatusss", res);
    //   //   this.incrementIndex()
    //   // })
    //   // alert("architech click")
    //   if (this.isBuildingSubtype.length == 0) {
    //     if (this.isPloatArea < 500) {
    //       if (key.length != 0) {
    //         // alert("done-1")
    //         this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
    //           console.log("succepostNocStatuspostNocStatusss", res);
    //           this.incrementIndex()
    //         })
    //       } else if (this.isNotifiedRoad == "YES") {
    //         // alert("done-2")
    //         this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
    //           console.log("succepostNocStatuspostNocStatusss", res);
    //           this.incrementIndex()
    //         })
    //       } else {
    //         alert("Kindly fill at least one NOC in case of Residential & having plot are less than 500 sqm")
    //         return
    //       }
    //     } else {
    //       // alert("done-3")
    //       this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
    //         console.log("succepostNocStatuspostNocStatusss", res);
    //         this.incrementIndex()
    //       })
    //     }
    //   } else {
    //     // alert("done-4")
    //     this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
    //       console.log("succepostNocStatuspostNocStatusss", res);
    //       this.incrementIndex()
    //     })
    //   }
    // }
  }
  isInspectinFormSubmit: boolean = false
  submitInspectionForm() {
    this.isInspectinFormSubmit = true
    setTimeout(() => {
      this.next()
    }, 1000);
    // console.log("parent", this.isInspectinFormSubmit);
  }
  isSaveInspectionForm: boolean = false
  saveInspectionForm(data: any) {
    console.log("saveInspectionForm", data);
    this.isSaveInspectionForm = true

  }
  // Recursive function to extract numerical values
  extractNumbers(obj: any): number[] {
    const numbers: number[] = [];
    if (typeof obj === 'object' && obj !== null) {
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          numbers.push(...this.extractNumbers(obj[key]));
        }
      }
    } else if (typeof obj === 'number') {
      numbers.push(obj);
    }
    return numbers;
  }
  numericalValues:any
  completionTotalAmount:any;
  finalApiCompletionAmount:any;
  completionPlanFeeSubmit() {
    let tokens: any = localStorage.getItem('userData');
    let JWTToken = JSON.parse(tokens);
    let currentUser=JWTToken.userId;
    
    this.completionPlanFeeForm.patchValue({
      adminItCharge: this.completionAdminITCharge?.adminItCharges,
      createdBy: currentUser,
      permitFee:  this.completionAdminITCharge?.permitFee,
    });
    
    
    let jsonData: any = this.completionPlanFeeForm.value
    let chargeKeys = Object.keys(jsonData).filter(key => key.endsWith("Charge"));
    let totalCharge = chargeKeys.reduce((sum, key) => {
      let value = jsonData[key];
      if (typeof value === 'string') {
        sum += parseInt(value) || 0;
      } else if (typeof value === 'number') {
        sum += value;
      }
      return sum;
    }, 0);
    this.completionTotalAmount=totalCharge
    console.log('Total Charge:', totalCharge);
    if(this.completionPlanFeeForm.invalid){
      alert("please fill all input fields")
      return
    }else{
      this.service.postService(API_PATH.completionCertificate.saveCompletionPlanFeeCharges, this.completionPlanFeeForm.value).subscribe((res: any) => {
        if(res.data){
          console.log('getNocPlanSanctionStatus====================', res);
          this.finalApiCompletionAmount=res.data?.totalAmountPayable
          console.log("finalApiCompletionAmount", this.finalApiCompletionAmount);
          
          this.completionRedirect('payment', this.finalApiCompletionAmount)
        }
        // if (!res) return;
        // if ((res.aai == 'D' || res.asi == 'D') && control.value == "N") {
        //   control?.disable();
        // }
      })
    }
  }

  getisInspectionViewData(request: any) {
    this.service.getServiceURL(API_PATH.completionCertificate.inspectionView + '/' + request).subscribe((res: any) => {
      if (res.data.floors.length == 0) {
        this.isInspectionViewData = true
      } else {
        this.isInspectionViewData = false
      }
    })
  }
  getViewInspectionFormViewNext() {

  }
  submitToEnginear() {
    function getObjectKey(obj: { [x: string]: any; }, value: any) {
      return Object.keys(obj).filter(
        (key) => obj[key] === value
      );
    }
    const key = getObjectKey(this.departmentalForm.getRawValue(), 'Y');
    if (this.isBuildingSubtype.length == 0) {
      if (this.isPloatArea <= 500) {
        if (key.length != 0 || this.isNotifiedRoad == "YES") {
          // alert("done-1")
          this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
            console.log("succepostNocStatuspostNocStatusss", res);
            this.incrementIndex()
          })
        } else {
          alert("Kindly fill at least one NOC On Road Should Notified in case of Residential & having plot are less than 500 sqm")
          return
        }
      } else {
        // alert("done-2")
        // return
        this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
          console.log("succepostNocStatuspostNocStatusss", res);
          this.incrementIndex()
        })
      }
    } else {
      // alert("done-3")
      this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
        console.log("succepostNocStatuspostNocStatusss", res);
        this.incrementIndex()
      })
    }
  }

  submitToSupervisor() {
    function getObjectKey(obj: { [x: string]: any; }, value: any) {
      return Object.keys(obj).filter(
        (key) => obj[key] === value
      );
    }
    const key = getObjectKey(this.departmentalForm.getRawValue(), 'Y');
    if (this.isBuildingSubtype.length == 0) {
      if (this.isPloatArea <= 200) {
        if (key.length != 0 || this.isNotifiedRoad == "YES") {
          // alert("done-1")
          this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
            console.log("succepostNocStatuspostNocStatusss", res);
            this.incrementIndex()
          })
        } else {
          alert("Kindly fill at least one NOC On Road Should Notified in case of Residential & having plot are less than 200 sqm")
          return
        }
      } else {
        // alert("done-2")
        // return
        this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
          console.log("succepostNocStatuspostNocStatusss", res);
          this.incrementIndex()
        })
      }
    } else {
      // alert("done-3")
      this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
        console.log("succepostNocStatuspostNocStatusss", res);
        this.incrementIndex()
      })
    }
  }

  getDepartmentData() {
    if (this.FORM_TYPE == 'SANCTION' || this.FORM_TYPE == 'REJECTION_REAPPLY'){
      this.service.getDService(API_PATH.getNocStatus, this.REQ_GEN_ID).subscribe((res: any) => {
        console.log('res, getDepartmentData====================', res);
        if (!res) return
        // const deptArr = this.isCompletion ? ['djb', 'duac'] : ['aai', 'asi', 'cif', 'dfs', 'djb', 'dmrc', 'dpcc', 'duac', 'hcc', 'railway']
        const deptArr = ['aai', 'asi', 'cif', 'dfs', 'djb', 'dmrc', 'dpcc', 'duac', 'hcc', 'railway']
        console.log(deptArr);
        for (const deptForm of deptArr) {
          console.log(res[deptForm]);
          if (res[deptForm] == 'Y') {
            const control = this.departmentalForm.get([deptForm]);
            control?.patchValue('Y');
            control?.disable();
          } else if (res[deptForm] == 'N') {
            const control = this.departmentalForm.get([deptForm]);
            control?.patchValue('N');
            this.disabledForSanction(control);
          }
        }
        if (this.departmentalForm.valid) {
          this.next();
        }
      }, error => {
        console.log("errorerrorerrorerror", error);
  
      })
    } else{
      return
      
    }
  }
  isCompletionAllNocNO: boolean = false;
  completoionGetDepartmentData() {
    this.service.getDService(API_PATH.getNocStatus, this.REQ_GEN_ID).subscribe((res: any) => {
      console.log('res, getDepartmentData====================', res);
      if (!res) return
      // const deptArr = this.isCompletion? ['djb', 'dmrc']: ['aai', 'asi', 'cif', 'dfs', 'djb', 'dmrc', 'dpcc', 'duac', 'hcc', 'railway']
      const deptArr = ['duac', 'djb']
      const isDuacOrDjbN = res.duac === "N";
      this.isCompletionAllNocNO = isDuacOrDjbN
      console.log("isDuacOrDjbN", this.isCompletionAllNocNO);
      for (const deptForm of deptArr) {
        console.log(res[deptForm]);
        if (res[deptForm] == 'Y') {
          const control = this.departmentalForm.get([deptForm]);
          control?.patchValue('Y');
          control?.disable();
        } else if (res[deptForm] == 'N') {
          const control = this.departmentalForm.get([deptForm]);
          control?.patchValue('N');
          this.disabledForSanction(control);
        }

      }
      if (this.departmentalForm.valid) {
        // this.next();
        this.incrementIndex()
      }
    }, error => {
      console.log("errorerrorerrorerror", error);

    })
  }

  // Function to disable NOC Radio button when Plan is already sanction
  disabledForSanction(control: any) {
    this.service.getDService(API_PATH.Noc.getNocPlanSanctionStatus, this.REQ_GEN_ID).subscribe((res: any) => {
      console.log('getNocPlanSanctionStatus====================', res);
      if (!res) return;
      if ((res.aai == 'D' || res.asi == 'D') && control.value == "N") {
        control?.disable();
      }
    })
  }

  submitSanctionForm() {
    console.log(this.departmentalForm.value);
    this.incrementIndex()
  }
  incrementIndex() {
    this.selectedIndex += 1
  }


  formPage(page: string) {
    this.router.navigate(['../NOC/' + page], {
      relativeTo: this.activatedRoute, queryParams:
      {
        reqGenID: this.REQ_GEN_ID,
        reqId: this.REQ_ID
      }
    },)
  }
  next() {
    console.log("incrementIndexincrementIndexincrementIndexincrementIndex", this.selectedIndex)
    this.selectedIndex += 1;
    this.selectConfirm = false
    this.cdr.detectChanges();
    this.getPayment()
  }
  decrementIndex() {
    this.selectedIndex -= 1;
  }

  getFormName() {
    if (this.router.url.includes("saralBuildingPlan") || this.router.url.includes("Saral-Revise")) {
      this.FORM_TITLE = 'Saral Scheme Building Plan'
      return 'SARAL';
    } else if (this.router.url.includes("completion")) {
      this.FORM_TITLE = 'Completion Certificate'
      return 'UPTO500';
    } else if (this.router.url.includes("upto500BuildingPlan")) {
      this.FORM_TITLE = 'Upto 500 Scheme Building Plan'
      return 'UPTO500';
    } else if (this.router.url.includes("sanctionBuildingPlan")) {
      this.FORM_TITLE = 'Sanction Scheme of Building Plan'
      return 'SANCTION';
    } else if (this.router.url.includes("rejection-reapply")) {
      this.FORM_TITLE = 'Rejection Reapply Scheme of Building Plan'
      return 'REJECTION_REAPPLY';
    }
    return ''
  }

  redirect(page: string) {
    this.router.navigate(['main/' + page], {
      state: {
        total: this.FORM_TYPE === 'SANCTION' || this.FORM_TYPE === 'REJECTION_REAPPLY' ? (this.showSecondPayment ? this.obj.totalPayableAmount : this.obj.permitFee) : this.obj.totalPayableAmount, buildingPlanReqDetailGenId: this.GEN_ID, applUserId: this.APP_ID, requestId: this.REQ_ID, modID: this.modID,
        zone: this.zoneName,
        jwtToken: this.userToken,
      }
    });
    this.location.replaceState('main/' + page)
  }
  completionRedirect(page: string, amount:any) {
    this.router.navigate(['main/' + page], {
       
      state: {
        total: amount,buildingPlanReqDetailGenId: this.GEN_ID, applUserId: this.APP_ID, requestId: this.REQ_ID, modID: this.modID,
        zone: this.zoneName,
        jwtToken: this.userToken,
      }
    });
    this.location.replaceState('main/' + page)
  }

  openDialog() {
    this.dialogRef.open(CancelChallanComponent, {
      data: {
        buildingPlanReqDetailGenId: String(this.REQ_GEN_ID),
        createdBy: this.APP_ID
      }
    });

  }

  secondPayment() {
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.paymentHistory, request).subscribe((res: any) => {
      console.log("paymentHistory==============>", res);
      // if (!res) return
      this.permitFeeDate = res?.permitFeeDate
      this.permitFeeData = res;
      if (res?.permitFeeDate) {
        this.showSecondPayment = true;
        console.log("paymentHistory", this.showPayButton);
      }
      console.log("permitFeeDate", this.permitFeeDate);
    })
  }

  getPayment() {
    this.service.getPaymentCharges(this.REQ_GEN_ID).subscribe((res: any) => {
      if (res.flag === 200) {
        this.LOADING = false;
        this.obj = { ...this.obj, ...res.data[0] }
        // if(this.obj.permitFee.permitFeeDate==null){
        //   this.showPayButton=true
        // }else{
        //   this.showPayButton=false
        // }
        // this.obj.permitFee.permitFeeDate==null?this.showPayButton=true:this.showPayButton=false;

        // this.showPayButton=true;
        console.log("payment------------------>", this.obj);
      }

    })
  }
  completionGetPayment(reqGenID:any) {
    let genGenID='/'+reqGenID;
    console.log("genGenID", genGenID);
    console.log(this.apiConstant.completionCertificate.paymentHistoryCompletion+'/'+`${reqGenID}`);
    
    this.service.getServiceURL(this.apiConstant.completionCertificate.paymentHistoryCompletion+'/'+reqGenID).subscribe((res: any) => {
      console.log("getPaymentCharges", res);
      this.LOADING = false;
      if (res && res.data) {
        this.obj = { ...this.obj, ...res?.data[0] };
        console.log('payment--this.GEN_ID->', this.obj);
        // console.log('createdBy------------------>', this.obj.createdBy);
        // this.getNocHistoty(this.obj.createdBy);
      }

    });
  }
  USER: any;


  callDept() {
    if (this.FORM_TYPE == 'SANCTION' || this.FORM_TYPE == 'REJECTION_REAPPLY'){

      const request = {
        "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
        "loginId": this.USER?.mcdApplicationUser?.biometricId,
        "moduleTypeId": this.moduleType
      }
      this.service.postService(API_PATH.DeptActivity, request).subscribe((res: any) => {
        if (res?.submit) {
          if (this.STATUSName.includes("Revised")) {
            this.router.navigate(['../../revise-dashboard/referSubmit'], {
              relativeTo: this.activatedRoute,
              replaceUrl: true,
              queryParams: {
                reqId: this.REQ_ID,
                reqGenID: this.REQ_GEN_ID,
                modID: '8'
              }
            })
          } else {
  
            this.router.navigate(['../referSubmit'], {
              relativeTo: this.activatedRoute,
              replaceUrl: true,
              queryParams: {
                reqId: this.REQ_ID,
                reqGenID: this.REQ_GEN_ID
              }
            })
          }
        }
      })
    } else
    {
      return
    }
  }
  completionCallDept() {
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.moduleType
    }
    this.service.postService(API_PATH.workFlowCaf2, request).subscribe((res: any) => {
      if (res?.submit) {
        if (this.STATUSName.includes("Revised")) {
          this.router.navigate(['../../revise-dashboard/referSubmit'], {
            relativeTo: this.activatedRoute,
            replaceUrl: true,
            queryParams: {
              reqId: this.REQ_ID,
              reqGenID: this.REQ_GEN_ID,
              modID: '8'
            }
          })
        } else {

          this.router.navigate(['../referSubmit'], {
            relativeTo: this.activatedRoute,
            replaceUrl: true,
            queryParams: {
              reqId: this.REQ_ID,
              reqGenID: this.REQ_GEN_ID
            }
          })
        }
      }
    })
  }

  getChallanStatus() {
    const request = {
      "buildingPlanReqDetailGenId": String(this.REQ_GEN_ID),
      "createdBy": this.APP_ID
    }

    this.service.postService(API_PATH.challanStatus, request).subscribe((res: any) => {
      console.log("challanStatuschallanStatuschallanStatus", res);
      // let paymentStatus=res.paymentMode="NR"
      // res.remark="P"
      // console.log("statusOfChallan", res.statusOfChallan);
      if (res == null) {
        this.showPayButton = true
      } else if (res.statusOfChallan === 'P' || res.statusOfChallan == 'p') {
        this.showPayButton = false
      } else {
        this.showPayButton = true
      }
      console.log("challanStatusRes", res?.statusOfChallan)
    }, (error) => {
      this.showPayButton = true;
    })
  }

  // payment receipt download
  paymentReceiptDownloads: boolean = true
  downloadBiteStreem: any
  getPaymentReceiptDownload(event: any, feeTypes: any) {
    let request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "feeType": `${feeTypes}`
    }

    // console.log("fee type", feeTypes)
    // console.log("event", event.isTrusted)
    // console.log("event", event)
    this.service.postService(API_PATH.paymentReceiptDownload, request).subscribe((res: any) => {
      // console.log("res", res)
      this.result = res
      this.downloadBiteStreem = res;
      this.getGenID = this.result?.buildingPlanReqDetailGenId;
      this.FEE_TYPE = this.result?.feeType;
      console.log("this.result", this.result)
      if (res.receiptUUID != null && res.receiptUUID != '') {
        setTimeout(() => {
          this.fileDownload(this.downloadBiteStreem)
          // this.downloadAsPDF()
        }, 1000);
      } else {
        setTimeout(() => {
          // this.fileDownload(this.downloadBiteStreem)
          this.downloadAsPDF(this.result)
        }, 1000);
      }
    });
  }
  fileDownload(res: any) {
    let respose = res.receiptByteCode
    let contentType: string = 'PDF';
    console.log("byteStreem", res)
    var a = document.createElement("a");
    a.href = `data:application/${contentType};base64,` + respose
    a.download = `${name}.${contentType}`
    a.click();
  }




  // payment receipt genrate function
  updateY(y: any) {
    this.yStart += y;
  }

  public downloadAsPDF(result:any) {
    this.paymentReceiptGen.downloadAsPDF(result)
    // var doc = new jsPDF('p', 'pt', 'a4');
    // var pageWidth =
    //   doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    // doc.addImage(imgData, 'PNG', 175, 10, 250, 140, undefined, 'FAST');
    // doc.setFont('helvetica');
    // // doc.setFontSize(9);
    // doc.text('Payment Reciept', pageWidth / 2, 170, {
    //   align: 'center',
    // });

    // const {
    //   emailId,
    //   ownerAddress,
    //   ownerName,
    //   transactionDate,
    //   transactionNo,
    //   mobileNo,
    //   receiptNo,
    //   amountReceived,
    //   obpPrintReceiptGenId,
    //   receiptDate,
    // } = this.result;

    // autoTable(doc, {
    //   startY: 190,
    //   html: '#info-table',
    //   didDrawCell: function (data) {
    //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //       autoTable(doc, {
    //         body: [['RECEIPT NO.: ', obpPrintReceiptGenId]],
    //         startY: data.cell.y + 30,
    //         margin: { left: data.cell.x + data.cell.padding('left') },
    //         tableWidth: 'wrap',
    //         theme: 'grid',
    //         styles: {
    //           fontSize: 9,
    //           cellWidth: 'wrap',
    //         },
    //       });
    //     } else if (data.column.dataKey === 1 && data.cell.section === 'body') {
    //       console.log(data.cell.x + data.cell.padding('left'));
    //       autoTable(doc, {
    //         body: [['RECEIPT DATED & TIME:', receiptDate]],
    //         startY: data.cell.y + 30,
    //         styles: {
    //           fontSize: 9,
    //           cellWidth: 'wrap',
    //         },
    //         margin: { left: 300 },
    //         tableWidth: 'wrap',
    //         theme: 'grid',
    //       });
    //     }
    //   },
    //   columnStyles: { 5: { cellWidth: 5 } },
    //   bodyStyles: { minCellHeight: 10 },
    //   didDrawPage: (d) => {
    //     this.yStart = d?.cursor?.y
    //     console.log("this.yStart", this.yStart)
    //   },
    // });
    // const title = this.getPaymentName(this.result.feeType)
    // const updateY = this.updateY.bind(this);

    // autoTable(doc, {
    //   startY: this.yStart + 50,
    //   html: '#product-table',
    //   head: [['Product', 'Specification']],
    //   foot: [[' ', 'Price total', '130000', '  ']],

    //   didDrawCell: function (data) {
    //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //       autoTable(doc, {
    //         headStyles: {
    //           cellWidth: 'wrap',
    //         },
    //         body: [
    //           [
    //             'Name of Applicant (s):',
    //             `${ownerName}`,
    //             'Payment',
    //             title,
    //           ],
    //           ['Property Address', ownerAddress, 'Payment Mode', 'Online'],
    //           ['Mobile Number', mobileNo, 'Transaction No.', transactionNo],
    //           ['E-mail ID', emailId, 'Transaction Date', transactionDate],
    //         ],
    //         startY: data.cell.y + 30,
    //         styles: {
    //           overflow: 'linebreak',
    //           fontSize: 9,
    //         },
    //         margin: { left: data.cell.x + data.cell.padding('left') },
    //         theme: 'grid',
    //         bodyStyles: { minCellHeight: 10 },
    //         columnStyles: {
    //           0: {
    //             cellWidth: 75,
    //           },
    //           1: {
    //             cellWidth: 200,
    //           },
    //           2: {
    //             cellWidth: 75,
    //           },
    //           3: {
    //             cellWidth: 150,
    //           },
    //         },
    //         didDrawPage: (d) => {
    //           // this.yStart += d?.cursor?.y
    //           // console.log("this.yStart 2 ", this.yStart)
    //           updateY(d?.cursor?.y)
    //         },
    //       });
    //     }
    //   },
    //   bodyStyles: { minCellHeight: 10 },
    //   // didDrawPage: (d) => {
    //   //   this.yStart += d?.cursor?.y;
    //   //   console.log("d?.cursor?.y 2", d?.cursor?.y)
    //   // },

    // });
    // const obj = this.result;
    // console.log("obj", obj)
    // const fun = this.generateBody;
    // const styes = this.generateColumnStyles
    // console.log("last div", this.yStart);

    // autoTable(doc, {
    //   startY: this.yStart - 200,
    //   // startY: 261.5,
    //   html: '#number-table',
    //   head: [['Product', 'Specification']],

    //   didDrawCell: function (data: any) {
    //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //       autoTable(doc, {
    //         body: fun(obj),

    //         didParseCell: function (data) {
    //           var rows = data.table.body;

    //           if (data.row.index === rows.length - 1) {
    //             // data.cell.styles.fillColor = [239, 154, 154];
    //             data.cell.styles.fontStyle = 'bold';
    //           }
    //         },
    //         startY: data.cell.y + 30,
    //         styles: {
    //           fontSize: 9,
    //           cellWidth: 'wrap',
    //         },
    //         margin: { left: data.cell.x + data.cell.padding('left') },
    //         theme: 'grid',
    //         bodyStyles: { minCellHeight: 10 },
    //         rowPageBreak: 'avoid',
    //         columnStyles: styes(obj.feeType),

    //       });
    //     }
    //   },

    //   columnStyles: { 5: { cellWidth: 40 } },
    //   bodyStyles: { minCellHeight: 30 },
    //   didDrawPage: (d) => {
    //     this.yStart += d?.cursor?.y
    //     console.log("d?.cursor?.y Type of charges", d?.cursor?.y)
    //   },

    // });
    // this.base64 = doc.output('datauristring');
    // // doc.save('payment_receipt');
    // doc.save(`payment_receipt-${this.result.buildingPlanReqDetailId}-${this.getStatusType}`);
    // this.savePaymentRecipt(this.base64, this.result.feeType);
    // console.log("payment testing", this.result)
  }

  // savePaymentRecipt(base64File: any, feeTypes: any) {
  //   let file = base64File.split(',')
  //   let JsonData = {
  //     "buildingPlanReqDetailGenId": this.result.buildingPlanReqDetailGenId,
  //     "feeType": `${feeTypes}`,
  //     "dmsReceiptDetails": {
  //       "docContentType": "pdf",
  //       "docFileName": `payment_receipt-${this.result.buildingPlanReqDetailId}-${this.getStatusType}`,
  //       "docByteStream": `${file[1]}`
  //     }
  //   }
  //   console.log("JsonData", JsonData)
  //   this.service
  //     .postService(this.apiConstant.saveReceiptDetails, JsonData)
  //     .subscribe(
  //       (res: any) => {
  //         console.log("payment res", res)
  //       },
  //       (error) => {
  //         console.log("reciept not save")
  //       }
  //     );
  // }



  getJSON() {
    return this.result?.buildingPlanReqDetailId;
  }

  fileDownloads() {
    var a = document.createElement('a');
    a.href = this.base64;
    a.download = 'base64ToPdf.pdf';
    a.click();
  }
  // generateColumnStyles(feeType: string) {
  //   if (feeType == 'P') {
  //     return {
  //       0: {
  //         cellWidth: 25,
  //       },
  //       1: {
  //         cellWidth: 150,
  //       },
  //       2: {
  //         cellWidth: 100,
  //       },
  //       3: {
  //         cellWidth: 100,
  //       },
  //       4: {
  //         cellWidth: 100,
  //       },
  //       5: {
  //         cellWidth: 0
  //       },
  //       6: {
  //         cellWidth: 0
  //       }
  //     }
  //   }
  //   if (feeType == 'Z' || feeType == '2') {
  //     return {
  //       0: {
  //         cellWidth: 25,
  //       },
  //       1: {
  //         cellWidth: 100,
  //       },
  //       2: {
  //         cellWidth: 50,
  //       },
  //       3: {
  //         cellWidth: 100,
  //       },
  //       4: {
  //         cellWidth: 50,
  //       },
  //       5: {
  //         cellWidth: 100,
  //       },
  //       6: {
  //         cellWidth: 50,
  //       },
  //     }
  //   }
  //   return {
  //     0: {
  //       cellWidth: 25,
  //     },
  //     1: {
  //       cellWidth: 300,
  //     },
  //     2: {
  //       cellWidth: 150,
  //     },
  //     3: {
  //       cellWidth: 0,
  //     },
  //     4: {
  //       cellWidth: 0,
  //     },
  //     5: {
  //       cellWidth: 0,
  //     },
  //     6: {
  //       cellWidth: 0,
  //     },
  //   }

  // }

  // generateBody(obj: any) {
  //   const {

  //     otherCharge,
  //     otherCharges1,
  //     otherCharges2,
  //     otherCharges3,
  //     otherCharges1Remarks,
  //     otherCharges2Remarks,
  //     remarks,
  //     otherChargesNocAgency1,
  //     otherChargesNocAgency2,
  //     otherChargesNocAgency1Remarks,
  //     otherChargesNocAgency2Remarks,
  //     saralPlanFee,
  //     wasteCharge,
  //     developmentCharge,
  //     interestCharges,
  //     compensatoryAndRegulatoryCharge,
  //     adminItCharges,
  //     plinthFee,
  //     cessCharge,
  //     totalAmountPayable,
  //     stackingCharge,
  //     bettermentCharge,
  //     levy,
  //     additionalLevy,
  //     conversionCharge,
  //     parkingCharge,
  //     djbSewerInfrastructureCharges,
  //     djbWaterInfrastructureCharges,
  //     permitFee,
  //     infrastructureUpgradationCharges,
  //     externalDevelopmentCharges,

  //   } = obj;

  //   if (obj.feeType == 'Z') {
  //     return [
  //       ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
  //       ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'DJB Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
  //       ['2', 'Building Permit Fee', permitFee, '', '', 'DJB & Water Infrastructure Charges', djbWaterInfrastructureCharges,],
  //       ['3', 'Levy Charges', levy, '', '', '', ''],
  //       ['4', 'Betterment Charges', bettermentCharge, '', '', '', ''],
  //       ['5', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
  //       ['6', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
  //       ['7', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
  //       ['8', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
  //       ['9', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
  //       ['10', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
  //       ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
  //       ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
  //       ['13', 'Conversion Charges', conversionCharge, '', '', '', ''],
  //       ['14', 'Parking Charges', parkingCharge, '', '', '', ''],
  //       ['15', 'Plinth Fee', plinthFee, '', '', '', ''],
  //       ['16', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['17', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['18', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['19', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['20', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['21', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['22', 'Other Charges: NOC Agency - 1 ', otherChargesNocAgency1, '', '', '', ''],
  //       ['23', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
  //       ['24', 'Other Charges: NOC Agency - 2 ', otherChargesNocAgency2, '', '', '', ''],
  //       ['25', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable, '']
  //     ];
  //   }
  //   else if (obj.feeType == '2') {
  //     return [
  //       ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
  //       ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'DJB Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
  //       ['2', '', , '', '', 'DJB & Water Infrastructure Charges', djbWaterInfrastructureCharges,],
  //       ['3', 'Levy Charges', levy, '', '', '', ''],
  //       ['4', 'Betterment Charges', bettermentCharge, '', '', '', ''],
  //       ['5', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
  //       ['6', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
  //       ['7', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
  //       ['8', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
  //       ['9', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
  //       ['10', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
  //       ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
  //       ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
  //       ['13', 'Conversion Charges', conversionCharge, '', '', '', ''],
  //       ['14', 'Parking Charges', parkingCharge, '', '', '', ''],
  //       ['15', 'Plinth Fee', plinthFee, '', '', '', ''],
  //       ['16', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['17', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['18', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['19', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['20', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['21', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['22', 'Other Charges: NOC Agency - 1 ', otherChargesNocAgency1, '', '', '', ''],
  //       ['23', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
  //       ['24', 'Other Charges: NOC Agency - 2 ', otherChargesNocAgency2, '', '', '', ''],
  //       ['25', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable, '']
  //     ];
  //   }
  //   else if (obj.feeType == 'P') {
  //     return [
  //       ['S. No.', 'Type of charges', 'Amount', 'Type of charges', 'Amount',],
  //       ['1', 'Saral Plan Fee', saralPlanFee, '', ''],
  //       ['2', 'C & D Charges', wasteCharge, '', ''],
  //       ['3', 'Labour Cess Charges', cessCharge, '', ''],
  //       ['4', 'Admin/IT Charges ', adminItCharges, '', ''],
  //       ['5', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', ''],
  //       ['6', 'Development Charges (U/R Colony)', developmentCharge, '', ''],
  //       ['7', 'Interest Charges (U/R Colony)', interestCharges, '', ''],
  //       ['8', 'Plinth Fee', plinthFee, '', ''],
  //       ['9', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['10', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['11', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['12', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['13', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['14', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['', 'TOTAL CHARGES', '', 'TOTAL CHARGES', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable],
  //     ]
  //   }
  //   else {
  //     return [
  //       ['S. No.', 'Type of charges', 'Amount',],
  //       ['1', 'Building Permit Fee', permitFee,],
  //       ['', 'GRAND TOTAL', permitFee]
  //     ]
  //   }
  // }

  // getPaymentName(feeType: string) {
  //   if (feeType === 'P') {
  //     this.getStatusType = 'Saral Plan Fee'
  //     return 'Saral Plan Fee'
  //   }
  //   if (feeType === 'Z') {
  //     this.getStatusType = 'Upto 500 Plan Fee'
  //     return 'Upto 500 Plan Fee'
  //   }
  //   if (feeType == '1') {
  //     this.getStatusType = 'Sanction Permit Fee'
  //     return 'Sanction Permit Fee'
  //   }
  //   if (feeType == '2') {
  //     this.getStatusType = 'Sanction Plan Fee'
  //     return 'Sanction Plan Fee'
  //   }
  //   return ''
  // }
}
