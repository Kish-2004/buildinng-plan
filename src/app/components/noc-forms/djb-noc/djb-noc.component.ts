import { Component, } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { DatePipe } from '@angular/common'
import { Location } from '@angular/common'
@Component({
  selector: 'app-djb-noc',
  templateUrl: './djb-noc.component.html',
  styleUrls: ['./djb-noc.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class DjbNOCComponent  {
 
  djbNocForm!: FormGroup;
  requestId: any;
  reqGenID: any;
  spinerLoader!: boolean;
  public FINAL_DATA: any = {};
  public selectedIndex = 0;
  apiConstant = API_PATH;
  FINAL_FORM!: FormGroup;
  userDetails: any;
  fileNotFound: boolean[][] = new Array(6).fill([]).map(() => new Array(20).fill(false));
  fileTypeValidate: boolean[][] = new Array(6).fill([]).map(() => new Array(20).fill(false));
  filenoname: boolean[][] = new Array(6).fill([]).map(() => new Array(20).fill(false));
  fileSizeValidate: boolean[][] = new Array(6).fill([]).map(() => new Array(20).fill(false));
  formuuid: string[][] = new Array(6).fill([]).map(() => new Array(20).fill(''));
  formdocFileName: string[][] = new Array(6).fill([]).map(() => new Array(20).fill(''));

 
  isReferBack: string = ''
  ALLDATA: any = {}
  documentForm() {
    return this.fb.array([
      this.fb.group({
       // docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
       // docName: this.fb.control('', this.valiReq()),
      }),])
  }
  valiReqNum() {
   // Validators.pattern(/^[0-9]{2,3}\.[0-9]{0,4}[1-9][0-9]{4,7}$/),
  //  Validators.pattern('\\?\\d*\\.?\\d{1,3}')
    return [Validators.required,Validators.pattern(/^[1-8]\d*(?:\.\d{1,3})?$/)]
  }
  valiReq() {
    return [Validators.required]
  }
  getListValues(form: any, arrList: any): FormArray {
    // console.log((form?.get([arrList]) as FormArray).value);
    return form?.get([arrList]) as FormArray;

  }

  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public datepipe: DatePipe,
    private location: Location
  ) {
    let userData: any = localStorage.getItem('userData');
    this.userDetails = JSON.parse(userData).mcdApplicationUser.biometricId;
  }


  ngOnInit(): void {
    //console.log(this.apiConstant.Noc.saveFormRailwayNoc);
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;
    this.isReferBack = queryParams.params.referBack
    //this.buildFinalForm();
    this.builDjbNocForm();
  }
  // Validators.pattern('^[a-zA-Z \-\']+')

  builDjbNocForm() {
    this.djbNocForm = new FormGroup({
      layoutPlanList: this.documentForm(),
      buildingFloorPlanList: this.documentForm(),
      sitePlanList: this.documentForm(),
      keyPlanList: this.documentForm(),
      waterDemand: this.fb.control("",this.valiReqNum()),
      hydraulicCalculationList: this.documentForm(),
      otherDocumentList: this.documentForm(),
    });
  }

  nextStep() {
    if (this.selectedIndex < 3) {
      this.selectedIndex = this.selectedIndex + 1;
    }
  }

  preStep() {
    if (this.selectedIndex > 0) {
      this.selectedIndex = this.selectedIndex - 1;
    }
  }

  addMoreDocument(formName: any, inputList: string) {
    (formName.get([inputList]) as FormArray).push(this.fb.group({
      docFileName: this.fb.control('', this.valiReq()),
      docByteStream: this.fb.control('', this.valiReq()),
    }))
  }
  removeDocument(formName: any, inputList: string, index: number, formIndex:number, name:string) {
    this.removeDocumentCall(formName,inputList,name,formIndex,index);
    (formName.get([inputList]) as FormArray).removeAt(index)
  }

  uploadDocuments(event:any, form: any, inputList: string, index: number = 0, formIndex : number = 0, name:string="") {
    this.fileTypeValidate[formIndex][index] = false;
    this.filenoname[formIndex][index]=false
    this.fileSizeValidate[formIndex][index] = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileNotFound[formIndex][index] = true;
      console.log('file not present');
      return;
    }
    // console.log(fileData.name);
    // console.log(fileData.name.split(/\.(?=[^\.]+$)/)[1]);
    const typ=fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1]
    if (typ != 'pdf' && typ != 'dwg') {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate[formIndex][index]  = true;
      console.log('Please re-check type');
      return;
    }

    if (fileData.size > 5242880) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileSizeValidate[formIndex][index]= true;
      console.log('Please re-check file');
      return;
    }
    if (!form.value[inputList][index].docFileName) {
      console.log('Please Enter a name',form.value[inputList][index].docFileName);
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.filenoname[formIndex][index]= true;
      return;
    }
    
//First Removeing previous copy
   if(this.formuuid[formIndex][index])
      this.removeDocumentCall(form,inputList,name,formIndex,index)

//Now adding new copy
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      //this.oldfile=form.value[inputList][index].docFileName
      inputValue = event.target.result;
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        docByteStream: event.target.result.split(',')[1],
        docName: "djb",
        docContentType: (form.value[inputList][index].docContentType=="")?'pdf':form.value[inputList][index].docContentType,
      })
      
      const dataSave={...form.value[inputList][index],createdBy: this.userDetails,
        buildingPlanReqDetailGenId:this.reqGenID.toString(),
        docName:name,
        docId:null,
        docUuId:null,
       // nocDocType:form.value[inputList][index].docContentType,
        docContentType:'PDF'//typ.toUpperCase()
      }
      this.saveDoc(dataSave,formIndex,index)
      console.log(form.value[inputList])
    };
  }
  removeDocumentCall(formName: any, inputList: string,name:string,formIndex:number, index: number)
  {
    const dataRemove={...formName.value[inputList][index],createdBy: this.userDetails,
      buildingPlanReqDetailGenId:this.reqGenID,
      docId:null,
      docByteStream:"",//(formName.value[inputList][index].docByteStream==null)?'':formName.value[inputList][index].docByteStream,
      docUuId:this.formuuid[formIndex][index],
      docFileName:this.formdocFileName[formIndex][index],
      docName:name,
      docContentType:'PDF'
    }
    this.rmvDocument(dataRemove)
  }
  downloadFile(name: any, extension: any) {
    let localPath = "assets/download/Djb";
    let fileName = name + "." + extension;
    let fileUrl = localPath + "/" + fileName;
    let link = document.createElement("a");
    link.download = fileName;
    link.href = fileUrl;
    link.click();
    //console.log(link);
  }

  djbNocFormSubmit(){
   // console.log("Third", this.railwayFormThree.value);
    if (this.djbNocForm.invalid) {
      console.log(this.djbNocForm)
     // this.fileNotFound = true;
      return;
    }
    else {
      this.ALLDATA.createdBy=this.userDetails
      this.ALLDATA.buildingPlanReqDetailGenId=parseInt(this.reqGenID)
      this.ALLDATA.waterCapacity = this.djbNocForm.value.waterDemand.toString();
      console.log(this.ALLDATA)
      this.saveDocument( );
    }
  }

//TBD--------------------------------------
  saveDocument() {
    this.spinerLoader = true;
    this.djbNocForm.disable();
    console.log("queryParams", this.ALLDATA)       
    this.service
    .postService(this.apiConstant.Noc.saveFormDjbNoc, this.ALLDATA)
    .subscribe((data: any) => {
      console.log(data, this.apiConstant.Noc.saveFormDjbNoc);
      const request = {
        "buildingPlanReqDetailGenId": this.reqGenID,
        "buildingPlanReqDetailId": this.requestId,
        djb: 'Y'
      }
      this.service.postService(API_PATH.postNocStatus, request).subscribe((res: any) => {
        console.log("succepostNocStatuspostNocStatusss", res);
        this.spinerLoader = false;
        if(this.isReferBack!='' || this.isReferBack!=null || this.isReferBack!=undefined){
          this.backButton()
        }else{            
          this.router.navigate(['../../saralSanction'], {
            relativeTo: this.activatedRoute,
            queryParams: {
              reqGenID: this.reqGenID,
              reqId: this.requestId
            }
          })
        }

      })
    });

  }

  backButton() {
    this.location.back();
  }
  saveDoc(DATA:any,formIndex:number,index:number){
    console.log(DATA)
    this.service
      .postService(this.apiConstant.djb.saveDocument, DATA)//data must be in required format
      .subscribe(
        (data:any)=>{
          console.log(data, this.apiConstant.djb.saveDocument);
          this.formuuid[formIndex][index]=data.data.docUuId
          this.formdocFileName[formIndex][index]=data.data.docFileName
        }
      )
  }
  rmvDocument(DATA:any){
    console.log(DATA)
    this.service
      .postService(this.apiConstant.djb.removeDocument, DATA)//data must be in required format
      .subscribe(
        (data:any)=>{
          console.log(data, this.apiConstant.djb.removeDocument);
        }
      )
  }
}

