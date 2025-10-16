import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { updateFeeJSON } from 'src/app/CONSTANTS/updateFee';
import { Location } from '@angular/common';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { filter } from 'rxjs';
@Component({
  selector: 'app-fee-update',
  templateUrl: './fee-update.component.html',
  styleUrls: ['./fee-update.component.scss']
})
export class FeeUpdateComponent {
  constructor(private fb: FormBuilder, private router: Router, private activatedRoute: ActivatedRoute, private service: McdService, private readonly location: Location) {
    history.state
    router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      window.scrollTo(0, 0)
    });
  }
  newAmount: number = 0;
  public myForm: FormGroup = this.fb.group({});
  previousAmount = 0;
  jsonFormData = updateFeeJSON
  REQ_GEN_ID: any;
  paymentObj: any;
  spinerLoader!: boolean;
  onSubmit() {
    this.spinerLoader = true;
    for (const [key, value] of Object.entries(this.myForm.value)) {

      if (!value) {
        console.log(key);

        this.myForm.patchValue({
          key: this.paymentObj[key]
        })
      }

    }
    console.log(this.myForm.value);
    if (this.myForm.invalid) return
    this.service.postJSON(API_PATH.updateFee, this.myForm.value).subscribe((res) => {
      console.log("res-------->", res);
      this.spinerLoader = false;
      this.location.back();
    })

  }
  ngOnInit(): void {
    this.spinerLoader = true;
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;

    this.REQ_GEN_ID = queryParams.params.reqGenID;
    const names = this.jsonFormData.map(obj => obj.formName)




    this.service.getPaymentCharges(this.REQ_GEN_ID).subscribe((res: any) => {
      setTimeout(() => {
        this.spinerLoader = false;
      }, 1000);
      const paymentData = res?.data[0];
      console.log("paymentData", paymentData)
      console.log("names", names)
      this.paymentObj = paymentData;

      // let renmeObjectKey = (object:any) => {
      //   object.otherChargeMcd = object.otherChargesMcd;
      //   delete object.otherChargesMcd;
      // };
      // renmeObjectKey(paymentData);
      // console.log("paymentData new",paymentData);

      for (let formName of names) {
        // console.log("formName",paymentData)
        this.myForm.get([formName])?.setValue(paymentData[formName])
      }
    })
    this.updateAmoountCalculate();
  }

  updateAmoountCalculate() {


    // console.log('this.myForm::', this.myForm.controls);
    this.createForm(this.jsonFormData)
    // console.log('this.myForm::', this.myForm.controls);
    this.myForm.valueChanges.subscribe(data => {
      // console.log("object value", this.myForm.value);
      let filterAmountData: any = Object.fromEntries(Object.entries(this.myForm.value).filter(e => e[0] != 'buildingPlanReqDetailGenId',))
      let sortAmount: any = Object.fromEntries(Object.entries(filterAmountData).filter(e => e[0] != 'permitFee'))

      const updatedObj: any = {};
      const keysToRemove = ["otherCharges1Remarks", "otherCharges2Remarks", "otherChargesNocAgency1Remarks", "otherChargesNocAgency2Remarks", "otherChargesRemarks"];
      Object.keys(sortAmount).forEach(key => {
        if (!keysToRemove.includes(key)) {
          updatedObj[key] = sortAmount[key];
        }
      });
      // console.log("testingData", updatedObj)


      // console.log("updatedObj", updatedObj)
      let temp = '';
      this.newAmount = 0;
      for (let key in updatedObj) {
        if (typeof updatedObj[key] == 'number') {
          temp = temp + '+' + updatedObj[key]
          // console.log("temp", temp)
          // console.log("loop testing", updatedObj[key])
          this.newAmount = Number(this.newAmount) + Number(updatedObj[key]);
          // console.log("loop amount", this.newAmount)
        } else if (Number(updatedObj[key]) > 0) {
          this.newAmount = Number(this.newAmount) + Number(updatedObj[key]);
        }
      }
      // Object.keys(filterAmountData).forEach(function(key, index) {
      //   if(filterAmountData[key]==null){
      //     filterAmountData[key]=0;
      //   }
      // });
      // let decimal = Math.trunc( filterAmountData );
      // let sortAmount: any = Object.fromEntries(Object.entries(this.myForm.value).filter(e => e[0] != 'buildingPlanReqDetailGenId'))

      // this.newAmount = (filterAmountData: ArrayLike<unknown> | { [s: string]: unknown; }) => Object.values(filterAmountData).reduce((a, b) => a + b, 0);
      // this.newAmount = Object.values(filterAmountData).reduce((a:any, b:any) => Number(a) + Number(b), 0)
      // console.log("decimal", this.newAmount)
      // console.log("filterAmountData", sortAmount)
    });
  }
  calculate(obj: any) {
    // var obj = this.myForm.value;
    let sum = 0;
    for (var el in obj) {
      if (obj.hasOwnProperty(el)) {
        sum += parseFloat(obj[el]);
      }
    }
    console.log("-------", sum)
    return sum;

  }

  updateValidation(event: any, formName: string) {
    let events = parseFloat(event.target.value)
    console.log(typeof events)
    if (["otherCharges2Mcd", "otherCharges1Mcd", "otherCharges3Mcd", "updateValidations"].includes(formName)) {
      formName = formName.slice(0, -3);

      if (events > 0) {
        this.myForm.get(formName + 'Remarks')?.setValidators([Validators.required])
        this.myForm.get(formName + 'Remarks')?.updateValueAndValidity();
      }
      else {
        this.myForm.get(formName + 'Remarks')?.clearValidators()
        this.myForm.get(formName + 'Remarks')?.updateValueAndValidity();
      }
    }
    this.updateAmoountCalculate();
  }

  resetForm() {
    this.myForm.reset();
  }

  createForm(controls: any) {
    this.myForm.addControl(
      "buildingPlanReqDetailGenId",
      this.fb.control(this.REQ_GEN_ID)
    )
    for (const control of controls) {

      const validatorsToAdd = [];
      for (const [key, value] of Object.entries(control.validators)) {
        switch (key) {
          case 'pattern':
            validatorsToAdd.push(
              Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)
            );
            break;
          default:
            break;
        }
      }

      this.myForm.addControl(
        control.formName,
        this.fb.control("", validatorsToAdd)
      );
    }
  }
  backButton() {
    this.location.back();
  }


}
