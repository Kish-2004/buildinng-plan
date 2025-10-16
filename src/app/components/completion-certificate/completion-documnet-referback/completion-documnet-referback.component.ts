import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Location } from "@angular/common";
import { McdService } from 'src/app/services/mcd.service';
import { ActivatedRoute, Router } from '@angular/router';
import { COMPLETION, REVISED } from '../../../CONSTANTS/select-confirm-document-JSON';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { MatDialog } from '@angular/material/dialog'
import { LoadingPopupComponent } from '../../common-components/loading-popup/loading-popup.component';

@Component({
  selector: 'app-completion-documnet-referback',
  templateUrl: './completion-documnet-referback.component.html',
  styleUrls: ['./completion-documnet-referback.component.scss']
})
export class CompletionDocumnetReferbackComponent {

    userData: any;
    tempFilterData:any;
    DEPT_OPTIONS = [
      {
        name: "Document Required",
        id: "D"
      },
      {
        name: "Modification Required",
        id: "M"
      },
      {
        name: "Verified",
        id: "V"
      },
      {
        name: "Processing",
        id: "N"
      },
    ]
    STATUS = '';
    GEN_ID: any = ''
    REQ_GEN_ID = ''
    public VIEW_DATA: any = [];
    public OTHER_FILE: any = [];
    public request: any = {
      buildingPlanReqDetailGenId: '',
      moduleTypeId: "",
      commonConfirmDocument: [],
    };
    public FORM_TYPE = "";
    public PAGE = "";
    public TITLE = "";
    public SUB_TYPES: any = [];
    public otherDocForm: FormGroup = this.fb.group({});
    public FINAL_DATA: any = [];
    public jsonFormData: any = [];
    public myForm: FormGroup = this.fb.group({});
    public currentURL = "";
    public submit = false;
    spinerLoader:boolean=false;
    constructor(private location: Location, private service: McdService, private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private dialogRef: MatDialog) {
  
      this.currentURL = this.router.url;
    }
  
    getModuleId(): string {
      return "9"
    }
  
  
    ngOnInit(): void {
      // this.spinerLoader=true;
      this.dialogRef.open(LoadingPopupComponent)
      const queryParams: any = this.route.snapshot.queryParamMap;
  
      const reqGenID = queryParams.params.reqGenID;
      this.REQ_GEN_ID = reqGenID;
      this.FORM_TYPE = this.router.url.split("/").pop() || "";
      var viewData = {
        "buildingPlanReqDetailGenId": reqGenID,
        "moduleTypeId": this.getModuleId()
      }
      this.request.moduleTypeId = this.getModuleId();
      this.service.postViewSCD(viewData).subscribe((res: any) => {
        const remarksArray = [...new Set(res.map((obj: any) => obj.deptConfirmation))]
        console.log("remarksArray========>>>>>>>>>>>", res);
        
        this.VIEW_DATA = res;
        this.tempFilterData = this.VIEW_DATA.filter((obj: { deptConfirmation: string; }) => obj.deptConfirmation === 'D' || obj.deptConfirmation === 'M').length;
        console.log("tempFilterData", this.tempFilterData)
        console.log("", this.VIEW_DATA)
        if (res.length != 0) {
          this.OTHER_FILE = this.VIEW_DATA.filter((obj: any) => {
            return obj.displayOrder === 0
          })
        }
        this.addOtherDocs(this.OTHER_FILE)
        this.VIEW_DATA = this.VIEW_DATA.filter((obj: any) => {
          return obj.displayOrder != 0
        })
        this.VIEW_DATA.sort(function (a: any, b: any) {
          var keyA = new Date(a.displayOrder),
            keyB = new Date(b.displayOrder);
          if (keyA < keyB) return -1;
          if (keyA > keyB) return 1;
          return 0;
        });
        console.log("this.VIEW_DATA", this.VIEW_DATA)
        for (var i = 0; i < this.VIEW_DATA.length; i++) {
          this.disableField(i, this.VIEW_DATA[i]?.docUUID, this.VIEW_DATA[i]?.deptConfirmation, this.VIEW_DATA[i]?.deptRemark)
        }
        for (var i = 0; i < this.OTHER_FILE.length; i++) {
          this.disableFieldOther(i, this.OTHER_FILE[i]?.docUUID, this.OTHER_FILE[i]?.deptConfirmation, this.OTHER_FILE[i]?.deptRemark)
        }
        // console.log("ASdfasdfdsaf", this.myForm.value);
  
        this.dialogRef.closeAll();
  
      })
      const request = {
        "buildingPlanReqDetailGenId": reqGenID
      }
      this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
        this.STATUS = res.statusId;
        console.log(this.STATUS);
  
      })
      this.request.buildingPlanReqDetailGenId = Number(reqGenID);
  
      this.jsonFormData = this.getJSON()
      console.log('jsonFormData', this.jsonFormData);
      this.jsonFormData.sort(function (a: any, b: any) {
        var keyA = new Date(a.displayOrder),
          keyB = new Date(b.displayOrder);
        if (keyA < keyB) return -1;
        if (keyA > keyB) return 1;
        return 0;
      });
      console.log("jsonFormData------------------------------------------------->", this.jsonFormData);
  
      this.SUB_TYPES = [...new Set(this.jsonFormData.map((obj: any) => obj.subType))];
      console.log(this.SUB_TYPES);
  
      this.userData = JSON.parse(localStorage.getItem('userData') || "{}");
  
      this.buildForm()
  
      this.createForm(this.jsonFormData);
      this.spinerLoader=false;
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
    uploadFile(event: any, index: number, formName:any) {
      const file = (this.myForm.get([formName]) as FormArray).at(index);
      console.log('formName', file)
    
  
      if (!this.checkFileType(event)) {
        event.target.value = "";
        file.patchValue({
          docByteStream: '',
          docFileName: '',
          docName: '',
        });
        return
      }
      let reader = new FileReader();
      var fileData = event.target.files[0];
      reader.readAsDataURL(event.target.files[0]);
      var inputValue = ""
      reader.onload = (event: any) => {
        inputValue = event.target.result;
        file.patchValue({
          docByteStream: inputValue.split(",")[1],
          docFileName: fileData.name,
          docName: fileData.name.split('.')[0],
        });
      }
      console.log("file", file)
      console.log("fileData", file)
      console.log("reader", file)
    }
    createForm(controls: any) {
      const formArray = this.myForm.get(['commonConfirmDocument']) as FormArray;
      for (const control of controls) {
  
        formArray.push(this.fb.group({
          "createdBy": this.userData?.mcdApplicationUser?.loginId,
          "obpTermsAndConditionsId": control?.obpTermsAndConditionsId,
          "subType": control?.subType,
          deptRemark: this.fb.control("", [Validators.required, Validators.maxLength(300)]),
          deptConfirmation: this.fb.control("", [Validators.required]),
          docByteStream: this.fb.control("", [Validators.required]),
          docName: this.fb.control("", [Validators.required]),
          docFileName: this.fb.control("", [Validators.required]),
  
        }))
      }
  
    }
  
    buildForm() {
      this.myForm = this.fb.group({
        "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
        "moduleTypeId": this.getModuleId(),
        "commonConfirmDocument": this.fb.array([]),
        "otherPlanDocumentDetails": this.fb.array([]),
      })
    }
  
    // uploadAttechedFilePdfDwg(event: any, count: number) {
    //   if (!event.target.files[0]) {
    //     console.log('file not present');
    //     this.otherDocForm.value.otherPlan[count].docByteStream = '';
    //     this.otherDocForm.value.otherPlan[count].docContentType = '';
    //     this.otherDocForm.value.otherPlan[count].docName = '';
    //     this.otherDocForm.value.otherPlan[count].docFileName = '';
  
    //     return;
    //   }
    //   var fileData = event.target.files[0];
    //   let file = event.target.files[0];
    //   let reader = new FileReader();
    //   reader.readAsDataURL(file);
    //   reader.onload = (event: any) => {
    //     this.otherDocForm.value.otherPlan[count].docByteStream =
    //       event.target.result.split(",")[1];
    //     this.otherDocForm.value.otherPlan[count].docContentType =
    //       fileData.name.split('.')[1];
    //     this.otherDocForm.value.otherPlan[count].docName =
    //       fileData.name.split('.')[0];
    //     this.otherDocForm.value.otherPlan[count].docFileName = fileData.name;
  
    //   };
    // }
  
    get otherPlan(): FormArray {
      return this.otherDocForm.get('otherPlan') as FormArray;
    }
    getLength(): FormArray {
      return (this.otherDocForm.get('otherPlan') as FormArray);
    }
  
  
    fileDownload(i: number) {
      var a = document.createElement('a');
  
      a.href = this.otherDocForm.value.otherPlan[i].docUUID;
      a.download = `${this.otherDocForm.value.otherPlan[i].docFileName}.${this.otherDocForm.value.otherPlan[i].docContentType}`;
      a.click();
    }
  
    getJSON() {
      this.TITLE = "Santion Document";
      return COMPLETION;
    }
  
  
    func(s: any, h: any) {
      return s.subType === h;
    }
  
    getDocByteStream(name: string, docId: string) {
      let docByteStream = {
        docUUID: docId
      }
      this.service.postService(API_PATH.downloadFromUUID, docByteStream).subscribe((res:any) => {
        console.log("downloadFromUUID",res.data.docByteStream)
        this.downloadFile(name, res.data.docByteStream)
      })
    }
    downloadFile(name: string, base64: string) {
      var a = document.createElement("a");
  
      a.href = "data:application/pdf;base64," + base64
      a.download = name + ".pdf"
      a.click();
    }
  
    updateDeptType(event: any, index: number) {
      const formArray = this.myForm.get(['commonConfirmDocument']) as FormArray;
      if (event.value == 'V') {
        formArray.at(index).get(['deptRemark'])?.clearValidators();
      } else {
        formArray.at(index).get(['deptRemark'])?.addValidators([Validators.required, Validators.maxLength(1000)]);
      }
      formArray.at(index).get(['deptRemark'])?.updateValueAndValidity()
      console.log(formArray.at(index).get(['deptRemark']));
  
    }
    submitForm() {
      console.log("helloform", this.myForm)
      let payload=this.myForm.getRawValue();
      payload.commonConfirmDocument=payload.commonConfirmDocument.concat(payload.otherPlanDocumentDetails);
      delete payload.otherPlanDocumentDetails;
      console.log("helloform", payload)
      
      if (!this.myForm.valid) {
        return
      }
      console.log("payload", payload);
  
  
      this.spinerLoader=true;
      this.service.postReferBackSCD(payload).subscribe((res) => {
        console.log("documents verified=-=========> ", res);
        this.router.navigate(['./main'])    
        this.spinerLoader=false;
        this.dialogRef.open(LoadingPopupComponent, { disableClose: true });
      })
  
    }
  
  
    disableField(index: number, docUUID: string, confirmation: string, deptRemark: string) {
      const file = (this.myForm.get(['commonConfirmDocument']) as FormArray).at(index);
      // console.log("desabledField", file)
      file.patchValue({
        deptConfirmation: confirmation,
        deptRemark: deptRemark,
        docUUID: docUUID
      });
      if (confirmation != 'V') {
        file.patchValue({
          docUUID: ''
        });
      }
      file.disable();
      if (confirmation != 'V') {
        file.get(['docByteStream'])?.enable();
      }
  
      if (!docUUID) {
        file.patchValue({
          deptConfirmation: 'V'
        });
        file.clearValidators();
        console.log(index);
  
        file.disable();
        if (confirmation != 'V') {
          file.enable()
        }
      }
    }
    disableFieldOther(index: number, docUUID: string, confirmation: string, deptRemark: string) {
      const file = (this.myForm.get(['otherPlanDocumentDetails']) as FormArray).at(index);
      // console.log("desabledField", file)
      file.patchValue({
        deptConfirmation: confirmation,
        deptRemark: deptRemark,
        docUUID: docUUID
      });
      if (confirmation != 'V') {
        file.patchValue({
          docUUID: ''
        });
      }
      file.disable();
      if (confirmation != 'V') {
        file.get(['docByteStream'])?.enable();
      }
  
      if (!docUUID) {
        file.patchValue({
          deptConfirmation: 'V'
        });
        file.clearValidators();
        console.log(index);
  
        file.disable();
        if (confirmation != 'V') {
          file.enable()
        }
      }
    }
  
    addOtherDocs(otherFiles: any) {
      console.log('otherFiles::',otherFiles);
      const formArray = (this.myForm.get(['otherPlanDocumentDetails']) as FormArray)
      for(let i=0;i<otherFiles.length;i++){
        formArray.push(this.fb.group({
          "createdBy": this.userData?.mcdApplicationUser?.loginId,
          "obpTermsAndConditionsId": 0,
          "subType": 'oTHER',
          deptRemark: this.fb.control(otherFiles[i].deptRemark, [Validators.required, Validators.maxLength(3000)]),
          deptConfirmation: this.fb.control(otherFiles[i].deptConfirmation, [Validators.required]),
          docByteStream: this.fb.control("", [Validators.required]),
          otherDocumentDescription:otherFiles[i].description,
          docName: this.fb.control("", [Validators.required]),
          docFileName: this.fb.control("", [Validators.required]),
        }));
        // console.log("formArray", formArray.at(i).)
        if(otherFiles[i].deptConfirmation!='N'||otherFiles[i].deptConfirmation!='V'){
          // formArray.disable()
          // formArray.at(i).disable()
        }
        // file.patchValue({
        //   deptConfirmation: confirmation,
        //   deptRemark: deptRemark,
        //   docUUID: docUUID
        // });
      }
      // if (!otherFiles.docUUID) {
      //   const control = formArray.at(formArray.length - 1)
      //   control.patchValue({
      //     deptRemark: "",
      //     deptConfirmation: "V"
      //   });
      //   control.clearValidators();
      //   control.disable();
      // }
  
    }
    backButton() {
      this.location.back();
    }
  }