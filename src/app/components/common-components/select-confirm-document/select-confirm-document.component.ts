import { Component, Output, EventEmitter, Input } from '@angular/core';
import { Location } from "@angular/common";
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingPopupComponent } from '../loading-popup/loading-popup.component';
import { MatDialog } from '@angular/material/dialog';

import { McdService } from 'src/app/services/mcd.service';
import { ActivatedRoute, Router } from '@angular/router';
import {
  SCD,
  UT500,
  DUMMY_DATA,
  SSVC,
  REVISED,
  COMPLETION,
  REJECTIONREAPPLY
} from '../../../CONSTANTS/select-confirm-document-JSON';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-select-confirm-document',
  templateUrl: './select-confirm-document.component.html',
  styleUrls: ['./select-confirm-document.component.scss', '../../../shared-styles/saral-form-one.scss'],
})
export class SelectConfirmDocumentComponent {
  @Output() isFormValid: EventEmitter<boolean> = new EventEmitter();
  @Output() next: EventEmitter<any> = new EventEmitter();
  @Input('plotArea') plotArea: any;
  userData: any;
  public VIEW_DATA: any = [];
  public OTHER_FILE: any = [];
  public numberArray = ['cess'];
  spinerLoader: boolean = false
  public request: any = {
    buildingPlanReqDetailGenId: '',
    moduleTypeId: "",
    commonConfirmDocument: [],
  };
  public disable = false;
  public FORM_TYPE = "";
  public PAGE = "";
  public TITLE = "";
  public SUB_TYPES: any = [];
  public otherDocForm: FormGroup = this.fb.group({});
  public FINAL_DATA: any = [];
  public otherFilesCounter = 1;
  public jsonFormData: any = [];
  public myForm: FormGroup = this.fb.group({});
  public currentURL = ""
  hasObtherDocument: boolean = false;
  STATUS: any;
  isPlinthOldGenId: any;
  reqGenIDs: any
  constructor(private dialogRef: MatDialog, private service: McdService, private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private location: Location) {

    this.currentURL = this.router.url;
  }

  getModuleId(): string {
    if (this.currentURL.includes('revise')) {
      return '8'
    }
    if (this.currentURL.includes('completion')) {
      return '9'
    }
    if (this.currentURL.includes("saralBuildingPlan")) {
      return "1"
    }
    else if (this.currentURL.includes("Saral-Revise")) {
      return "2"
    }
    else if (this.currentURL.includes("upto500BuildingPlan")) {
      return "3"
    }
    else if (this.currentURL.includes("rejection-reapply")) {
      return "10"
    }else if(this.currentURL.includes("addition-alteration")){
      return "13"
    }
    return "4"
  }
  apiConstant = API_PATH

  ngOnInit(): void {


    this.spinerLoader = true
    this.dialogRef.open(LoadingPopupComponent, { disableClose: true });

    const queryParams: any = this.route.snapshot.queryParamMap

    const reqID = queryParams.params.reqId;
    const reqGenID = queryParams.params.reqGenID;
    this.reqGenIDs = queryParams.params.reqGenID;
    this.FORM_TYPE = this.router.url.split("/").pop() || "";
    this.request.buildingPlanReqDetailGenId = Number(reqGenID);


    this.jsonFormData = this.getJSON()
    //console.log('jsonFormData', this.jsonFormData);
    this.jsonFormData.sort(function (a: any, b: any) {
      var keyA = new Date(a.displayOrder),
        keyB = new Date(b.displayOrder);
      if (keyA < keyB) return -1;
      if (keyA > keyB) return 1;
      return 0;
    });

    this.SUB_TYPES = [...new Set(this.jsonFormData.map((obj: any) => obj.subType))];
    //console.log("------------++++++++-----------", this.SUB_TYPES);

    this.userData = JSON.parse(localStorage.getItem('userData') || "{}");

    this.createForm(this.jsonFormData);
    console.log("jsonFormData", this.jsonFormData);

    this.buildOtherDocForm();
    this.addmoreLayoutPlanDocument();
    // this.getOldGenID(reqGenID)

    const request = {
      "buildingPlanReqDetailGenId": reqGenID
    }
    this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      this.STATUS = res.statusDesc.indexOf("Plinth");
      if (this.STATUS == "-1") {
        this.getViewData(reqGenID)
      } else {
        //console.log("this is plint")
        this.getOldGenID(reqGenID)
      }
      //console.log("getStatus", this.STATUS)
    });

    this.spinerLoader = false
    setTimeout(() => {
      console.log("plotArea", typeof this.plotArea);
      console.log("plotArea", this.plotArea);
    }, 2000);
    // console.log("generateDateSlotForCompletion",reqGenID);
    
    // this.generateDateSlotForCompletion(reqGenID)
  }


  getOldGenID(reqGenID: any) {
    let request = `?buildingPlanReqDetailGenId=${reqGenID}`
    this.service.getServe(API_PATH.Plinth.plinthDeviationOldGenID + request).subscribe(
      (res: any) => {
        this.isPlinthOldGenId = res.data[0]
        console.log("getOldGenID", this.isPlinthOldGenId)
        this.getViewData(this.isPlinthOldGenId.parentBuildingPlanReqDetailGenId)
      }
    );
  }
  getViewData(reqGenID: any) {
    var viewData = {
      "buildingPlanReqDetailGenId": reqGenID,
      "moduleTypeId": this.getModuleId()
    }   
    this.request.moduleTypeId = this.getModuleId();
    if(this.getModuleId() == "10"){

      this.service.getRejectionReapplyViewSCD(viewData).subscribe((res: any) => {
        console.log("res------------------------------------------------->", res);
  
        this.VIEW_DATA = res;
        if (res.length != 0) {
          this.isFormValid.emit(true);
          this.OTHER_FILE = this.VIEW_DATA.filter((obj: any) => {
            return obj.displayOrder === 0
          })
          this.VIEW_DATA = this.VIEW_DATA.filter((obj: any) => {
            return obj.displayOrder != 0
          })
          //console.log("OTHER_FILEOTHER_FILEOTHER_FILEOTHER_FILEOTHER_FILE", this.OTHER_FILE)
          this.next.emit(true);
  
        }
        this.VIEW_DATA.sort(function (a: any, b: any) {
          var keyA = new Date(a.displayOrder),
            keyB = new Date(b.displayOrder);
          if (keyA < keyB) return -1;
          if (keyA > keyB) return 1;
          return 0;
        });
  
        this.dialogRef.closeAll()
      })

    }
    else{
      this.service.postViewSCD(viewData).subscribe((res: any) => {
        console.log("res------------------------------------------------->", res);
  
        this.VIEW_DATA = res;
        if (res.length != 0) {
          this.isFormValid.emit(true);
          this.OTHER_FILE = this.VIEW_DATA.filter((obj: any) => {
            return obj.displayOrder === 0
          })
          this.VIEW_DATA = this.VIEW_DATA.filter((obj: any) => {
            return obj.displayOrder != 0
          })
          //console.log("OTHER_FILEOTHER_FILEOTHER_FILEOTHER_FILEOTHER_FILE", this.OTHER_FILE)
          this.next.emit(true);
  
        }
        this.VIEW_DATA.sort(function (a: any, b: any) {
          var keyA = new Date(a.displayOrder),
            keyB = new Date(b.displayOrder);
          if (keyA < keyB) return -1;
          if (keyA > keyB) return 1;
          return 0;
        });
  
        this.dialogRef.closeAll()
      })
    }
  }

  uploadFile(event: any, name: any, index: number) {
    console.log(name, index);
    if (!event.target.files[0]) {
      console.log('file not present');
      this.myForm.controls[name].reset();
      return;
    }
    var fileData = event.target.files[0];

    if (fileData.name.split('.')[1] != 'pdf' && fileData.name.split('.')[1] != 'PDF') {
      event.target.value = '';
      alert('Please upload file upload pdf formate');
      return;
    } else if (fileData.size > 5242880) {
      event.target.value = '';
      alert('Please Upload under 5 MB File');
      return
    }
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    var inputValue = '';
    reader.onload = (event: any) => {
      inputValue = event.target.result;

      // this.FINAL_DATA[index] = {
      //   ...this.FINAL_DATA[index],
      //   docFileName: fileData.name,
      //   docByteStream: inputValue.split(',')[1],
      //   docName: fileData.name.split('.')[0],
      // };

      this.myForm.patchValue({
        [name]: inputValue,
      });
      this.convertByteStreamToUUID(fileData, event, index, name, 'notOther');
      //console.log(this.FINAL_DATA[index]);

    };
  }
  uploadOtherDocument(event: any, count: number) {
    const control = (this.otherDocForm.get('otherPlan') as FormArray).at(count);
    if (!event.target.files[0]) {
      console.log('file not present');
      control.reset()
      return;
    }
    var fileData = event.target.files[0];
    if (fileData.name.split('.')[1] != 'pdf' && fileData.name.split('.')[1] != 'PDF') {
      event.target.value = '';
      alert('Please upload file upload pdf formate');
      return;
    } else if (fileData.size > 5242880) {
      event.target.value = '';
      alert('Please Upload under 15 MB File');
      return
    }
    //console.log("other file data", fileData.name)
    let file = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {

      // control.patchValue({

      //   docByteStream: event.target.result.split(",")[1],
      //   docContentType: fileData.name.split('.')[1],
      //   docFileName: fileData.name
      // })
      this.convertByteStreamToUUID(fileData, event, count, fileData.name.split('.')[0], 'Other');
      // console.log("fileData",fileData.name.split('.')[0]);

    };
  }
  convertByteStreamToUUID(fileData: any, event: any, index: any, docType: any, formType: any) {
    //console.log("formType", formType)
    let jsonData = {
      docName: "",
      docFileName: fileData.name,
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      buildingPlanReqDetailGenId: this.reqGenIDs
    }
    // console.log("jsonData", jsonData);
    this.service.postService(API_PATH.additionAlteration.additionAlterationDmsInsert, jsonData).subscribe((res: any) => {
      // console.warn("responseData..======", res);
      // (form.get([inputList]) as FormArray)?.at(index).patchValue({
      //   "docFileName": res.docFileName,
      //   "docContentType": res.docContentType,
      //   "docUUID": res.docUUID,
      //   "doctype": docType
      // })
      if (formType != 'Other') {
        this.FINAL_DATA[index] = {
          ...this.FINAL_DATA[index],
          docFileName: res.data.docFileName,
          docUUID: res.data.docUUID,
          docName: fileData.name.split('.')[0],
        };
      } else if (formType == 'Other') {
        const control = (this.otherDocForm.get('otherPlan') as FormArray).at(index);
        control.patchValue({
          docUUID: res.data.docUUID,
          docContentType: res.data.docContentType,
          docFileName: res.data.docFileName
        })
      }
      // console.log("testDAteDocStreem", this.FINAL_DATA)
      // console.log("testDAteDocStreem--testDAteDocStreem", this.otherDocForm.value)

    });
    // console.log("Heloooooooo",(form.get([inputList]) as FormArray)?.at(index));
  }
  printForm() {
    console.log('myForm======', this.myForm.value);

    // console.log('myForm.value', this.myForm.value);
  }

  onSubmit() {
    console.log(this.myForm.value);

    this.disable = true
    let otherValues = this.otherDocForm.get(['otherPlan'])?.value
    if (this.myForm.invalid) {
      alert("Please Fill all required fill")
      return
    }
    // if (this.myForm.invalid) return;
    this.dialogRef.open(LoadingPopupComponent, { disableClose: true })
    Object.entries(this.myForm.value).forEach(([k, value], i) => {
      if (this.numberArray.includes(k)) {
        //console.log("Object.entries", k)
        this.FINAL_DATA[i] = {
          ...this.FINAL_DATA[i],
          estimationCost: value,
        };
      }
    });

    otherValues =
      otherValues.filter((obj: any) => {
        return obj?.otherDocumentDescription || obj?.estimationCost;
      });

    otherValues = otherValues.map(
      (obj: any) => {
        return {
          ...DUMMY_DATA,
          ...obj,
        };
      }
    );

    this.request.commonConfirmDocument = [
      ...this.FINAL_DATA,
      ...otherValues,
    ];
    console.log("request-------------------> ", this.request);
    if (this.hasObtherDocument == false) {
      this.spinerLoader = true
      if(this.getModuleId() === "10"){
        this.service.postRejectionReapplyCSD(this.request).subscribe(
          (res: any) => {
            if (res.message == 300) {
              this.disable = true
              console.log('res----,', res);
              if (res.error == null) {
                this.next.emit(true);
                this.isFormValid.emit(true);
                this.VIEW_DATA = this.request.commonConfirmDocument;
                this.OTHER_FILE = this.VIEW_DATA.filter((obj: any) => {
                  return obj.displayOrder === 0
                })
                this.dialogRef.closeAll()
                this.spinerLoader = false
                if (this.getModuleId() === "10") {
                  var flowObj = {
                    "buildingPlanReqDetailGenId": this.reqGenIDs,
                    "loginId": this.userData.userId,
                    "moduleTypeId": "10"
                  }
                  this.service.postService(this.apiConstant.workFlowCaf2, flowObj).subscribe((res: any) => {
                    
                    if (res.flag == 200) {
                      console.log("success WorkFlow");
                    }
                  })
                }
              } else {
                alert("your data is not save")
              }
            }
            this.getViewData(this.reqGenIDs)
          },
          (error) => {
            this.dialogRef.closeAll()
            console.log(error);
            console.log('error.message', error.message);
            this.disable = false;
          }
        );
      }
      else{
        this.service.postCSD(this.request).subscribe(
          (res: any) => {
            if(this.getModuleId() === "9"){
              this.generateDateSlotForCompletion(this.reqGenIDs)
            }else if(this.getModuleId() === "13"){
              console.warn('additon alterarion mode id of 13');
               var flowObj = {
                    "buildingPlanReqDetailGenId": this.reqGenIDs,
                    "loginId": this.userData.userId,
                    "moduleTypeId": "13"
                  }
                  this.service.postService(this.apiConstant.workFlowCaf2, flowObj).subscribe((res: any) => {
                    
                    if (res.flag == 200) {
                      console.log("success WorkFlow");
                    }
                  })
            }
            if (res.message == 300) {
              this.disable = true
              console.log('res----,', res);
              if (res.error == null) {
                this.next.emit(true)
                this.isFormValid.emit(true);
                this.VIEW_DATA = this.request.commonConfirmDocument;
                this.OTHER_FILE = this.VIEW_DATA.filter((obj: any) => {
                  return obj.displayOrder === 0
                })
                this.dialogRef.closeAll()
                this.spinerLoader = false
                if (this.getModuleId() === "8") {
                  var flowObj = {
                    "buildingPlanReqDetailGenId": this.reqGenIDs,
                    "loginId": this.userData.userId,
                    "moduleTypeId": "8"
                  }
                  this.service.postService(this.apiConstant.workFlowCaf2, flowObj).subscribe((res: any) => {
                    
                    if (res.flag == 200) {
                      console.log("success WorkFlow");
                    }
                  })
                }
              } else {
                alert("your data is not save")
              }
            }
            this.getViewData(this.reqGenIDs)
          },
          (error) => {
            this.dialogRef.closeAll()
            console.log(error);
            console.log('error.message', error.message);
            this.disable = false;
          }
        );
      }
    }
  }


  generateDateSlotForCompletion(genID:any){
    let genId='/'+genID;
    this.service.postService(this.apiConstant.completionCertificate.generateDateSlotForCompletion+genId,'').subscribe((res: any) => {
      console.log("generateDateSlotForCompletion", res);
      
    })
  }

  buildOtherDocForm() {
    this.otherDocForm = this.fb.group({
      otherPlan: this.fb.array([
        this.addmoreLayoutPlanDocument()
      ]),
    });
  }
  plotAreaGreaterThan750() {
    const plotArea =this.plotArea;
    // const plotArea =600;
    console.log("plotArea > 750",plotArea > 750)
    return plotArea > 750;
  }
  createForm(controls: any) {
    console.log("controls", controls)
    const professionalIndemnityObject = controls.find((obj: { description: string; }) => obj.description === "Professional indemnity insurances");
    if (professionalIndemnityObject && this.plotAreaGreaterThan750()) {
      professionalIndemnityObject.validators.required = true;
    }
    const newJsonData = [...controls];
    console.log("newJsonData", newJsonData);
    for (const control of newJsonData) {
      this.FINAL_DATA.push({
        ...DUMMY_DATA,
        createdBy: this.userData?.mcdApplicationUser?.biometricId,
        updatedBy: this.userData?.mcdApplicationUser?.biometricId,
        displayOrder: control.displayOrder,
        saralTermsAndConditionsId: control.saralTermsConditionId || '',
        obpTermsAndConditionsId: control.obpTermsAndConditionsId || '',
        subType: control.subType,
      });
      const validatorsToAdd = [];
      for (const [key, value] of Object.entries(control.validators)) {

        switch (key) {
          case 'min':
            validatorsToAdd.push(Validators.min(Number(value)));
            break;
          case 'max':
            validatorsToAdd.push(Validators.max(Number(value)));
            break;
          case 'required':
            if (value) {

              validatorsToAdd.push(Validators.required);
            }
            break;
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
        control.name,
        this.fb.control(control.value, validatorsToAdd)
      );
    }
  }




  get otherPlan(): FormArray {
    return this.otherDocForm.get('otherPlan') as FormArray;
  }
  getLength(): FormArray {
    return (this.otherDocForm.get('otherPlan') as FormArray);
  }
  addmoreOtherDocument() {
    if (this.otherFilesCounter == 10) {
      return;
    }
    (this.otherDocForm.get(['otherPlan']) as FormArray).push(this.addmoreLayoutPlanDocument())
    console.log(this.otherDocForm.value);

  }
  removemoreOtherDocument(data: any) {
    this.otherFilesCounter -= 1;
    this.otherPlan.removeAt(data);
  }


  fileDownload(i: number, formNames: any, data: any) {

    if (data == 'otherPlan') {
      console.log("other file", formNames.value['otherPlan'][i])
      var a = document.createElement('a');
      a.href = `data:application/${'PDF'};base64,` + formNames.value['otherPlan'][i].docByteStream;
      a.download = `${data}`;
      a.click();
    }
    else {
      console.log(formNames)
      var a = document.createElement('a');
      a.href = formNames.value[data];
      a.download = `${data}`;
      a.click();
    }
  }
  // removebuttonValidation:boolean=true
  removeDownload(i: number, formName: any, formControlName: any, docName: any, docByteStream: any, docFileName: any, docUUID: any) {
    console.log("formControlName", formControlName)
    let jsonData = {
      docContentType: formControlName,
      docName: docName,
      docByteStream: docByteStream,
      docFileName: docFileName,
      docUUID: docUUID,
      docId: "string",
      errorCode: "string",
      buildingPlanReqDetailGenId: this.reqGenIDs
    }


    let confirmation = confirm("do you want to delete file")
    if (confirmation) {
      if (formControlName != 'otherPlan') {
        this.service.postService(API_PATH.Plinth.byteStreamToUuidRemove, jsonData).subscribe((res: any) => {
          console.log("remove upload file status", res);

          formName.get([formControlName]).reset();
          const fileInput: HTMLInputElement | any = document.getElementById(`${formControlName}`);
          if (fileInput) {
            fileInput.value = '';
          }
          (formName.get([formControlName])).patchValue({
            docName: '',
            docFileName: '',
            docContentType: '',
            docUUID: '',
          });
        })
      } else {
        this.service.postService(API_PATH.Plinth.byteStreamToUuidRemove, jsonData).subscribe((res: any) => {

          (formName.get([formControlName]) as FormArray).at(i).reset()
          const fileInput: HTMLInputElement | any = document.getElementById(`inputGroupFile3+${i}`);
          console.log('fileInput', fileInput)
          if (fileInput) {
            fileInput.value = '';
          }
          (formName.get([formControlName]) as FormArray).at(i).patchValue({
            docName: '',
            docFileName: '',
            docContentType: '',
            docUUID: '',
          })
        });



      }
    }
    console.log(i)
    console.log(formName)
    console.log(formControlName)
  }


  addmoreLayoutPlanDocument() {
    return (
      this.fb.group({
        createdBy: this.userData?.mcdApplicationUser?.biometricId,
        updatedBy: this.userData?.mcdApplicationUser?.biometricId,
        docName: '',
        docContentType: 'pdf',
        docFileName: '',
        docUUID: '',
        subType: 'Other',
        otherDocumentDescription: ""
      })
    );
  }

  getJSON() {
    // revise
    if (this.currentURL.includes('revise')){
      this.TITLE = "Revised Sanction Document"
      return REVISED
    }
    // completion
    if (this.currentURL.includes('completion')) {
      this.TITLE = "completion Sanction Document"
      return COMPLETION
    }
     // Rejection Reapply-
     if (this.currentURL.includes("rejection-reapply")) {
      this.TITLE = "Rejection Re-apply Sanction Document"
      return REJECTIONREAPPLY
    } 
    // if (this.currentURL.includes('revise')) {
    //   this.TITLE = "Revised Sanction Document"
    //   return COMPLETION
    // }
    if (this.currentURL.includes('Revised')) {
      this.TITLE = "Revised Saral Document"
      return SCD
    }
    if (this.currentURL.includes("saralBuildingPlan")) {
      this.TITLE = "Select View Confirm Document";
      return SCD;
    }
    else if (this.currentURL.includes("upto500BuildingPlan")) {
      this.TITLE = "Upto 500 Document";
      return UT500;
    } else if (this.currentURL.includes("sanctionBuildingPlan")) {
      this.TITLE = 'Santion Document';
      return SSVC;
    }
    // this.TITLE = "Select View Confirm Document"
    // this.PAGE = "form"
    this.TITLE = "Santion Document";
    return SSVC;
  }


  func(s: any, h: any) {
    return s.subType === h;
  }
  downloadFile(name: string, uuid: string) {    
    const request = {
      "docUUID": uuid
    }

    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);

      var a = document.createElement("a");
      a.href = "data:application/pdf;base64," + res?.data?.docByteStream
      a.download = name + ".pdf"
      a.click();
    })


  }
  backButton() {
    this.location.back();
  }



}
