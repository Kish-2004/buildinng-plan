import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-fee-calculator',
  templateUrl: './fee-calculator.component.html',
  styleUrls: ['./fee-calculator.component.scss','../../../../shared-styles/saral-form-one.scss']
})
export class FeeCalculatorComponent {
  spinerLoader: boolean = false;
  planType:any=[{id:"saral",name:"Saral"},{id:"non-saral",name:"Non Saral"}];
  buildingType: any = [];
  buildingSubTypes: any = [];
  zoneData: any = [];
  houseTax = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  apiConstant = API_PATH;
  feeCalculatorForm!: FormGroup;
  FORM_NAME:any="SANCTION";
  feeDetail:any;
  floorWiseAreaSum = {
    PBA: 0,
    AFAR: 0,
    NFAR: 0,
    TFAR: 0,
  };
  floorBuiltUpArea: any;
  calculatedFarArea: any;
  maxValue: any;

  constructor(private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog,
    private router: Router,
    public datepipe: DatePipe,) {}

  ngOnInit(): void {
    this.buildFeeCalculatorForm();
    this.getDropdown();
    this.getZone();
  }

  builtUpAreaValidator(control: any) {
    const value = control.value;
    if (value > this.floorBuiltUpArea) {
      return { exceedMax: true }; // Custom validation error
    }
    return null; // No error
  }

  buildFeeCalculatorForm() {
    this.feeCalculatorForm = this.fb.group({
      planTypeId:['',[Validators.required]],
      buildingType: ['', [Validators.required]],
      buildingSubTypeId: ['', [Validators.required]],
      houseTaxCategory: ['', [Validators.required]],
      zoneId: ['', [Validators.required]],
      plotArea:['', [Validators.required]],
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
        [Validators.maxLength(3)]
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
            areaFreeFAR: ['', this.builtUpAreaValidator.bind(this)],
            builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            netFar: [null],
            displayOrder: [`0`],
          }),
        ],
        [Validators.maxLength(101)]
      ),
      tarace: this.fb.array(
        [
          this.fb.group({
            floorName: [`tarace 1`],
            areaFreeFAR: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            builtUpArea: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            netFar: ['', [Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
            displayOrder: [`1`],
          }),
        ],
        [Validators.maxLength(2)]
      ),
      others: this.fb.array(
        [
          this.fb.group({
            type:[0],
            area:[0]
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

  getDropdown() {
    let request = 4;
    this.service.getDService(this.apiConstant.getAllBuildingTypeNew, request)
      .subscribe((res: any) => {
        console.log("building sub type", res)
        const result = res.data.filter(
          (obj: { buildingTypeName: string }) =>
            obj.buildingTypeName == 'Residential'
        );
        console.log("result", result);
        if (res.flag == 200) {
          this.buildingType = result;
        }
      });
  }
  showSubBuildingType(id: any) {
    let request = id;
    let requestData: any = '?btypeId=' + request + '&moduleId=' + '4';
    this.service.getDService(this.apiConstant.buildingSubType, requestData).subscribe((res: any) => {
        var result: any = [];
        // if (this.router.url.includes("sanctionBuildingPlan")) {
        //   result = res.data
        // } else {
          result = res.data.filter((obj: { buildingSubTypeName: string }) =>
            [
              'Residential Plotted Development',
              'Village Abadi',
              'Unauthorized Regularized Colony',
            ].includes(obj.buildingSubTypeName)
          );
        // }
        if (res.flag == 200) {
          this.buildingSubTypes = result;
        }
      });
  }

  getZone() {
    let request = {};
    this.service.getService(this.apiConstant.saralZone, request).subscribe((res: any) => {
      this.zoneData = res.data;
    });
  }

  indexValudTarace: number = 1;
  get tarace(): FormArray {
    return this.feeCalculatorForm.get('tarace') as FormArray;
  }
  indexValudBasement: number = 1;
  get basement(): FormArray {
    return this.feeCalculatorForm.get('basement') as FormArray;
  }
  indexValudShow: number = 2;


  addFloorWiseBasement(indexValudShow: number) {
    console.log("addFloorWiseBasement", this.indexValudBasement)
    if(this.indexValudBasement==2){

    }
    if (this.indexValudBasement < 3) {
      this.indexValudBasement++;
      this.basement.push(
        this.fb.group({
          floorName: ['basement ' + (this.indexValudShow)],
          areaFreeFAR: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          builtUpArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          netFar: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          displayOrder: [this.indexValudShow]
        })
      );
      this.indexValudShow++;
    }
  }

  addFloorWiseTarace(indexValudShow: number) {
    //console.log(this.indexValudBasement);
    console.log("addFloorWiseTarce", this.indexValudTarace)
    // alert("hello")
    if(this.indexValudTarace==2){

    }
    if (this.indexValudTarace < 2) {
      this.indexValudTarace++;
      this.tarace.push(
        this.fb.group({
          floorName: ['tarace ' + (this.indexValudShow)],
          areaFreeFAR: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          builtUpArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          netFar: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          displayOrder: [this.indexValudShow],
        })
      );
      this.indexValudShow++;
    }
  }

  removeBasement(data: any) {
    this.indexValudBasement--;
    this.basement.removeAt(data);
  }
  removeTarace(data: any) {
    this.indexValudTarace--;
    this.tarace.removeAt(data);
  }
  get stilt(): FormArray {
    return this.feeCalculatorForm.get('stilt') as FormArray;
  }

  get others(): FormArray {
    return this.feeCalculatorForm.get('others') as FormArray;
  }

  get floor(): FormArray {
    return this.feeCalculatorForm.get('floor') as FormArray;
  }

  indexValueFloor: number = 1;
  // get basement2(): FormArray {
  //   return this.feeCalculatorForm.get('basement') as FormArray;
  // }

  addFloor(indexValueFloor: number) {

    if (this.indexValueFloor < 4) {
    this.floor.push(
      this.fb.group({
        floorName: ['floor' + (this.indexValueFloor)],
      
        // floorName: [`floor ${index}]`],
        //areaFreeFAR: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
        areaFreeFAR: ['', [this.builtUpAreaValidator.bind(this)]],
        builtUpArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
        netFar: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
        displayOrder: [this.indexValueFloor],
        // displayOrder: [`${index}`],
      })
    );
    this.indexValueFloor++;
    }
  }

  removeFloor(data: any) {
    this.indexValueFloor--;
    this.floor.removeAt(data);
  }
  get floorFormControls() {
    return (this.feeCalculatorForm.controls['floor'] as FormArray).controls;
  }
  get stiltFormControls() {
    return (this.feeCalculatorForm.controls['stilt'] as FormArray).controls;
  }
  get basementFormControls() {
    return (this.feeCalculatorForm.controls['basement'] as FormArray).controls;
  }
  get taraceFormControls() {
    return (this.feeCalculatorForm.controls['tarace'] as FormArray).controls;
  }

  calculate(index: number) {
    // if(((this.feeCalculatorForm.controls.plotArea.value+1)<=this.feeCalculatorForm.value.basement[index].builtUpArea)){
    //   alert("Please Enter the less than Plot Area")
    // }
    var baseSum = [
      this.feeCalculatorForm.value.basement
        .map((basement: any) => basement.builtUpArea)
        .reduce((a: any, b: any) => a + b, 0),
      this.feeCalculatorForm.value.basement
        .map((basement: any) => basement.areaFreeFAR)
        .reduce((a: any, b: any) => a + b, 0),
      this.feeCalculatorForm.value.basement
        .map((basement: any) => basement.netFar)
        .reduce((a: any, b: any) => a + b, 0),
    ].map(Number);

    let basementArray = this.feeCalculatorForm.controls['basement'] as FormArray;
    if (basementArray.controls[index]) {
      let netFarControl = basementArray.controls[index].get('netFar');
      let areaFreeFarControl = basementArray.controls[index].get('areaFreeFAR');
      let areaFreeFarvalue = this.feeCalculatorForm.value.basement[index].builtUpArea
      areaFreeFarControl?.setValue(areaFreeFarvalue)
      if (netFarControl) {
        let netFarValue = parseFloat((this.feeCalculatorForm.value.basement[index].builtUpArea - this.feeCalculatorForm.value.basement[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }

    var taraSum = [
      this.feeCalculatorForm.value.tarace
        .map((tarace: any) => tarace.builtUpArea)
        .reduce((a: any, b: any) => a + b, 0),
      this.feeCalculatorForm.value.tarace
        .map((tarace: any) => tarace.areaFreeFAR)
        .reduce((a: any, b: any) => a + b, 0),
      this.feeCalculatorForm.value.tarace
        .map((tarace: any) => tarace.netFar)
        .reduce((a: any, b: any) => a + b, 0),
    ].map(Number);

    let taraceArray = this.feeCalculatorForm.controls['tarace'] as FormArray;
    if (taraceArray.controls[index]) {
      let netFarControl = taraceArray.controls[index].get('netFar');
      let areaFreeFarControl = taraceArray.controls[index].get('areaFreeFAR');
      let areaFreeFarvalue = this.feeCalculatorForm.value.tarace[index].builtUpArea
      areaFreeFarControl?.setValue(areaFreeFarvalue)
      if (netFarControl) {
        let netFarValue = parseFloat((this.feeCalculatorForm.value.tarace[index].builtUpArea - this.feeCalculatorForm.value.tarace[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }
    var othersSum = [
      this.feeCalculatorForm.value.others[0].type,
      this.feeCalculatorForm.value.others[0].area,
    ].map(Number);
    let othersArray = this.feeCalculatorForm.controls['others'] as FormArray;
    if (othersArray.controls[index]) {
      let type = othersArray.controls[index].get('type');
      let area = othersArray.controls[index].get('area');
      let typevalue = this.feeCalculatorForm.value.others[index].type
      console.log("type value-------------------->",typevalue)
      area?.setValue(typevalue)
    }


    var floorSum = [
      this.feeCalculatorForm.value.floor
        .map((floor: any) => floor.builtUpArea)
        .reduce((a: any, b: any) => a + b, 0),
      this.feeCalculatorForm.value.floor
        .map((floor: any) => floor.areaFreeFAR)
        .reduce((a: any, b: any) => a + b, 0),
      this.feeCalculatorForm.value.floor
        .map((floor: any) => floor.netFar)
        .reduce((a: any, b: any) => a + b, 0),
    ].map(Number);

    let arrayControl = this.feeCalculatorForm.controls['floor'] as FormArray;
    let floorWiseValue;
    if (arrayControl.controls[index]) {
      let netFarControl = arrayControl.controls[index].get('netFar');
      floorWiseValue = netFarControl
       this.floorBuiltUpArea = this.feeCalculatorForm.value.floor[index].builtUpArea
      if (netFarControl) {
        let netFarValue = parseFloat((this.feeCalculatorForm.value.floor[index].builtUpArea - this.feeCalculatorForm.value.floor[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }
   

    var stiltSum = [
      this.feeCalculatorForm.value.stilt[0].builtUpArea,
      this.feeCalculatorForm.value.stilt[0].areaFreeFAR,
      this.feeCalculatorForm.value.stilt[0].netFar,
    ].map(Number);
    
    let stillArray = this.feeCalculatorForm.controls['stilt'] as FormArray;
    if (stillArray.controls[index]) {
      let netFarControl = stillArray.controls[index].get('netFar');
      let areaFreeFarControl = stillArray.controls[index].get('areaFreeFAR');
      let areaFreeFarvalue = this.feeCalculatorForm.value.stilt[index].builtUpArea
      areaFreeFarControl?.setValue(areaFreeFarvalue)
      if (netFarControl) {
        let netFarValue = parseFloat((this.feeCalculatorForm.value.stilt[index].builtUpArea - this.feeCalculatorForm.value.stilt[index].areaFreeFAR).toFixed(3));
        netFarControl.setValue(netFarValue);
      }
    }
    var finalSum = [baseSum, floorSum, stiltSum, taraSum].reduce((a, b) =>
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
  permissableArea:any;
  calculatePermissableArea(){
    
     if(this.feeCalculatorForm.get('plotArea')?.value>=0 && this.feeCalculatorForm.get('plotArea')?.value <=100){
      const permissableArea = (350/100) * this.feeCalculatorForm.get('plotArea')?.value;
      const calculatedFAR = Number(permissableArea);
      this.permissableArea = Math.round(calculatedFAR)
    }
    else if(this.feeCalculatorForm.get('plotArea')?.value>100 && this.feeCalculatorForm.get('plotArea')?.value <=250){
      const permissableArea = (300/100) * this.feeCalculatorForm.get('plotArea')?.value;
      const calculatedFAR = Number(permissableArea);
      this.permissableArea = Math.round(calculatedFAR)
    }
    else if(this.feeCalculatorForm.get('plotArea')?.value>250 && this.feeCalculatorForm.get('plotArea')?.value <=750){
      const permissableArea = (225/100) * this.feeCalculatorForm.get('plotArea')?.value;
      const calculatedFAR = Number(permissableArea);
      this.permissableArea = Math.round(calculatedFAR)
    }
    else if(this.feeCalculatorForm.get('plotArea')?.value> 750){
      const permissableArea = (200/100) * this.feeCalculatorForm.get('plotArea')?.value;
      const calculatedFAR = Number(permissableArea);
      this.permissableArea = Math.round(calculatedFAR)
    }
  }

  onTypeChange(selectedType: string) {
    if (selectedType === 'saral') {
      this.maxValue = 105;
    } else {
      this.maxValue = null; // Remove max restriction
    }
  }
  
  isSaral:boolean=false;
  netFar:any;
  feeCalculator(){
    debugger
    this.calculatePermissableArea()
    if(this.feeCalculatorForm.invalid){
      return
    }
    else if(this.floorWiseAreaSum.PBA - this.floorWiseAreaSum.AFAR > this.permissableArea){
     alert('Total Net FAR Area should not be more than  ' + this.permissableArea);
           return;
    }
    else{
      this.isSaral=(this.feeCalculatorForm.controls.planTypeId.value=="saral")?true:false;
      let request={
        "constructionType": this.feeCalculatorForm.controls.buildingType.value,
        "constructionSubType": this.feeCalculatorForm.controls.buildingSubTypeId.value,
        "houseTaxCategory": this.feeCalculatorForm.controls.houseTaxCategory.value,
        "zone": this.feeCalculatorForm.controls.zoneId.value,
        "totalBuiltUpArea": this.floorWiseAreaSum.PBA,
        "totalAreaFreefromFAR": this.floorWiseAreaSum.AFAR,
        "totalNetFARArea": (this.floorWiseAreaSum.PBA-this.floorWiseAreaSum.AFAR),
        "projectType": this.feeCalculatorForm.controls.planTypeId.value,
        "plotArea": this.feeCalculatorForm.controls.plotArea.value
      }
      this.spinerLoader = true;
      let APIPath = this.apiConstant.Registration.feeCalculator;
      this.service.postService(APIPath, request).subscribe((res: any) => {
        console.log('successfull--res', res);
        this.feeDetail = res?.data;
        this.spinerLoader = false;
      }, (error) => {
        this.spinerLoader = true;
      });
    }
  }

  reset(){
    this.feeDetail='';
    this.floorWiseAreaSum.PBA=0;
    this.floorWiseAreaSum.AFAR=0
    this.floorWiseAreaSum.TFAR=0
    this.ngOnInit();
  }
  addOther(){}

}
