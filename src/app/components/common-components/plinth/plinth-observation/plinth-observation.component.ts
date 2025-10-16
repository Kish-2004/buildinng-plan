import { Component, ViewChild, ElementRef, Renderer2, OnInit, Input } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, Router, TitleStrategy } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { DatePipe } from '@angular/common'

@Component({
  selector: 'app-plinth-observation',
  templateUrl: './plinth-observation.component.html',
  styleUrls: ['./plinth-observation.component.scss', '../../../../shared-styles/saral-form-one.scss']
})
export class PlinthObservationComponent {
  @Input() riskTypeFromParent: any;
  plinthInspection!: FormGroup;
  spinerLoader!: boolean;
  moduleTypes!: any;
  reqGenID: any;
  requestId: any;
  ALLDATA: any = {};
  apiConstant = API_PATH;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  listOfDeviation!: boolean;
  deviationRemarks: boolean = false;
  itemsOfDaviations: any;
  selectedDeviations: any;
  tempArr: string[] = [];
  activeUser: any;
  timeSlotOfInspection: any;
  currentDate = new Date();
  startAfterDate45 :any
  // deviationList = [
  //   { deviationGenId: 1, deviationId: 1, deviationReason: 'The level of the plinth has not yet reached.', isActive: 'N' },
  //   { deviationGenId: 2, deviationId: 2, deviationReason: 'The level of plinth has already crossed.', isActive: 'Y' },
  //   { deviationGenId: 3, deviationId: 3, deviationReason: 'There is infringement in the setbacks', isActive: 'Y' },
  //   { deviationGenId: 4, deviationId: 4, deviationReason: 'There is deviation against the sanction building plan.', isActive: 'Y' },
  //   { deviationGenId: 5, deviationId: 5, deviationReason: 'The height of the level of plinth is defective.', isActive: 'Y' },
  //   { deviationGenId: 6, deviationId: 6, deviationReason: 'Other', isActive: 'Y' },
  // ]
  constructor(private router: Router,
    private activatedRoute: ActivatedRoute,
    private mcdService: McdService,
    public datepipe: DatePipe,
    private fb: FormBuilder,) {
    // this.moduleTypes = this.activatedRoute.snapshot.params.status;

    this.activatedRoute.paramMap.subscribe(params => {
      this.moduleTypes = params.get("status")
    })

    console.log("moduleTypes==============", this.moduleTypes);
  }
  ngOnInit() {
    let data: any = JSON.parse(localStorage.getItem('userData') || "{}");
    this.activeUser = data['mcdApplicationUser']['loginId'],
      console.log(this.activeUser);
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;
    this.plinthInspectionAndObservation();
    // this.plinthInspection.get(['inspectionDate'])?.setValue(new Date(this.modifiedDate));
    this.startAfterDate45 = new Date(new Date().setDate(this.currentDate.getDate() - 15));  // <--------------------------- dont delete this
  }

  plinthInspectionAndObservation() {
    this.plinthInspection = this.fb.group({
      inspectionDate: this.fb.control("", this.valiReq()),
      plinthInspectionDocument: this.documentForm(),
      plinthInspectionPhotosList: this.documentForm(),
      anyDeviation: new FormControl('N', [Validators.required]),
      // anyDeviation: new FormControl(''),
      remarks: new FormControl('', [
        Validators.required,
        Validators.maxLength(5000),
      ]),
    });

    
  }

  ngAfterViewInit() {
    console.log("riskTypeFromParent=====ABC", this.riskTypeFromParent);
    if (this.riskTypeFromParent == "High" || this.riskTypeFromParent == "Moderate") {
      const buildingPlanReqDetailGenId = "/" + this.reqGenID;
      this.plinthInspection.get(['inspectionDate'])?.disable();

      this.mcdService.postService(this.apiConstant.Plinth.generateDateSlot + `${buildingPlanReqDetailGenId}`, null)
        .subscribe((res: any) => {
          console.log("generateDateSlot", res.data);
          this.timeSlotOfInspection = res.data;
          const inputDate = res.data.inspectionDate;
          let modifiedDate = this.convertDateFormat(inputDate);
          //console.log("modifiedDate=====",modifiedDate );
          if (inputDate) {
            if (this.plinthInspection.get(['inspectionDate'])) {
              this.plinthInspection.get(['inspectionDate'])?.patchValue(new Date(modifiedDate));             
            }
          }
        });
    }

    console.log("inspectionDate=====", this.plinthInspection.get(['inspectionDate'])?.value);
  }
  convertDateFormat(inputDate: any) {
    // Split the input date by the '.' and '/'
    const parts = inputDate.split(/\.|\//);

    // Check if the parts are in the expected order and format
    if (parts.length === 3 && parts[0].length === 2 && parts[1].length === 2 && parts[2].length === 4) {
      // Reorder the parts and join them with '/'
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    } else {
      // Handle invalid input
      return "Invalid Date";
    }
  }

  listOfDeviations() {
    this.mcdService.getService(this.apiConstant.Plinth.daviationList, {})
      .subscribe((res: any) => {
        this.itemsOfDaviations = res.data;
        //console.log(this.itemsOfDaviations);
        this.listOfDeviation = true;
      });
  }


  itemsOfDaviationsfun(event: any, index: any) {
    if (event.source.value == 9999) {
      this.plinthInspection.addControl('foundDeviationOtherRemarks', new FormControl('', [Validators.required, Validators.maxLength(5000)]));
      this.deviationRemarks = !this.deviationRemarks;
      if (!this.deviationRemarks) {
        this.plinthInspection.removeControl('foundDeviationOtherRemarks');
      }
    }


    // console.log(event.checked)      
    if (event.checked == true) {
      this.tempArr.push(event.source.value);
    }
    else {
      // this.plinthInspection.controls["foundDeviationOtherRemarks"].reset();
      const itemIndex = this.tempArr.indexOf(event.source.value);
      if (itemIndex !== -1) {
        this.tempArr.splice(itemIndex, 1);
      }
    }

    console.log("deviationIdList", this.plinthInspection['value']['deviationIdList']);
    console.log("tempArray", this.tempArr);
    // this.plinthInspection['value']['anyDeviation'] = this.tempArr;   

  }
  deviationFound(event: any) {
    if (event.value == 'Y') {
      this.plinthInspection.addControl('deviationIdList', new FormControl([], [Validators.required]));
      this.plinthInspection.controls["deviationIdList"].reset();
      this.listOfDeviations();
    }
    else {
      this.plinthInspection.removeControl('deviationIdList');
      //this.plinthInspection.controls["anyDeviation"].reset();
      // this.plinthInspection.controls["foundDeviationOtherRemarks"].reset();
      this.tempArr = [];
      this.deviationRemarks = false;
      this.listOfDeviation = false;
    }
  }








  documentForm() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('',),
        docName: this.fb.control('',),
        docUUID: ''
      }),
    ]);
  }

  valiReq() {
    return [Validators.required];
  }

  getListValues(form: any, arrList: any): FormArray {
    return form?.get([arrList]) as FormArray;

  }


  uploadFile(event: any, form: any, inputList: string, index: number = 0) {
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
      console.log('Please re-check file');
      return;
    }
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = ""
    reader.onload = (event: any) => {
      inputValue = event.target.result;
      this.convertByteStreamToUUID(fileData, event, form, inputList, index);
    };
  }


  convertByteStreamToUUID(fileData: any, event: any, form: any, inputList: string, index: any) {
    let jsonData = {
      docName: "",
      docFileName: fileData.name,
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      buildingPlanReqDetailGenId: this.reqGenID
    }
    // console.log("jsonData", jsonData);
    this.mcdService.postService(this.apiConstant.Plinth.byteStreamToUuid, jsonData).subscribe((res: any) => {
      //console.log("responseData======", res);
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        "docFileName": res.docFileName,
        "docContentType": res.docContentType,
        "docUUID": res.docUUID
      })

    });
    //console.log((form.get([inputList]) as FormArray)?.at(index).value);
  }


  addMoreDocument(formName: any, inputList: string) {
    console.log(inputList);
    let array = formName.value[inputList];
    console.log(array);
    if ((formName.get([inputList]) as FormArray).length === 5) {
      alert("Maximum 5 Building Photographs Can be Upload")
      return;
    }
    if (array[array.length - 1]['docUUID'] !== '') {
      (formName.get([inputList]) as FormArray).push(
        this.fb.group({
          docContentType: this.fb.control('', this.valiReq()),
          docFileName: this.fb.control('', this.valiReq()),
          docByteStream: this.fb.control('',),
          docName: this.fb.control('',),
          docUUID: ''
        })
      );
      if (array[array.length - 1]) {
        this.fileNotFound = true;
      }
    }

  }

  riskType(data: any) {
    console.log("getRiskTypedata======", data);
    //  if(data === "Low" || data === "Very Low"){


    //  }

    //  if(data === "Moderate" || data === "High"){

    //  }

  }

  removeDocument(inputList: string, index: number) {
    const formArray = this.plinthInspection.get(inputList) as FormArray;
    if (formArray.length === 1) {
      const control = formArray.at(index);
      control.reset('');
      const fileInput: HTMLInputElement = document.getElementById(`inputGroupFile+${index}`) as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
    } else {

      formArray.removeAt(index);
    }
    console.log('this.plinthInspection', this.plinthInspection.value);
  }

  // getCurrentDate() {
  //   const currentDate = new Date();
  //   const day = String(currentDate.getDate()).padStart(2, '0');
  //   const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Month is 0-based, so we add 1
  //   const year = currentDate.getFullYear();

  //   return `${day}/${month}/${year}`;
  // }


  // formatAMPM(date: { getHours: () => any; getMinutes: () => any; }) {
  //   var hours = date.getHours();
  //   var minutes = date.getMinutes();
  //   var ampm = hours >= 12 ? 'PM' : 'AM';
  //   hours = hours % 12;
  //   hours = hours ? '0' + hours : 12; // the hour '0' should be '12'
  //   minutes = minutes < 10 ? '0' + minutes : minutes;
  //   var strTime = hours + ':' + minutes + ' ' + ampm;
  //   return strTime;
  // }

  checkSlotDateIsGreeateOrEqual(inspectionDateStr: any) {
    let slotDateIsGreeateOrEqual = false;
    let utcTime = new Date().toISOString().split('T')[0];
    let soltDates = inspectionDateStr.split('/');
    let currentDate = utcTime.split('-');
    let soltDate = soltDates[2] + "-" + soltDates[1] + "-" + soltDates[0];
    let systemDate = currentDate[0] + "-" + currentDate[1] + "-" + currentDate[2];
    // var slotstrtDt = new Date(soltDate);
    // var systemendDt = new Date(systemDate);
    if (soltDate == systemDate) {
      slotDateIsGreeateOrEqual = true;
    }
    else {
      slotDateIsGreeateOrEqual = false;
    }
    // else if (slotstrtDt > systemendDt) {
    //   slotDateIsGreeateOrEqual = false;
    // } else if (slotstrtDt < systemendDt) {
    //   slotDateIsGreeateOrEqual = false;
    // }

    return slotDateIsGreeateOrEqual;



  }

  inspectionFormSubmit() {
   // console.log(this.plinthInspection.value);
    // console.log(this.plinthInspection.value);
    // let customeDate = this.getCurrentDate();
    // let customeTime = this.formatAMPM(new Date());




    if (this.listOfDeviation == true) {
      if (this.tempArr.length == 0) {
        alert("please select any checkbox if not any select checkbox then please select NO button")
        return
      }
    }
    if (this.plinthInspection.invalid) {

      console.log("Form Invalid");
      this.fileNotFound = true;
      return;
    }
    else {

      // console.log("customeDate != this.timeSlotOfInspection.inspectionDate", customeDate != this.timeSlotOfInspection.inspectionDate)

      if (this.riskTypeFromParent == "High" || this.riskTypeFromParent == "Moderate") {
        let checkSlotDateIsGreeater = this.checkSlotDateIsGreeateOrEqual(this.timeSlotOfInspection.inspectionDate)             
        console.log("slot Time is current date!",  checkSlotDateIsGreeater);
        if (!checkSlotDateIsGreeater) {
          alert("You can't Submit form before assigned Slot(Date & Time)")
          return;
        }
      }
      // console.log(this.plinthInspection.value);
      if (this.riskTypeFromParent == "High" || this.riskTypeFromParent == "Moderate") {
        this.plinthInspection.get(['inspectionDate'])?.enable();
        setTimeout(() => {
          this.plinthInspection.get('inspectionDate')?.disable();
        }, 100);
      }

      if (this.plinthInspection['value']['anyDeviation'] == 'Y') {
        this.ALLDATA.deviationIdList = this.tempArr;
        //console.log("deviationIdList", this.ALLDATA.deviationIdList);

        this.ALLDATA.deviationIdList.map((item: any) => {
          // console.log(item);
          if (item == 9999) {
            this.ALLDATA.foundDeviationOtherRemarks = this.plinthInspection['value']['foundDeviationOtherRemarks'];
          }
        })

      }


      // this.ALLDATA.deviationIdList = this.tempArr;
      // this.ALLDATA.foundDeviationOtherRemarks = this.plinthInspection['value']['foundDeviationOtherRemarks'];

      this.ALLDATA.buildingPlanReqGenId = this.reqGenID;
      this.ALLDATA.loginId = this.activeUser;
      this.ALLDATA.inspectionDate = this.datepipe.transform(this.plinthInspection['value']['inspectionDate'], 'dd/MM/yyyy');
      console.log("Date Format",this.ALLDATA.inspectionDate);
      this.ALLDATA.anyDeviation = this.plinthInspection['value']['anyDeviation'];
      this.ALLDATA.plinthInspectionDocument = this.plinthInspection['value']['plinthInspectionDocument'][0];
      this.ALLDATA.plinthInspectionPhotosList = this.plinthInspection['value']['plinthInspectionPhotosList'];
      this.ALLDATA.remarks = this.plinthInspection['value']['remarks'];
      console.log(this.ALLDATA);
      this.saveDocument(this.ALLDATA);

    }
  }

  saveDocument(data: any) {
   // console.log("Final Data", data);
    this.spinerLoader = true;
    this.mcdService.postService(this.apiConstant.Plinth.plinthDeviationSubmit, data)
      .subscribe((res: any) => {
        console.log("workFlowDetail-RES", res);
        this.spinerLoader = false;
        this.router.navigate(['/main/dashboard'])
      });

  }

  FileDownload(fileName: string, uuid: string) {
    console.log("fileName", fileName);
    console.log("uuid", uuid);
    const request = {
      "docUUID": uuid
    }
    this.mcdService.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      var a = document.createElement("a");
      a.href = "data:application/pdf;base64," + res?.data?.docByteStream
      a.download = fileName
      a.click();
    })
  }

}




function patchValue() {
  throw new Error('Function not implemented.');
}

