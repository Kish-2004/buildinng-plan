import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Location } from "@angular/common";
import { McdService } from 'src/app/services/mcd.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { SSVC, REVISED, COMPLETION, REJECTIONREAPPLY } from '../../../CONSTANTS/select-confirm-document-JSON';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { MatDialog } from '@angular/material/dialog'
import { LoadingPopupComponent } from '../../common-components/loading-popup/loading-popup.component';
@Component({
  selector: 'app-select-view-document',
  templateUrl: './select-view-document.component.html',
  styleUrls: ['./select-view-document.component.scss']
})
export class SelectViewDocumentComponent {
  userData: any;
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
  ]
  finalObjArray:any;
  GEN_ID: any = ''
  REQ_GEN_ID = ''

  isPlinthStatus: boolean = false;
  isPlinthOldGenId: any;
  isPlinthData:any
  STATUS: any;
  public VIEW_DATA: any;
  public OTHER_FILE: any = [];
  public request: any = {
    buildingPlanReqDetailGenId: '',
    moduleTypeId: "",
    commonConfirmDocument: [],
  };
  public VIEW = false;
  public FORM_TYPE = "";
  public PAGE = "";
  public TITLE = "";
  public SUB_TYPES: any = [];
  public otherDocForm: FormGroup = this.fb.group({});
  public FINAL_DATA: any = [];
  public jsonFormData: any = [];
  public myForm: FormGroup = this.fb.group({});
  public currentURL = ""
  statusString: any;

  moduleType = ""
  constructor(
    private location: Location,
    private service: McdService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private dialogRef: MatDialog) {

    this.currentURL = this.router.url;
  }

  getModuleId(): string {
    return this.moduleType ? this.moduleType : "4"
  }


  ngOnInit(): void {

    this.router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      window.scrollTo(0, 0)
    });

    // this.dialogRef.open(LoadingPopupComponent)
    const queryParams: any = this.route.snapshot.queryParamMap;
    const reqGenID = queryParams.params.reqGenID;
    this.moduleType = queryParams.params.modID

    this.REQ_GEN_ID = reqGenID;
    this.FORM_TYPE = this.router.url.split("/").pop() || "";
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      this.STATUS = res.statusId;
      this.statusString = res.statusDesc;
      this.isPlinthStatus = this.statusString.includes("Plinth")
      if (this.isPlinthStatus == true) {
        this.getOldGenID(this.REQ_GEN_ID)
      }
      console.log("this.statusString", this.statusString.includes("Plinth"))
      console.log("res-----------", res)
    });
    // this.getOldGenID(this.REQ_GEN_ID)
    setTimeout(() => {
      this.selectConfirmDocumentLoad()
    }, 500);
    

  }
  getOldGenID(reqGenID: any) {
    let request = `?buildingPlanReqDetailGenId=${reqGenID}`
    try {
      this.service.getServe(API_PATH.Plinth.plinthDeviationOldGenID + request).subscribe(
        (res: any) => {
          this.isPlinthOldGenId = res?.data[0].parentBuildingPlanReqDetailGenId
          console.log("getOldGenID0099", this.isPlinthOldGenId)
        }
      );
    } catch (error) {
      this.isPlinthOldGenId = this.REQ_GEN_ID
    }
    
  }
  selectConfirmDocumentLoad(){
    console.log("2335464",`${this.isPlinthStatus==true?this.isPlinthOldGenId:this.REQ_GEN_ID}`)
    var viewData = {
      "buildingPlanReqDetailGenId": `${this.isPlinthStatus==true?this.isPlinthOldGenId:this.REQ_GEN_ID}`,
      "moduleTypeId": this.getModuleId()
    }
    this.request.moduleTypeId = this.getModuleId();
    if( this.request.moduleTypeId == '10'){
      this.service.getRejectionReapplyViewSCD(viewData).subscribe((res: any) => {
        this.VIEW_DATA = res;
        console.log("test", this.VIEW_DATA)
       if (res.length != 0) {
         this.OTHER_FILE = this.VIEW_DATA.filter((obj: any) => {
           return obj.displayOrder === 0
         });
         console.log('this.OTHER_FILE::',this.OTHER_FILE);
       }
       this.createFormWithOtherFile();
       const deptConfirmation: any = [];
       res.forEach((obj: any) => deptConfirmation.push(obj.deptConfirmation))
       this.VIEW = !(deptConfirmation as Array<string>).includes('N')
       for (var i = 0; i < this.VIEW_DATA.length; i++) {
         this.disableField(i, this.VIEW_DATA[i]?.deptConfirmation || '', this.VIEW_DATA[i]?.deptRemark)
       }
       this.dialogRef.closeAll();
     });

    }else{
      this.service.postViewSCD(viewData).subscribe((res: any) => {
        this.VIEW_DATA = res;
       //  this.VIEW_DATA[18].deptConfirmation='V';
        console.log("test", this.VIEW_DATA)
       // this.setFirstName(this.VIEW_DATA)
       if (res.length != 0) {
         this.OTHER_FILE = this.VIEW_DATA.filter((obj: any) => {
           return obj.displayOrder === 0
         });
         console.log('this.OTHER_FILE::',this.OTHER_FILE);
       }
       this.createFormWithOtherFile();
       const deptConfirmation: any = [];
       res.forEach((obj: any) => deptConfirmation.push(obj.deptConfirmation))
       // this.VIEW = res[0].deptConfirmation != 'N'
       this.VIEW = !(deptConfirmation as Array<string>).includes('N')
       // this.VIEW_DATA = this.VIEW_DATA.filter((obj: any) => {
       //   return obj.displayOrder != 0
       // })
       // this.VIEW_DATA.sort(function (a: any, b: any) {
       //   var keyA = new Date(a.displayOrder),
       //     keyB = new Date(b.displayOrder);
       //   if (keyA < keyB) return -1;
       //   if (keyA > keyB) return 1;
       //   return 0;
       // });
       // console.log('this.VIEW_DATA::',this.VIEW_DATA);
       for (var i = 0; i < this.VIEW_DATA.length; i++) {
         this.disableField(i, this.VIEW_DATA[i]?.deptConfirmation || '', this.VIEW_DATA[i]?.deptRemark)
       }
       // this.addOtherFiles(this.OTHER_FILE)
       this.dialogRef.closeAll();
 
     });
    }
  }

 

  createFormWithOtherFile(){
    const queryParams: any = this.route.snapshot.queryParamMap;
    const reqGenID = queryParams.params.reqGenID;
    this.request.buildingPlanReqDetailGenId = Number(reqGenID);

    this.jsonFormData = [...this.getJSON()];
    for(let i=0;i<this.OTHER_FILE.length;i++){
      this.jsonFormData.push({
        "name": this.OTHER_FILE[i].description,
        // "value": "",
        "type": "file",
        // "appType": "New",
        "description": this.OTHER_FILE[i].description,
        // "displayOrder": 18,
        // "isDeleted": "N",
        // "masterType": "C",
        // "mandatory": "Y",
        "formTemplateUid": this.OTHER_FILE[i].docUUID,
        // "moduleTypeId": 4,
        "validators": {
          "required": true,
        },
        "errorText": "",
        "createdBy": this.userData?.mcdApplicationUser?.loginId,
        "obpTermsAndConditionsId": this.OTHER_FILE[i]?.obpTermsAndConditionsId,
        "subType": this.OTHER_FILE[i]?.subType,
        deptRemark:this.OTHER_FILE[i]?.deptRemark ,
        deptConfirmation: this.OTHER_FILE[i]?.deptConfirmation,
        otherDocumentDescription:this.OTHER_FILE[i]?.description
      })
    }
    // console.log('jsonFormData', this.jsonFormData);
    this.jsonFormData.sort(function (a: any, b: any) {
      var keyA = new Date(a.displayOrder),
        keyB = new Date(b.displayOrder);
      if (keyA < keyB) return -1;
      if (keyA > keyB) return 1;
      return 0;
    });
    // console.log("jsonFormData------------------------------------------------->", this.jsonFormData);

    this.SUB_TYPES = [...new Set(this.jsonFormData.map((obj: any) => obj.subType))];
    // console.log("this.SUB_TYPES",this.SUB_TYPES);

    this.userData = JSON.parse(localStorage.getItem('userData') || "{}");

    this.buildForm()

    this.createForm(this.jsonFormData);
    

  }
  setFirstName(data:any) {
    this.myForm.patchValue(
      data
    );
    // console.log("data", data);
    // console.log("data.control", this.myForm.controls);
  }
  createForm(controls: any) {
    console.log("data", this.jsonFormData)
    const formArray = this.myForm.get(['commonConfirmDocument']) as FormArray;
    for (const control of controls) {
      formArray.push(this.fb.group({
        "createdBy": this.userData?.mcdApplicationUser?.loginId,
        "obpTermsAndConditionsId": control?.obpTermsAndConditionsId,
        "otherDocumentDescription": control?.otherDocumentDescription,
        "subType": control?.subType,
        // "docUUID":control?.docUUID,
        deptRemark: this.fb.control("", [Validators.maxLength(300)]),
        deptConfirmation: this.fb.control(""),
        // deptConfirmation: [this.FORM_NAME == 'SARAL' ? 'NO' : 'NO', [Validators.required]],
        // isCornerPlot: [this.FORM_NAME == 'SARAL' ? 'NO' : 'NO', [Validators.required]],
      }))
    }

  }
  addOtherFiles(otherFiles: any) {
    // console.log("otherFilesotherFiles", otherFiles);

    const formArray = this.myForm.get(['commonConfirmDocument']) as FormArray;
    // console.log("control?.subType", formArray)
    for (const control of otherFiles) {
      // console.log("subType---", control)
      formArray.push(this.fb.group({
        "createdBy": this.userData?.mcdApplicationUser?.loginId,
        "obpTermsAndConditionsId": control?.obpTermsAndConditionsId,
        "subType": control?.subType,
        deptRemark: this.fb.control("", [Validators.required, Validators.maxLength(300)]),
        deptConfirmation: this.fb.control("", [Validators.required]),
      }))
    }
    console.log("formArrayformArray", formArray.value);

  }
  buildForm() {
    this.myForm = this.fb.group({
      "buildingPlanReqDetailGenId": `${this.REQ_GEN_ID}`,
      "moduleTypeId": this.getModuleId(),
      "commonConfirmDocument": this.fb.array([])
    })
  }

  uploadAttechedFilePdfDwg(event: any, count: number) {
    if (!event.target.files[0]) {
      // console.log('file not present');
      this.otherDocForm.value.otherPlan[count].docByteStream = '';
      this.otherDocForm.value.otherPlan[count].docContentType = '';
      this.otherDocForm.value.otherPlan[count].docName = '';
      this.otherDocForm.value.otherPlan[count].docFileName = '';

      return;
    }
    var fileData = event.target.files[0];
    let file = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {
      this.otherDocForm.value.otherPlan[count].docByteStream =
        event.target.result.split(",")[1];
      this.otherDocForm.value.otherPlan[count].docContentType =
        fileData.name.split('.')[1];
      this.otherDocForm.value.otherPlan[count].docName =
        fileData.name.split('.')[0];
      this.otherDocForm.value.otherPlan[count].docFileName = fileData.name;

    };
  }

  get otherPlan(): FormArray {
    return this.otherDocForm.get('otherPlan') as FormArray;
  }
  getLength(): FormArray {
    return (this.otherDocForm.get('otherPlan') as FormArray);
  }


  fileDownload(i: number) {
    var a = document.createElement('a');

    a.href = this.otherDocForm.value.otherPlan[i].docByteStream;
    a.download = `${this.otherDocForm.value.otherPlan[i].docFileName}.${this.otherDocForm.value.otherPlan[i].docContentType}`;
    a.click();
  }

  getJSON() {
    if (this.moduleType == "8"){
      this.TITLE = "Revised Sanction Document"
      return REVISED
    }
    if (this.moduleType == "9"){
      this.TITLE = "Completion Select Document"
      return COMPLETION
    }
    if (this.moduleType == "10"){
      this.TITLE = "Rejection Reapply Select Document"
      return REJECTIONREAPPLY
    }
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
      var a = document.createElement("a");
      a.href = "data:application/pdf;base64," + res?.data?.docByteStream
      a.download = name + ".pdf"
      a.click();
    })
  }

  updateDeptType(event: any, index: number) {
    const formArray = this.myForm.get(['commonConfirmDocument']) as FormArray;
    if (event == 'V') {
      formArray.at(index).get(['deptRemark'])?.clearValidators();
    } else {
      formArray.at(index).get(['deptRemark'])?.addValidators([Validators.required, Validators.maxLength(1000)]);
    }
    formArray.at(index).get(['deptRemark'])?.updateValueAndValidity()
  }
  clearValidations(): void {
    console.log('=>',(this.myForm.controls.commonConfirmDocument as FormArray).controls);
    // const controlKeys = (this.myForm.controls.commonConfirmDocument as FormArray).controls;
    // controlKeys.forEach((controlKey,index) => {
    //   const field = (this.myForm.controls.commonConfirmDocument as FormArray).controls[index];
    //   if(field.)
    //   field.clearValidators();
    //   const currentValue = field.value;
    //   field.setValue("fakeValue");
    //   field.setValue(currentValue);
    // });
}
  submitForm() {
    let isRequired=false;
    this.VIEW_DATA.forEach((item:any,index:number) => {
      if(index && item.docUUID){
        if(this.myForm.value.commonConfirmDocument[index].deptConfirmation=='N'){
          this.updateDeptType('',index);
        }
        if(this.myForm.value.commonConfirmDocument[index].deptConfirmation=='N'==true){
          isRequired=true;
        }
      }
    });
    if(this.myForm.invalid || isRequired){
      alert("Please Fill all dropdown")
      return;
    }
    let temparr=this.myForm.value.commonConfirmDocument;
    let finalArray: any[]=[];
    temparr.forEach((obj: any)=>{
      if(obj.deptConfirmation=="N"){
        obj.deptConfirmation="V"
        finalArray.push(obj)
      }else if(obj.deptConfirmation!="N"){        
        finalArray.push(obj)
      }
    })
    let objectData={
      buildingPlanReqDetailGenId:`${this.REQ_GEN_ID}`,
      commonConfirmDocument:finalArray,
      "moduleTypeId": this.getModuleId()
    }
    console.log("oobject", this.myForm)
    
    this.service.postService(API_PATH.verifyDocuments, objectData).subscribe((res) => {
      console.log("documents verified=-=========> ", res);
      this.router.navigate(['../success'], { relativeTo: this.route })
      this.location.replaceState('../success',)
    })
  }

  disableField(index: number, confirmation: string, deptRemark: string) {
    const file = (this.myForm.get(['commonConfirmDocument']) as FormArray).at(index);
    if (this.VIEW == true) {
      file.patchValue({
        deptConfirmation: confirmation,
        deptRemark: deptRemark
      });
      file.disable()
    }
    // if (!base64 || confirmation == 'V') {
    //   file.patchValue({
    //     deptConfirmation: 'V'
    //   });
    // if (confirmation == 'V') {
      // console.log('confirmation::',deptRemark);
      file.patchValue({
        deptConfirmation: confirmation
      });
      file.clearValidators();
      // file.disable();
    // }

  }

  addOtherDocs(otherFiles: any) {
    const formArray = (this.myForm.get(['commonConfirmDocument']) as FormArray)
    formArray.push(this.fb.group({
      "createdBy": this.userData?.mcdApplicationUser?.loginId,
      "obpTermsAndConditionsId": 0,
      "subType": 'Other',
      deptRemark: this.fb.control("", [Validators.required, Validators.maxLength(3000)]),
      deptConfirmation: this.fb.control("", [Validators.required]),
      
    }))
    if (!otherFiles.docUUID) {
      const control = formArray.at(formArray.length - 1)
      control.patchValue({
        deptRemark: "",
        deptConfirmation: "V"
      });
      control.clearValidators();
      control.disable();
    }

  }
  backButton() {
    this.location.back();
  }
}
