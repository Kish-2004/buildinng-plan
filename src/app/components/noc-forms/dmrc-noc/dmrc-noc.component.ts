// Bug: 
//--------------Imports--------------------
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Router, ActivatedRoute} from '@angular/router';
import {Location} from '@angular/common'
import {
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  Form,
  FormControl,
  ValidatorFn,
  AbstractControl,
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

interface table{
  latitudeSs : number;
  longitudeSs :number;
  Elevation :number;
  BuildingHeight :number;
}
interface table2{
  Type : string;
  Name :string;
  View :any;
  file:any;
  Delete :any;
}



@Component({
  selector: 'app-dmrc-noc',
  templateUrl: './dmrc-noc.component.html',
  styleUrls: ['./dmrc-noc.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class DmrcNOCComponent implements OnInit, AfterViewInit {
  //--------------State Variables--------------------
  requestId:any='';
  reqGenID:any='';
  dmrcForm!: FormGroup;
  public selectedIndex: number = 0;
  fileData: any;
  fileConvert: any;
  showTabs: boolean = true;
  apiConstant = API_PATH;
  fileTablecol: string[] = ['type', 'name', 'view', 'delete'];
  spinerLoader!: boolean;
  detailTable!: table[];
  fileTable!: table2[];
  userDetails:any;
  isReferBack:string=''
  //@ViewChild(MatTable) table: MatTable<any>;
  version = VERSION;
  //--------------Data Items--------------------
  ALLDATA: any = {};
  fileNotFound:boolean=false
  fileSizeValidate:boolean= false;
  fileTypeValidate: boolean = false;

  disrict: dropdown[] = [
    { value: 'Central Delhi', viewValue: 'Central Delhi' },
    { value: 'East Delhi', viewValue: 'East Delhi' },
    { value: 'New Delhi', viewValue: 'New Delhi' },
    { value: 'North east Delhi', viewValue: 'North east Delhi' },
    { value: 'North Delhi', viewValue: 'North Delhi' },
    { value: 'North west Delhi', viewValue: 'North west Delhi' },
    { value: '	Shahdara', viewValue: '	Shahdara' },
    { value: 'South Delhi', viewValue: 'South Delhi' },
    { value: 'South east Delhi', viewValue: 'South east Delhi' },
    { value: 'South west Delhi', viewValue: 'South west Delhi' }, 
    { value: 'West Delhi', viewValue: 'West Delhi' },     
  ];

  fileType: dropdown[] = [
    { value: 'Layout', viewValue: 'Layout' },
    { value: 'Drawing file', viewValue: 'Drawing file' },
    { value: 'Other document', viewValue: 'Other document' },
  ];


    //---------------------Constructor-------------------
    constructor(
      private service: McdService,
      private fb: FormBuilder,
      private dialogRef: MatDialog,
      private router: Router,
      private activatedRoute: ActivatedRoute,
      private location: Location
    ) {
      let  userData:any = localStorage.getItem('userData');
      this.userDetails = JSON.parse(userData).mcdApplicationUser.biometricId;
    }
    ngOnInit(): void {
     // console.log(this.apiConstant.Noc.saveFormDmrcNoc);
      //--form builds
      //this.buildDisclaimerForm();
      const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
      this.requestId = queryParams.params.reqId;
      this.reqGenID = queryParams.params.reqGenID;  
      this.buildDmrcForm();
      this.isReferBack=queryParams.params.referBack
      console.log("this.isReferBack=queryParams.params.referBack", this.isReferBack)
      //--set all tab diable
      //this.tncDisable = false; //false
  
      //--Doc table initializations
      this.detailTable = [];
      this.fileTable = []; 
    }
    
    ngAfterViewInit(){
     
    }
  //--------------Computation Functions--------------------
  nextStep() {
    if (this.selectedIndex < 2) {
      this.selectedIndex = this.selectedIndex + 1;
    }
    // console.log(this.selectedIndex);
  }
  preStep() {
    if (this.selectedIndex > 0) {
      this.selectedIndex = this.selectedIndex - 1;
    }
    // console.log(this.selectedIndex);
  }
  print = (data: any) => {
    console.log(data);
  };
  countTilln = (N: number) => {
    return Array.from({ length: N }, (_, index) => index);
  };

  getListValues(arrList: any): FormArray {
    return this.dmrcForm?.get([arrList]) as FormArray;
  }


  openfile(file: any) {
    const url = window.URL.createObjectURL(file);
    window.open(url, '__blank');
  }

  // putheight(event:Event){
  //   this.ALLDATA.dmrcStructureDetailsList=this.ALLDATA.dmrcStructureDetailsList.map((obj:any)=>{
  //     obj.buildingHeight=this.dmrcForm.get('buildingHeight')?.value
  //     return obj
  //   })
  // }
  // putelevation(event:Event){
  //   this.ALLDATA.dmrcStructureDetailsList=this.ALLDATA.dmrcStructureDetailsList.map((obj:any)=>{
  //     obj.siteElevation=this.dmrcForm.get('elevation')?.value
  //     return obj
  //   })
  // }

  uploadFile(event: any, inputList: string, index: number = 0) {  
    this.fileTypeValidate = false;
    this.fileSizeValidate = false; 
    this.fileNotFound = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      (this.dmrcForm.get([inputList]) as FormArray).at(index).reset('');
      this.fileNotFound = true;
     // alert('file not present');
      return;
    }

    if ((fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf') ) {
      event.target.value = '';
      (this.dmrcForm.get([inputList]) as FormArray).at(index).reset('');
      this.fileTypeValidate = true;
     // alert('Please re-check type');
      return;
    }

    if (fileData.size > 5242880) { 
      event.target.value = '';
      (this.dmrcForm.get([inputList]) as FormArray).at(index).reset('');
      this.fileSizeValidate = true;
      this.fileNotFound = false;
      //alert('Please re-check file');
      return;
    }

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = '';
    reader.onload = (ev: any) => {
      var base64 = ev.target.result.split(',')[1];
      inputValue = ev.target.result;

      if (base64 == '' || base64 == null  || base64 == undefined ) {
        event.target.value = '';
        (this.dmrcForm.get([inputList]) as FormArray).at(index).reset('');
        alert('File currupted');
        return;
      }
    
        (this.dmrcForm.get([inputList]) as FormArray)?.at(index).patchValue({
          "docFileName": fileData.name,
          "docByteStream": base64
        })
      console.log('this.dmrcForm', this.dmrcForm.value);
    };
  }

  fileDownload(i: number) {
    var a = document.createElement('a');
    a.href =  `data:application/pdf;base64,${(this.dmrcForm.get(['fileList']) as FormArray).at(
      i
    ).value.docByteStream}`
    a.download =
      `${
        (this.dmrcForm.get(['fileList']) as FormArray).at(i).value.docName
      }.pdf` || 'unnamed.pdf';
    a.click();
  }

  addMoreDocument(inputList: string) {
    (this.dmrcForm.get([inputList]) as FormArray).push(
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
      })
    );
  }
  addMoreCordinate(inputList: string) {
    if((this.dmrcForm.get([inputList]) as FormArray).length === 4){   
         return;
    }
    (this.dmrcForm.get([inputList]) as FormArray).push(
      this.latlongForm(),
    );
    //console.log('Cordinates', this.dmrcForm.value);
  }

  removeDocument(inputList: string, index: number) {   
    (this.dmrcForm.get([inputList]) as FormArray).removeAt(index);
    //console.log('this.FINAL_FORM ', this.dmrcForm.value);
  }
  removeCordinate(inputList: string, index: number) {   
    (this.dmrcForm.get([inputList]) as FormArray).removeAt(index);
   // console.log('this.FINAL_FORM ', this.dmrcForm.value);   
   // this.ALLDATA.dmrcLatLongList.splice(index,1)
  }

  onTabChanged = (event: any) => {
   // console.log(event);
  };



  //----------------------Build Functions-----------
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

  latlongForm() {
      return this.fb.group({
        latitudeSs: this.fb.control('', [
          Validators.pattern(/^[0-9]{2,3}\.[0-9]{5,12}$/),
          Validators.required
        ]),
        longitudeSs: this.fb.control('', [
          Validators.pattern(/^[0-9]{2,3}\.[0-9]{5,12}$/),
          Validators.required,
          //CustomValidator.validateCoordinate()
        ]),
      })   
  }
  valiReq() {
    return [Validators.required];
  }
  // Validation To fill only Numeric Values
  validateNo(e:any): boolean {
    const charCode = e.which ? e.which : e.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)  && charCode != 46) {
      return false
    }
    return true
}


  buildDmrcForm() {
    this.dmrcForm = new FormGroup({
      district: new FormControl('', [Validators.required]),
      cordinate: this.fb.array([
        this.latlongForm(),
        this.latlongForm(),
        this.latlongForm()
      ], [Validators.minLength(3), CustomValidator.validateArray()]),
      // cordinate: this.latlongForm(),
   
       elevation: this.fb.control('', [
        Validators.required, 
        //Validators.pattern(/^\d{1,}(\.\d{0,3})?$/),
        Validators.pattern(/^(?!0+(?:\.0+)?$)(?=.*\d)\d{0,5}(?:\.\d{2,3})?$/),
      ]),
      buildingHeight: new FormControl('', [
        Validators.pattern(/^(?!0+(?:\.0+)?$)(?=.*\d)\d{0,5}(?:\.\d{2,3})?$/),
        Validators.required
      ]),
      remark: new FormControl('', [
        Validators.required,
        Validators.maxLength(280),
      ]),
      fileList: this.documentForm(),
    });
  }

  //validating function
  detailValidation(control: AbstractControl) {
    if (control.value.length < 3) return { arryLength: true };
    else return null;
  }


  //-------------Submit Functions-----------
  dmrcFormSubmit() {
    if (this.dmrcForm.invalid) {
      this.fileNotFound=true;
      return;
      // this.toaster.showError(this.utility.errorMsg);
    } else {
      this.spinerLoader = true;
      this.ALLDATA.buildingPlanReqDetailGenId = this.reqGenID;
      this.ALLDATA.siteElevation=this.dmrcForm.get('elevation')?.value;
      this.ALLDATA.buildingHeight=this.dmrcForm.get('buildingHeight')?.value;
      this.ALLDATA.dmrcStructureDetailsListNew = this.dmrcForm['value']['fileList'];;
      this.ALLDATA.districtName = this.dmrcForm.get('district')?.value;
      this.ALLDATA.dmrcStructureDetailsList = this.dmrcForm['value']['cordinate'];
      this.ALLDATA.remarks=this.dmrcForm['value']['remark'];
      this.ALLDATA.createdBy = this.userDetails;  
      console.log(this.ALLDATA);
     // console.log(this.selectedIndex);
     this.saveDocument();
      // this.nextStep()
      // this.spinerLoader = false;  
    }
  }
  downloadFile(name:any, extension:any){
    let localPath = "assets/download/dmrc";
    let fileName = name + "." + extension;
    let fileUrl = localPath + "/" + fileName;
     let link = document.createElement("a");
     link.download = fileName;    
     link.href = fileUrl;
     link.click();
     //console.log(link);
  }
  //-------------Service Function-------------------

  saveDocument() { 
    this.dmrcForm.disable();  
    this.service
      .postService(this.apiConstant.Noc.saveFormDmrcNoc, this.ALLDATA)
      .subscribe((data: any) => {
       // console.log(data, this.apiConstant.Noc.saveFormDmrcNoc);
        const request= {
          "buildingPlanReqDetailGenId": this.reqGenID,
          "buildingPlanReqDetailId": this.requestId,
          dmrc: 'Y'
        }
        this.service.postService(API_PATH.postNocStatus, request).subscribe((res:any)=>{
          console.log("succepostNocStatuspostNocStatusss", res);
          this.spinerLoader = false;  
          if(this.isReferBack!='' || this.isReferBack!=null || this.isReferBack!=undefined){
            this.backButton()
          }else{

            this.router.navigate(['../../saralSanction'], {
            relativeTo: this.activatedRoute,
            queryParams: {
              reqGenID: this.reqGenID,
              reqId: this.requestId,          
            }
          })
          }
        })
      });
  }
  backButton() {
    this.location.back();
  }

  
}


