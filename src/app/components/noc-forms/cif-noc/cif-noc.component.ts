
// Bug: API has dd mm ss
//--------------Imports--------------------
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import {Location} from '@angular/common'
import { environment } from 'src/environments/environment';
import {
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  Form,
  FormControl,
  ValidatorFn,
  AbstractControl,
  MaxLengthValidator,
} from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { MatDialog } from '@angular/material/dialog';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { GalleriaThumbnails } from 'primeng/galleria';
import { MatTable } from '@angular/material/table';
import { VERSION } from '@angular/material/core';
import { CustomValidator } from 'src/app/form/formValidators';

//--------------Interfaces--------------------
interface dropdown {
  value: string;
  viewValue: string;
}
@Component({
  selector: 'app-cif-noc',
  templateUrl: './cif-noc.component.html',
  styleUrls: ['./cif-noc.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class CifNOCComponent  implements OnInit {
  //--------------State Variables--------------------
  ////////////////
  form1!: FormGroup;
  form2!: FormGroup;

  selectedPart: any='';
  userDetails: any;

  apermision!: boolean;
  apermisionDoc!: boolean

  public selectedIndex: number = 0;

  ALLDATASTORE: any = {};
  fileData: any;
  fileConvert: any;
  errorMessage: any='';
  showTabs: boolean = true;
  apiConstant = API_PATH;
  hideBackBtn: boolean = true;

  form1disable!:boolean;
  form2disable:boolean=true;

  spinerLoader!: boolean;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  isReferBack:string=''
  //@ViewChild(MatTable) table: MatTable<any>;
  version = VERSION;
  //--------------Data Items--------------------
  ALLDATA: any = {};
  district: any = [
  { value: 'North East Delhi', viewValue: 'North East Delhi' },
  { value: 'North West Delhi', viewValue: 'North West Delhi' },
  { value: 'North Delhi', viewValue: 'North Delhi' },
  { value: 'East Delhi', viewValue: 'East Delhi' },
  { value: 'New Delhi', viewValue: 'New Delhi' },
  { value: 'Central Delhi', viewValue: 'Central Delhi' },
  { value: 'West Delhi', viewValue: 'West Delhi' },
  { value: 'South West Delhi', viewValue: 'South West Delhi' },
  { value: 'South Delhi', viewValue: 'South Delhi' },
  { value: 'Shahdara Delhi', viewValue: 'Shahdara Delhi' },
  { value: 'South East Delhi', viewValue: 'South East Delhi' },
  ];
  // In your component.ts file
documentType: any[] = [
  { isDisabled: false, value: 'Layout', viewValue: 'Layout' },
  { isDisabled: false, value: 'Drawing File', viewValue: 'Drawing File' },
  { isDisabled: false, value: 'Other', viewValue: 'Other' },
];

  //--------------Computation Functions--------------------
  print = (data: any) => {
    //console.log(data);
  };
  countTilln = (N: number) => {
    return Array.from({ length: N }, (_, index) => index);
  };
  requestId: any;
  reqGenID: any;

  public set apermisionSet(v: boolean) {
    this.apermision = v;
  }
  public set apermisionDocSet(v: boolean) {
    this.apermisionDoc = v;
  }


  //-----------------------------------------------------------------------------new

  getListValues(form: any, arrList: any): FormArray {
    // console.log((form?.get([arrList]) as FormArray).value);
    return form?.get([arrList]) as FormArray;

  }
  uploadFile(event:any, form: any, inputList: string, filename:string, index: number) {
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileNotFound = true;
      console.log('file not present');
      return;
    }
    // console.log(fileData.name);
    // console.log(fileData.name.split(/\.(?=[^\.]+$)/)[1]);
    if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf') {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate = true;
      console.log('Please re-check type');
      return;
    }

    if (fileData.size > 5242880) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileSizeValidate = true;
      console.log('Please re-check file');
      return;
    }
//First Removeing previous copy
    if(form.value[inputList][index].docByteStream)
      this.removeDocumentCall(form,inputList,index)

//Now adding new copy
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      inputValue = event.target.result;
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        docByteStream: inputValue.slice(28),
        docFileName: fileData.name,
        docName: filename,
        docContentType: (form.value[inputList][index].docContentType=="")?'pdf':form.value[inputList][index].docContentType,
      })
      const dataSave={...form.value[inputList][index],createdBy: this.userDetails,
        buildingPlanReqDetailGenId:this.reqGenID,
        docId:index,
        docUuId:null,
        nocDocType:form.value[inputList][index].docContentType,
        docContentType:'pdf'
      }
      this.saveDocument(dataSave)
      console.log(form.value[inputList])
    };
/////////
    
  }

  uploadDocumentType(event:any, form: any, inputList: string, filename:string, index: number) {
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileNotFound = true;
      console.log('file not present');
      return;
    }
    // console.log(fileData.name);
    // console.log(fileData.name.split(/\.(?=[^\.]+$)/)[1]);
    if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf' && fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'dwg') {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate = true;
      console.log('Please re-check type');
      return;
    }

    if (fileData.size > 5242880) {
      event.target.value = '';
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileSizeValidate = true;
      console.log('Please re-check file');
      return;
    }
//First Removeing previous copy
    if(form.value[inputList][index].docByteStream)
      this.removeDocumentCall(form,inputList,index)

//Now adding new copy
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    console.log(event.target.result);
    reader.onload = (event: any) => {
      console.log(event);
      inputValue = event.target.result;
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        docByteStream: event.target.result.split(',')[1],
        docFileName: fileData.name,
        docName: filename,
        docContentType: (form.value[inputList][index].docContentType=="")?'pdf':form.value[inputList][index].docContentType,
      })
      const dataSave={...form.value[inputList][index],createdBy: this.userDetails,
        buildingPlanReqDetailGenId:this.reqGenID,
        docId:index,
        docUuId:null,
        nocDocType:form.value[inputList][index].docContentType,
        docContentType:'pdf'
      }
      console.log(dataSave);
      this.saveDocument(dataSave)
      console.log(form.value[inputList])
    };
/////////
    
  }

  fileDownload(fileList: string, i: number) {
    var a = document.createElement('a');
    a.href = `data:application/pdf;base64,${(this.form1.get([fileList]) as FormArray).at(
      i
    ).value.docByteStream}`
    a.download =
      `${(this.form1.get([fileList]) as FormArray).at(i).value.docName
      }.pdf` || 'unnamed.pdf';
    a.click();
  }
  addMoreDocument(formName: any, inputList: string) {
    this.errorMessage="";
    (formName.get([inputList]) as FormArray).push(
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
      })
    );
  }

  addMoreDocumentempty(formName: any, inputList: string) {
    (formName.get([inputList]) as FormArray).push(
      this.fb.group({
        docContentType: this.fb.control(''),
        docFileName: this.fb.control(''),
        docByteStream: this.fb.control(''),
        docName: this.fb.control(''),
      })
    );
  }
  removeDocumentCall(formName: any, inputList: string, index: number)
  {
    const dataRemove={...formName.value[inputList][index],createdBy: this.userDetails,
      buildingPlanReqDetailGenId:this.reqGenID,
      docId:index,
      docUuId:null,
      nocDocType:formName.value[inputList][index].docContentType,
      docContentType:'pdf'
    }
    this.rmvDocument(dataRemove)

  }
  removeDocument(formName: any, inputList: string, index: number) {
    if(formName.value[inputList][index].docByteStream)
      this.removeDocumentCall(formName,inputList,index)
    console.log('this.FINAL_FORM ', formName.value);
    (formName.get([inputList]) as FormArray).removeAt(index);
    this.disabledOption();

  }
  openfile(file: any) {
    const url = window.URL.createObjectURL(file);
    window.open(url, '__blank');
    //window.open(, '_blank');
  }
  onTabChanged = (event: any) => {
    // console.log(event);
  };

  //---------------------Constructor-------------------
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private location: Location
  ) {
    let userData: any = localStorage.getItem('userData');
    this.userDetails = JSON.parse(userData).mcdApplicationUser.biometricId;
    // console.log(this.userDetails);

  }
  ngOnInit(): void {
    //console.log(this.apiConstant.Noc.saveFormAaiNoc);
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;
    // this.isReferBack=queryParams.params
    this.isReferBack=queryParams.params.referBack
    // console.log("queryParams", this.isReferBack)
    this.buildForm2();
    //this.buildTncForm();
    this.buildForm1();
  }
  


  //----------------------Build Functions-----------
  buildForm2() {
    this.form2 = new FormGroup({
      remarks: new FormControl('', [
        Validators.required,
        Validators.maxLength(200),
      ]),
      docDetails: this.documentForm(),
    });
  }
  documentForm() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
      }),
    ]);
  }
  documentFormempty() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control(''),
        docFileName: this.fb.control(''),
        docByteStream: this.fb.control(''),
        docName: this.fb.control(''),
      }),
    ]);
  }
  valiReq() {
    return [Validators.required];
  }
  buildForm1() {
    this.form1 = new FormGroup({
      situation: new FormControl('', [Validators.required]),
      policeStation: new FormControl('', [Validators.required]),
      railwayStation: new FormControl('', [Validators.required]),
      district: new FormControl('', [Validators.required]),
      particularsOfPlantsToBeInstalled: this.documentForm(),
      demolishCertificate: this.documentFormempty(),
      vacantPlotCertificate: this.documentFormempty(),
    });
  }

  //validating function
  appdManageValidaors() {

  }
  selectOption(event:any) {
    this.disabledOption();
  }
  disabledOption(){
    // Extract the idProof array from architectureDetailsModel
    const docDetails = this.form2.getRawValue().docDetails;
 
    // Iterate through idProof and update userIdProf based on conditions
    let objectValues:any=[];
    docDetails.filter((item:any)=>{
     // console.log("Iteeeeeeem",item);
      objectValues.push(item.docContentType)
    });
    this.documentType = this.documentType.filter((item:any)=>{
        if(objectValues.includes(item.value)){
        item.isDisabled = true;
      }else{

        item.isDisabled = false;
      }
      return item;
    });
 }
 
  //-------------Submit Functions-----------
  nextStep() {
    if(this.selectedPart === "Part 2"){
      let docTypeOpt:any=[];
      this.documentType.filter((item:any)=>{
        if(item.viewValue !== "Other Document"){
          docTypeOpt.push(item.value);
        }
       return item;
      });
      const docLength= this.documentType.length-1;
      for(let optionValue of this.form2.value.docDetails){
        if(docTypeOpt.includes(optionValue.docContentType) && (this.form2.value.docDetails.length>=docLength)){
          this.errorMessage="";
          if (this.selectedIndex < 2) {
            this.selectedIndex = this.selectedIndex + 1;
          }
        }else if(optionValue.docContentType !== "Other Document" && this.form2.value.docDetails.length==this.documentType.length){
          this.errorMessage="";
          if (this.selectedIndex < 2) {
            this.selectedIndex = this.selectedIndex + 1;
          }
        }else{
          this.errorMessage = "All 'Options' are required instead of 'Other Document'";
        }
      }
    }else{
      if (this.selectedIndex < 2) {
        this.selectedIndex = this.selectedIndex + 1;
      }
    }
    
  }

  preStep() {
    if (this.selectedIndex > 0) {
      this.selectedIndex = this.selectedIndex - 1;
    }
    // console.log(this.selectedIndex);
  }
  backButton() {
    this.location.back();
  }
  form1Submit() {
    if (this.form1.invalid) {
      this.fileNotFound = true;
      return
    }
    const cifformvalue = this.form1.value;
    this.ALLDATA.policeStation = cifformvalue.policeStation;
    this.ALLDATA.district = cifformvalue.district;
    this.ALLDATA.railwayStation = cifformvalue.railwayStation;
    this.ALLDATA.situation = cifformvalue.situation;
    this.ALLDATA.buildingPlanReqDetailGenId = this.reqGenID;
    /*this.ALLDATA.particularsOfPlantsToBeInstalled = cifformvalue.particularsOfPlantsToBeInstalled;

    this.ALLDATA.demolishCertificate = cifformvalue.demolishCertificate;

    this.ALLDATA.vacantPlotCertificate = cifformvalue.vacantPlotCertificate;*/

    this.ALLDATA.createdBy = this.userDetails;
    this.nextStep()
    this.form1.disable();
    this.form2disable=false;
    console.log(this.ALLDATA);
   
  }
  form2Submit(){
    // console.log(this.duacFormFifth.value);
     if (this.form2.invalid) {
       return;
     }  
      this.ALLDATA.remarks = this.form2['value']['remarks'];  
      //this.ALLDATA.docDetails = this.form2['value']['docDetails'];
      // console.log(this.duacFormFifth.value);
       this.nextStep()
       this.form1.disable();
       this.form2.disable();
       this.spinerLoader = true
       console.log(this.ALLDATA);
       this.saveForm()
   }
  // Validation To fill only Numeric Values
  tabChanged(event:any){
    console.log(event);
    this.selectedPart = event.tab.textLabel;
  }
  
  //-------------Service Function-------------------(critical to change)

  saveForm() {
    console.log("queryParams", this.ALLDATA)       
    this.service
      .postService(this.apiConstant.Noc.saveFormCifNoc, this.ALLDATA)//data must be in required format
      .subscribe((data: any) => {
        console.log(data, this.apiConstant.Noc.saveFormCifNoc);
        const request = {
          "buildingPlanReqDetailGenId": this.reqGenID,
          "buildingPlanReqDetailId": this.requestId,
          cif: 'Y'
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
  saveDocument(DATA:any){
    this.service
      .postService(this.apiConstant.cif.saveDocument, DATA)//data must be in required format
      .subscribe(
        (data:any)=>{
          console.log(data, this.apiConstant.Noc.saveFormCifNoc);
        }
      )
  }
  rmvDocument(DATA:any){
    this.service
      .postService(this.apiConstant.cif.removeDocument, DATA)//data must be in required format
      .subscribe(
        (data:any)=>{
          console.log(data, this.apiConstant.Noc.saveFormCifNoc);
        }
      )
  }

  
}


