import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  LOCALE_ID,
  OnInit,
  Output,
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  MaxLengthValidator,
  Validators,
} from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { CustomValidator } from 'src/app/form/formValidators';
// import { CancelChallanComponent } from '../cancel-challan/cancel-challan.component';

@Component({
  selector: 'app-completionPlanFee',
  templateUrl: './completionPlanFee.component.html',
  styleUrls: [
    './completionPlanFee.component.scss',
    '../../../../shared-styles/saral-form-one.scss',
  ],
})
export class CompletionPlanFeeComponent implements OnInit {
  @Output() planFeePayment = new EventEmitter<any>();
  completionAdminITCharge: any;
  isRiskType: string = '';
  isCompletionAllNocNO: boolean = false;
  completionPlanFeeForm!: FormGroup;
  isCompletion: boolean;
  userToken: any;
  JWTTokens: any;
  FORM_TYPE: any;
  FORM_TITLE!: string;
  USER: any;
  APP_ID: any;
  modID: any;
  REQ_ID: any;
  GEN_ID: any;
  REQ_GEN_ID: any;
  obj: any = {};
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    public router: Router,
    private activatedRoute: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private location: Location,
    private dialogRef: MatDialog
  ) {
    this.isCompletion = this.router.url.includes('completion');
  }

  ngOnInit(): void {
    this.FORM_TYPE = this.getFormName();
    const user = JSON.parse(localStorage.getItem('userData') || '{}');
    this.USER = user;
    this.APP_ID = user?.mcdApplicationUser?.biometricId;
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.modID = queryParams.params.modID;
    const productId = queryParams.params.reqId;
    this.REQ_ID = productId;
    const reqGenID = queryParams.params.reqGenID;
    this.GEN_ID = reqGenID;
    this.REQ_GEN_ID = reqGenID;

    const request = {
      buildingPlanReqDetailGenId: this.REQ_GEN_ID,
    };

    // this.buildDepartmentalForm(this.isCompletion);

    // this.addOtherField();
    this.service
      .postService(API_PATH.getStatus, request)
      .subscribe((res: any) => {
        // this.STATUS = res.statusId;
        // this.STATUSName = res.statusDesc;
        this.isRiskType = res?.riskType;
        // this.customefeeType = this.STATUSName.includes('Revised') ? '8' : '1'
        // console.log("status name", this.STATUSName);
      });
    this.getAdminITChargeFun(this.GEN_ID);
    this.buildCompletionPlanFeeForm();
    this.addOtherField(1);
    // this.getisInspectionViewData(this.GEN_ID);
    // this.secondPayment();
    // this.getChallanStatus();
    this.getPayment(this.GEN_ID);
    // this.getDepartmentData();

    let tokens: any = localStorage.getItem('userData');
    let JWTToken = JSON.parse(tokens);
    this.userToken = JWTToken.jwtToken;
    this.JWTTokens = JWTToken;
  }
  numericalValues: any;
  completionTotalAmount: any;
  finalApiCompletionAmount: any;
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
      otherFields: this.fb.array([]),
    });
  }
  get otherFields(): FormArray {
    return this.completionPlanFeeForm.get('otherFields') as FormArray;
  }
  completionAddFloor: number = 0;
  addOtherField(index: any) {
    this.completionAddFloor++;
    const newRow = this.fb.group({
      otherText: [`otherText${this.completionAddFloor}`],
      otherArea: ['', Validators.maxLength(1000)],
      otherCharge: ['', Validators.maxLength(1000)],
    });

    this.otherFields.push(newRow);
  }

  removeOtherField(index: number) {
    this.completionAddFloor--;
    this.otherFields.removeAt(index);
  }

  otherChargeCalculate: any;
  calculateCharge(
    controlName: string,
    rate: number,
    alternativeRate: number = 0
  ) {
    const controlValue = this.completionPlanFeeForm.get(controlName)?.value;
    const calculatedValue =
      controlValue !== null
        ? controlValue * rate
        : controlValue * alternativeRate;
    this.completionPlanFeeForm
      .get(controlName.replace('Text', 'Charge'))
      ?.patchValue(calculatedValue);
    return calculatedValue;
  }
  calculateOtherFieldCharge(index: number, rate: number) {
    // const control = this.otherFields?.at(index);
    const control = this.otherFields.at(index);
    if (control && control.get('area')) {
      // const areaValue = control.get('area')?.value;
      const areaValue = control.get('area')?.value;
      const calculatedValue = areaValue !== null ? areaValue + rate : 0;
      control.get('charges')?.patchValue(calculatedValue);
      this.otherChargeCalculate = calculatedValue;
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
  getNumberInputMin(
    data: any,
    formName: any,
    formControlName: string,
    plotNumber: number
  ) {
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
  getAdminITChargeFun(id: any) {
    let req = `requestGenId=${id}`;
    this.service
      .getServiceURL(API_PATH.completionCertificate.getAdminITCharge + req)
      .subscribe((res: any) => {
        console.log('getAdminITChargeFun', res);
        this.completionAdminITCharge = res;
      });
  }
  getPayment(reqGenID: any) {
    let genGenID = '/' + reqGenID;
    let tokens: any = localStorage.getItem('userData');
    let JWTToken = JSON.parse(tokens);
    let currentUser = JWTToken.userId;

    this.service
      .getServiceURL(
        API_PATH.completionCertificate.paymentHistoryCompletion + '/' + reqGenID
      )
      .subscribe((res: any) => {
        console.log('getPaymentCharges', res);
        // this.LOADING = false;
        if (res && res.data) {
          this.obj = { ...this.obj, ...res?.data[0] };
          console.log('completion plan fee update', this.obj);
          setTimeout(() => {
            
            this.completionPlanFeeForm.patchValue({
              adminItCharge: this.completionAdminITCharge?.adminItCharges,
              createdBy: currentUser,
              permitFee: this.completionAdminITCharge?.permitFee,
              areaCharge: this.obj?.sanctionWithinPermissibleLimit,
              preOccupancyCharge: this.obj?.sanctionWithinPermissibleLimit,
              infringementOfSetBackCharge: this.obj?.sanctionWithinPermissibleLimit,
              deviationOfAreasCharge: this.obj?.sanctionWithinPermissibleLimit,
              deviationOfHeightCharge: this.obj?.sanctionWithinPermissibleLimit,
              deviationOfWidthCharge: this.obj?.sanctionWithinPermissibleLimit,
              increaseInSizeCharge: this.obj?.sanctionWithinPermissibleLimit,
              endWallsUptoCharge: this.obj?.sanctionWithinPermissibleLimit,
              enclosingOfFrontBalconyCharge: this.obj?.sanctionWithinPermissibleLimit,
              toiletOnTerceCharge: this.obj?.sanctionWithinPermissibleLimit,
              plinthStepsInSetBackCharge: this.obj?.sanctionWithinPermissibleLimit,
              partitionWallsProvidedCharge: this.obj?.sanctionWithinPermissibleLimit,
              extraSlabInMumtyCharge: this.obj?.sanctionWithinPermissibleLimit,
              compoundingChargesCharge: this.obj?.sanctionWithinPermissibleLimit,
            });
          }, 1000);

          // console.log('createdBy------------------>');
          // this.getNocHistoty(this.obj.createdBy);
        }
      });
  }
  getFormName() {
    if (
      this.router.url.includes('saralBuildingPlan') ||
      this.router.url.includes('Saral-Revise')
    ) {
      this.FORM_TITLE = 'Saral Scheme Building Plan';
      return 'SARAL';
    } else if (this.router.url.includes('completion')) {
      this.FORM_TITLE = 'Completion Certificate';
      return 'UPTO500';
    } else if (this.router.url.includes('upto500BuildingPlan')) {
      this.FORM_TITLE = 'Upto 500 Scheme Building Plan';
      return 'UPTO500';
    } else if (this.router.url.includes('sanctionBuildingPlan')) {
      this.FORM_TITLE = 'Sanction Scheme of Building Plan';
      return 'SANCTION';
    }
    return '';
  }
  completionPlanFeeSubmit() {
    let tokens: any = localStorage.getItem('userData');
    let JWTToken = JSON.parse(tokens);
    let currentUser = JWTToken.userId;

    this.completionPlanFeeForm.patchValue({
      adminItCharge: this.completionAdminITCharge?.adminItCharges,
      createdBy: currentUser,
      permitFee: this.completionAdminITCharge?.permitFee,
    });

    let jsonData: any = this.completionPlanFeeForm.value;
    let chargeKeys = Object.keys(jsonData).filter((key) =>
      key.endsWith('Charge')
    );
    let totalCharge = chargeKeys.reduce((sum, key) => {
      let value = jsonData[key];
      if (typeof value === 'string') {
        sum += parseInt(value) || 0;
      } else if (typeof value === 'number') {
        sum += value;
      }
      return sum;
    }, 0);
    this.completionTotalAmount = totalCharge;
    console.log('Total Charge:', totalCharge);
    if (this.completionPlanFeeForm.invalid) {
      alert('please fill all input fields');
      return;
    } else {
      let formData = this.completionPlanFeeForm.value;
      this.submitApiData(formData);
    }
  }
  submitApiData(formData: any) {
    this.service
      .postService(
        API_PATH.completionCertificate.saveCompletionPlanFeeCharges,
        this.completionPlanFeeForm.value
      )
      .subscribe((res: any) => {
        if (res.data) {
          console.log('getNocPlanSanctionStatus====================', res);
          this.finalApiCompletionAmount = res.data?.totalAmountPayable;
          this.location.back();
          console.log(
            'finalApiCompletionAmount',
            this.finalApiCompletionAmount
          );
        }
      });
  }
}
