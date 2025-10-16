import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { LoadingPopupComponent } from '../../common-components/loading-popup/loading-popup.component';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-addition-refer-scd',
  templateUrl: './addition-refer-scd.component.html',
  styleUrls: ['./addition-refer-scd.component.scss']
})
export class AdditionReferScdComponent implements OnInit {
  userData: any;
  tempFilterData: any;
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
  ];
  STATUS = '';
  GEN_ID: any = '';
  REQ_GEN_ID = '';
  public VIEW_DATA: any = [];
  public OTHER_FILE: any = [];
  public request: any = {
    buildingPlanReqDetailGenId: '',
    moduleTypeId: "13",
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
  spinerLoader: boolean = false;

  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private dialogRef: MatDialog
  ) {
    this.currentURL = this.router.url;
  }

  ngOnInit(): void {
    const queryParams: any = this.route.snapshot.queryParamMap;
    const reqGenID = queryParams.params.reqGenID;
    this.REQ_GEN_ID = reqGenID;

    this.FORM_TYPE = "Addition Alteration";
    this.TITLE = "Addition Alteration Document";

    const viewData = {
      buildingPlanReqDetailGenId: reqGenID,
      moduleTypeId: '13'
    };

    this.spinerLoader = true; // Show spinner while loading
    this.service.postViewSCD(viewData).subscribe({
      next: (res: any) => {
        const remarksArray = [...new Set(res.map((obj: any) => obj.deptConfirmation))];
        console.warn("remarksArray========>>>>>>>>>>>", res);

        this.VIEW_DATA = res;
        this.jsonFormData = res; // Assign API response to jsonFormData
        this.tempFilterData = this.VIEW_DATA.filter((obj: { deptConfirmation: string; }) => obj.deptConfirmation === 'D' || obj.deptConfirmation === 'M').length;
        console.log("tempFilterData", this.tempFilterData);
        console.log("VIEW_DATA", this.VIEW_DATA);

        if (res.length != 0) {
          this.OTHER_FILE = this.VIEW_DATA.filter((obj: any) => {
            return obj.displayOrder === 0;
          });
        }
        this.addOtherDocs(this.OTHER_FILE);
        this.VIEW_DATA = this.VIEW_DATA.filter((obj: any) => {
          return obj.displayOrder != 0;
        });

        // Sort jsonFormData and VIEW_DATA by displayOrder
        this.jsonFormData.sort((a: any, b: any) => a.displayOrder - b.displayOrder);
        this.VIEW_DATA.sort((a: any, b: any) => a.displayOrder - b.displayOrder);

        console.log("this.VIEW_DATA", this.VIEW_DATA);

        // Initialize form after jsonFormData is populated
        this.userData = JSON.parse(localStorage.getItem('userData') || "{}");
        this.buildForm();
        this.createForm(this.jsonFormData);

        for (let i = 0; i < this.VIEW_DATA.length; i++) {
          this.disableField(i, this.VIEW_DATA[i]?.docUUID, this.VIEW_DATA[i]?.deptConfirmation, this.VIEW_DATA[i]?.deptRemark);
        }
        for (let i = 0; i < this.OTHER_FILE.length; i++) {
          this.disableFieldOther(i, this.OTHER_FILE[i]?.docUUID, this.OTHER_FILE[i]?.deptConfirmation, this.OTHER_FILE[i]?.deptRemark);
        }

        this.SUB_TYPES = [...new Set(this.jsonFormData.map((obj: any) => obj.subType))];
        console.log("SUB_TYPES", this.SUB_TYPES);

        this.dialogRef.closeAll();
        this.spinerLoader = false; // Hide spinner after loading

        console.warn("jsonFormData",this.jsonFormData);
      },
      error: (err) => {
        console.error('postViewSCD API Error:', err);
        this.spinerLoader = false;
        // Optionally show an error message to the user
      }
    });

    const request = {
      buildingPlanReqDetailGenId: reqGenID
    };
    this.service.postService(API_PATH.getStatus, request).subscribe({
      next: (res: any) => {
        this.STATUS = res.statusId;
        console.log("STATUS", this.STATUS);
      },
      error: (err) => {
        console.error('getStatus API Error:', err);
      }
    });

    this.request.buildingPlanReqDetailGenId = Number(reqGenID);
  }

  checkFileType(event: any, extensions = ['pdf', 'PDF']) {
    const fileData = event.target.files[0];
    if (!fileData) return false;
    const ext = fileData.name.split('.').slice(-1)[0];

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

  uploadFile(event: any, index: number, formName: any) {
    const file = (this.myForm.get([formName]) as FormArray).at(index);
    console.log('formName', file);

    if (!this.checkFileType(event)) {
      event.target.value = "";
      file.patchValue({
        docByteStream: '',
        docFileName: '',
        docName: '',
      });
      return;
    }
    const reader = new FileReader();
    const fileData = event.target.files[0];
    reader.readAsDataURL(fileData);
    reader.onload = (event: any) => {
      const inputValue = event.target.result;
      file.patchValue({
        docByteStream: inputValue.split(",")[1],
        docFileName: fileData.name,
        docName: fileData.name.split('.')[0],
      });
    };
    console.log("file", file);
    console.log("fileData", fileData);
    console.log("reader", file);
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
      "moduleTypeId": '13',
      "commonConfirmDocument": this.fb.array([]),
      "otherPlanDocumentDetails": this.fb.array([]),
    })
  }

  get otherPlan(): FormArray {
    return this.otherDocForm.get('otherPlan') as FormArray;
  }

  getLength(): FormArray {
    return (this.otherDocForm.get('otherPlan') as FormArray);
  }

  fileDownload(i: number) {
    const a = document.createElement('a');
    a.href = this.otherDocForm.value.otherPlan[i].docUUID;
    a.download = `${this.otherDocForm.value.otherPlan[i].docFileName}.${this.otherDocForm.value.otherPlan[i].docContentType}`;
    a.click();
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
    if (event.value === 'V') {
      formArray.at(index).get(['deptRemark'])?.clearValidators();
    } else {
      formArray.at(index).get(['deptRemark'])?.setValidators([Validators.required, Validators.maxLength(1000)]);
    }
    formArray.at(index).get(['deptRemark'])?.updateValueAndValidity();
    console.log(formArray.at(index).get(['deptRemark']));
  }

 submitForm() {
    console.warn("helloform", this.myForm)
    let payload=this.myForm.getRawValue();
    payload.commonConfirmDocument=payload.commonConfirmDocument.concat(payload.otherPlanDocumentDetails);
    delete payload.otherPlanDocumentDetails;
    console.warn("helloform", payload)
    
    if (!this.myForm.valid) {
      return
    }
    console.warn("payload", payload);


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
    file.patchValue({
      deptConfirmation: confirmation,
      deptRemark: deptRemark,
      docUUID: docUUID
    });
    if (confirmation !== 'V') {
      file.patchValue({
        docUUID: ''
      });
    }
    file.disable();
    if (confirmation !== 'V') {
      file.get(['docByteStream'])?.enable();
    }

    if (!docUUID) {
      file.patchValue({
        deptConfirmation: 'V'
      });
      file.clearValidators();
      console.log(index);
      file.disable();
      if (confirmation !== 'V') {
        file.enable();
      }
    }
  }

  disableFieldOther(index: number, docUUID: string, confirmation: string, deptRemark: string) {
    const file = (this.myForm.get(['otherPlanDocumentDetails']) as FormArray).at(index);
    file.patchValue({
      deptConfirmation: confirmation,
      deptRemark: deptRemark,
      docUUID: docUUID
    });
    if (confirmation !== 'V') {
      file.patchValue({
        docUUID: ''
      });
    }
    file.disable();
    if (confirmation !== 'V') {
      file.get(['docByteStream'])?.enable();
    }

    if (!docUUID) {
      file.patchValue({
        deptConfirmation: 'V'
      });
      file.clearValidators();
      console.log(index);
      file.disable();
      if (confirmation !== 'V') {
        file.enable();
      }
    }
  }

  addOtherDocs(otherFiles: any) {
    console.log('otherFiles::', otherFiles);
    const formArray = (this.myForm.get(['otherPlanDocumentDetails']) as FormArray);
    for (let i = 0; i < otherFiles.length; i++) {
      formArray.push(this.fb.group({
        createdBy: this.userData?.mcdApplicationUser?.loginId,
        obpTermsAndConditionsId: 0,
        subType: 'oTHER',
        deptRemark: this.fb.control(otherFiles[i].deptRemark, [Validators.required, Validators.maxLength(3000)]),
        deptConfirmation: this.fb.control(otherFiles[i].deptConfirmation, [Validators.required]),
        docByteStream: this.fb.control("", [Validators.required]),
        otherDocumentDescription: otherFiles[i].description,
        docName: this.fb.control("", [Validators.required]),
        docFileName: this.fb.control("", [Validators.required]),
      }));
    }
  }

  func(s: any, h: any): boolean {
    return s.subType === h;
  }
}