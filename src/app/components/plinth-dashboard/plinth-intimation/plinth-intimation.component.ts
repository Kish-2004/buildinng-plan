import { Component, ViewChild, ElementRef, Renderer2, OnInit, Input } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

import { MatDialog } from '@angular/material/dialog';



@Component({
  selector: 'app-plinth-intimation',
  templateUrl: './plinth-intimation.component.html',
  styleUrls: ['./plinth-intimation.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class PlinthIntimationComponent implements OnInit {
  @Input() riskTypeFromParent: any;
  //@ViewChild('myInput') myInputVariable: any;

  @ViewChild('fileInput') myInputVariable!: ElementRef;
  plinthInsrtionForm!: FormGroup;
  apiConstant = API_PATH;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  responseData: any
  moduleTypes!: any;
  spinerLoader!: boolean;
  reqGenID: any;
  requestId: any;
  ALLDATA: any = {};
  activeUser: any;
  documentType: any = ['Layout', 'Drawing File', 'Smoke Management Drawing', 'Firefighting Drawing (including cross section of water tanks)', 'Other'];
  fileTypeValidate: boolean = false;
  getRiskType!: boolean;
  isDashBoardUser!: boolean;
  // requestId: any = '';
  // reqGenID: any = '';
  constructor(private router: Router,
    private activatedRoute: ActivatedRoute,
    private mcdService: McdService,
    private fb: FormBuilder,
    private renderer: Renderer2,
    private dialogRef: MatDialog) {
    // this.moduleTypes = this.activatedRoute.snapshot.params.status;

    this.activatedRoute.paramMap.subscribe(params => {
      this.moduleTypes = params.get("status")
    })
   // console.log("moduleTypes==============", this.moduleTypes);

    //console.log("workFlowDetail", this.apiConstant.Plinth.workFlowDetail);


  }
  ngOnInit() {
    // Fetching User ID from local storage
    let data: any = JSON.parse(localStorage.getItem('userData') || "{}");
    this.activeUser = data['mcdApplicationUser']['loginId'];
       console.log(this.activeUser);

    // Checking if loginId contains any alphabates then it must not department User
    if(data && data?.jwtToken) {
      this.isDashBoardUser = isNaN(parseFloat(data?.mcdApplicationUser?.biometricId));
      // console.log(this.isDashBoardUser);
    }

    // Getting GenId from url
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;
    // Calling API function 
    this.BuildPlinthControl();
  }
  BuildPlinthControl() {
    this.plinthInsrtionForm = this.fb.group({
      // plinthConeForm: this.documentForm(),
      buildingPlans: this.documentForm(),
      buildingPhotographs: this.documentForm(),
      sanctionPlan: this.documentForm(),
      sanctionLetter: this.documentForm(),
      plinthConeForm: this.documentForm(),
    });
  }



  documentForm() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('',),
        docName: this.fb.control('',),
        docUUID: '',
        doctype: ''
      }),
    ]);
  }

  valiReq() {
    return [Validators.required];
  }
  addMoreDocument(formName: any, inputList: string) {
   // console.log(inputList);
    let array = formName.value[inputList];
   // console.log(array);
    if ((formName.get([inputList]) as FormArray).length === 5) {
      alert("Maximum 5 Building Photographs Can be Upload")
      return;
    }
    if (array[array.length - 1]['docUUID'] !== '') {
      // alert("Can't add more input Without upload last file");
      (formName.get([inputList]) as FormArray).push(
        this.fb.group({
          docContentType: this.fb.control('', this.valiReq()),
          docFileName: this.fb.control('', this.valiReq()),
          docByteStream: this.fb.control('',),
          docName: this.fb.control('',),
          docUUID: '',
          doctype: ''
        })
      );
     // console.log("gsdgdsgdsgsdgds", formName.get([inputList]));
      if (array[array.length - 1]) {
        this.fileNotFound = true;
      }
    }



  }

  removeDocument(inputList: string, index: number) {
    const formArray = this.plinthInsrtionForm.get(inputList) as FormArray;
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
   // console.log('this.plinthInsrtionForm', this.plinthInsrtionForm.value);
  }

  convertByteStreamToUUID(fileData: any, event: any, form: any, inputList: string, index: any, docType: any) {
    let jsonData = {
      docName: "",
      docFileName: fileData.name,
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      buildingPlanReqDetailGenId: this.reqGenID
    }
    // console.log("jsonData", jsonData);
    this.mcdService.postService(this.apiConstant.Plinth.byteStreamToUuid, jsonData).subscribe((res: any) => {
      // console.log("responseData======", res);     
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        "docFileName": res.docFileName,
        "docContentType": res.docContentType,
        "docUUID": res.docUUID,
        "doctype": docType
      })

    });
    // console.log("Heloooooooo",(form.get([inputList]) as FormArray)?.at(index));
  }


  uploadFile(event: any, form: any, inputList: string, index: number = 0, docType: string) {
    //console.log("Name", name);
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      this.fileNotFound = true;
      (form.get([inputList]) as FormArray).at(index).reset('');
      //console.log('file not present');
      return;
    }
    // console.log(fileData.name);
    // console.log(fileData.name.split(/\.(?=[^\.]+$)/)[1]);
    if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf' && fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'PDF') {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate = true;
      this.fileSizeValidate = false;
      //console.log('Please re-check type');
      return;
    }

    if (fileData.size > 5242880) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate = false;
      this.fileSizeValidate = true;
      //console.log('Please re-check file');
      return;
    }
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      // var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      this.convertByteStreamToUUID(fileData, event, form, inputList, index, docType);
    };
  }



  getListValues(form: any, arrList: any): FormArray {
    return form?.get([arrList]) as FormArray;

  }

  downloadFile(name: any, extension: any) {
    //console.log(name);
    let localPath = "assets/download/Plinth";
    let fileName = name + "." + extension;
    let fileUrl = localPath + "/" + fileName;
    let link = document.createElement("a");
    link.download = fileName;
    link.href = fileUrl;
    link.click();
    //console.log(link);
  }

  plinthFoemOneSubmit() {
   // console.log(this.plinthInsrtionForm.value);
    if (this.plinthInsrtionForm.invalid) {
      this.fileNotFound = true;
      return;
    }
    else {
      // console.log(this.plinthInsrtionForm.value);
      this.spinerLoader = true;
      this.ALLDATA.buildingPlanReqGenId = this.reqGenID;
      this.ALLDATA.buildingPlanReqId = this.requestId;
      this.ALLDATA.moduleType = this.moduleTypes;
      this.ALLDATA.appendixDoc = this.plinthInsrtionForm['value']['plinthConeForm'][0];
      this.ALLDATA.plinthLevelDoc = this.plinthInsrtionForm['value']['buildingPlans'][0];
      this.ALLDATA.buildingPhotosDocList = this.plinthInsrtionForm['value']['buildingPhotographs'];
      this.ALLDATA.sactionPlanDoc = this.plinthInsrtionForm['value']['sanctionPlan'][0];
      this.ALLDATA.sanctionLetterDoc = this.plinthInsrtionForm['value']['sanctionLetter'][0];
      //console.log(this.ALLDATA);
      this.saveDocument();
    }

  }


  riskType(data: any) {
   // console.log("RiskTypedata-Plinth-Intimation", data);
    if (data === "Low" || data === "Very Low") {
      this.getRiskType = true;
    }

    if (data === "Moderate" || data === "High") {
      this.getRiskType = false;
    }
    // console.log("getRiskType======123",  this.getRiskType);

  }
  saveDocument() {
    console.log("API-PATH", this.apiConstant.Plinth.plinthSubmit);  
    this.mcdService.postService(this.apiConstant.Plinth.plinthSubmit, this.ALLDATA)
      .subscribe((res: any) => {
        console.log("plinthSubmit", res);
        const apiData = res['data'];
        if (!this.getRiskType) {
         // console.log("this.getRiskType");
          this.workFlowApiCall(apiData);
        }
        this.router.navigate(['/main/dashboard'])
      });
  }

  // resApiData
  workFlowApiCall(res: any) {
    //console.log("API-PATH", this.apiConstant.Plinth.workFlowDetail);
    const request = {
      "buildingPlanReqDetailGenId": String(res['GenID']),
      "moduleTypeId": String(res['ModuleId']),
      "loginId": this.activeUser,
      "buttonActivity": this.isDashBoardUser === true ? "" : "SUBMIT",
      "remark": this.isDashBoardUser === true ? "" : "Form Submitted"
    }
    //console.log("request======", request);
    this.mcdService.postService(this.apiConstant.Plinth.workFlowDetail, request)
      .subscribe((res: any) => {
       // console.log("workFlowDetail-RES", res);
      });
  }



  FileDownload(fileName:string, uuid: string) {
    // console.log("fileName",fileName);
    // console.log("uuid",uuid);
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


  clearForm(event: any, form: any) {
    //form.reset('');

    // console.log("Hello", this.myInputVariable);

    // this.renderer.setProperty(this.myInputVariable.nativeElement, 'value', '');
    // if (this.myInputVariable != undefined && this.myInputVariable.nativeElement.value != '') {
    //   this.myInputVariable.nativeElement.value = ''
    // }
    // form.get('plinthConeForm').reset('');
    // console.log("Hello",form.value);
    // console.log("Hellodgdgd",event.target);
  }

}
