import { Component, } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { DatePipe } from '@angular/common'
import { Location } from '@angular/common'
@Component({
  selector: 'app-hcc-noc',
  templateUrl: './hcc-noc.component.html',
  styleUrls: ['./hcc-noc.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class HccNOCComponent  {
 
  hccNocForm1!: FormGroup;
  hccNocForm2!: FormGroup;
  hccNocForm3!: FormGroup;

  requestId: any;
  reqGenID: any;
  spinerLoader!: boolean;
  public FINAL_DATA: any = {};
  public selectedIndex = 0;
  apiConstant = API_PATH;
  userDetails: any;
  // fileNotFound: boolean[][] = new Array(6).fill([]).map(() => new Array(20).fill(false));
  // fileTypeValidate: boolean[][] = new Array(6).fill([]).map(() => new Array(20).fill(false));
  filenoname: boolean[][] = new Array(6).fill([]).map(() => new Array(20).fill(false));
  // fileSizeValidate: boolean[][] = new Array(6).fill([]).map(() => new Array(20).fill(false));
  formuuid: string[][] = new Array(6).fill([]).map(() => new Array(20).fill(''));
  formdocFileName: string[][] = new Array(6).fill([]).map(() => new Array(20).fill(''));
  errorMessage: any='';
  fileTypeValidate: boolean = false;
  fileSizeValidate:boolean= false;
  fileNotFound:boolean=false
  selectedPart: any='';


  documentType: any = [
    { isDisabled: false, value: 'KeyPlan/LocationPlan', viewValue: 'Key Plan/Location Plan' },
    { isDisabled: false, value: 'Site Photograph', viewValue: 'Site Photograph' },
    { isDisabled: false, value: 'Landscape Drawings/Parking Plan', viewValue: 'Landscape Drawings/Parking Plan as per DUAC Guidelines (refer website:www.duac.org)' },
    { isDisabled: false, value: 'All Plans/elevations/sections', viewValue: 'All Plans/Elevations/Sections' },
    { isDisabled: false, value: 'Line plan in case of group housing projects', viewValue: 'Line Plan in case of Group Housing Projects' },
    { isDisabled: false, value: 'Latest Site photograhs', viewValue: 'Latest Site Photographs (minimum 06 nos.)' },
    { isDisabled: false, value: 'Brief Project Report', viewValue: 'Brief Project Report as per DUAC guidelines (refer website:www.duac.org)' },
    { isDisabled: false, value: 'Other', viewValue: 'Other Document' },
  ];

 
  isReferBack: string = ''
  ALLDATA: any = {}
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

  Grade=['Grade I','Grade II','Grade III']
  Heritage=['Living','Dead']
  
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

  selectOption(event:any) {
    this.disabledOption();
  }
  disabledOption(){
     // Extract the idProof array from architectureDetailsModel
     const docDetails = this.hccNocForm3.getRawValue().docDetails;
  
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

  constructor(
    private fb: FormBuilder,
    private service: McdService,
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
    this.builHccNocForm();
  }
  // Validators.pattern('^[a-zA-Z \-\']+')

  builHccNocForm() {
    this.hccNocForm1 =  this.fb.group({
      nameOfProposal: ['', Validators.required],
      nameOfArchitect: ['', Validators.required],
      addressOfArchitect: ['', Validators.required],
      contactNumber: ['', [Validators.required,Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      alternateContactNo: ['', [Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      emailId: ['', [Validators.required,Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      gradeOfBuilding: ['', Validators.required],
      typeOfHeritage: ['', Validators.required],
      originalUse: ['', Validators.required],
      presentUse: ['', Validators.required],
      proposedUse: ['', Validators.required],
      isPermissibleMpdByLaw: ['', Validators.required],
      permissionRequiredForChangeOfUse: ['', Validators.required],
      adaptedReuse: ['', Validators.required],
      retrofittingStructuralProposed: ['', Validators.required],
      isReversibilityProposed: ['', Validators.required]
    });
    this.hccNocForm2 = this.fb.group({
      landUseRegulation: ['', Validators.required],
      landUseExistingDevelopment: ['', Validators.required],
      landUseProposedDevelopment: ['', Validators.required],
    
      zonalDevelopmentRegulation: ['', Validators.required],
      zonalDevelopmentExistingDevelopment: ['', Validators.required],
      zonalDevelopmentProposedDevelopment: ['', Validators.required],
    
      envelopControlRegulation: ['', Validators.required],
      envelopControlExistingDevelopment: ['', Validators.required],
      envelopControlProposedDevelopment: ['', Validators.required],
    
      groundCoverageRegulation: ['', Validators.required],
      groundCoverageExistingDevelopment: ['', Validators.required],
      groundCoverageProposedDevelopment: ['', Validators.required],
    
      farRegulation: ['', Validators.required],
      farExistingDevelopment: ['', Validators.required],
      farProposedDevelopment: ['', Validators.required],
    
      heightRegulation: ['', Validators.required],
      heightExistingDevelopment: ['', Validators.required],
      heightProposedDevelopment: ['', Validators.required],
    
      ecsRegulation: ['', Validators.required],
      ecsExistingDevelopment: ['', Validators.required],
      ecsProposedDevelopment: ['', Validators.required],
  
      landUseTotal: ['', Validators.required],
      zonalDevelopmentTotal: ['', Validators.required],
      envelopControlTotal: ['', Validators.required],
      groundCoverageTotal: ['', Validators.required],
      farTotal: ['', Validators.required],
      heightTotal: ['', Validators.required],
      ecsTotal: ['', Validators.required]
    });
    this.hccNocForm3 = this.fb.group({
      previousApprovalReference: ['', Validators.required],
      isNecessaryProvisonFreeMove: ['', Validators.required],
      statusOfWork: ['', Validators.required],
      docDetails: this.documentForm(),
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
  tabChanged(data: any) {
    this.selectedIndex = data.index;
    this.selectedPart = data.tab.textLabel;
    console.log(this.selectedPart)
  }
  // addMoreDocument(formName: any, inputList: string) {
  //   (formName.get([inputList]) as FormArray).push(this.fb.group({
  //     docFileName: this.fb.control('', this.valiReq()),
  //     docByteStream: this.fb.control('', this.valiReq()),
  //   }))
  // }

  addMoreDocument(inputList: string) {
    this.errorMessage="";
    // console.log("inputList", (this.duacFormFour.get([inputList]) as FormArray).length)
    // this.lastDropdownIndex = (this.duacFormFour.get([inputList]) as FormArray).length  || (this.duacFormFour.get([inputList]) as FormArray).length === 0;
    (this.hccNocForm3.get([inputList]) as FormArray).push(
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
      })
    );
  }

  removeDocument(inputList: string, index: number) {   
    (this.hccNocForm3.get([inputList]) as FormArray).removeAt(index);
    this.disabledOption();
  }
  // removeDocument(formName: any, inputList: string, index: number, formIndex:number, name:string) {
  //   this.removeDocumentCall(formName,inputList,name,formIndex,index);
  //   (formName.get([inputList]) as FormArray).removeAt(index)
  // }

//   uploadFile(event:any, form: any, inputList: string, index: number = 0, formIndex : number = 0, name:string="") {
//     this.fileTypeValidate[formIndex][index] = false;
//     this.filenoname[formIndex][index]=false
//     this.fileSizeValidate[formIndex][index] = false;
//     const fileData = event.target.files[0];
//     if (!fileData) {
//       (form.get([inputList]) as FormArray).at(index).reset('');
//       this.fileNotFound[formIndex][index] = true;
//       console.log('file not present');
//       return;
//     }
//     // console.log(fileData.name);
//     // console.log(fileData.name.split(/\.(?=[^\.]+$)/)[1]);
//     const typ=fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1]
//     if (typ != 'pdf' && typ != 'dwg') {
//       event.target.value = '';
//       (form.get([inputList]) as FormArray).at(index).reset('');
//       this.fileTypeValidate[formIndex][index]  = true;
//       console.log('Please re-check type');
//       return;
//     }

//     if (fileData.size > 5242880) {
//       event.target.value = '';
//       (form.get([inputList]) as FormArray).at(index).reset('');
//       this.fileSizeValidate[formIndex][index]= true;
//       console.log('Please re-check file');
//       return;
//     }
//     if (!form.value[inputList][index].docFileName) {
//       console.log('Please Enter a name',form.value[inputList][index].docFileName);
//       event.target.value = '';
//       (form.get([inputList]) as FormArray).at(index).reset('');
//       this.filenoname[formIndex][index]= true;
//       return;
//     }
    
// //First Removeing previous copy
//    if(this.formuuid[formIndex][index])
//       this.removeDocumentCall(form,inputList,name,formIndex,index)

// //Now adding new copy
//     let reader = new FileReader();
//     reader.readAsDataURL(fileData);
//     // console.log(reader);
//     var inputValue = ""
//     reader.onload = (event: any) => {
//       //this.oldfile=form.value[inputList][index].docFileName
//       inputValue = event.target.result;
//       (form.get([inputList]) as FormArray)?.at(index).patchValue({
//         docByteStream: inputValue.slice(28),
//       //  docContentType: (form.value[inputList][index].docContentType=="")?'pdf':form.value[inputList][index].docContentType,
//       })
      
//       const dataSave={...form.value[inputList][index],createdBy: this.userDetails,
//         buildingPlanReqDetailGenId:this.reqGenID.toString(),
//         docName:"HCC",
//         docId:'K' + index,
//         docUuId:null,
//        // nocDocType:form.value[inputList][index].docContentType,
//         docContentType:'PDF'//typ.toUpperCase()
//       }
//       this.saveDoc(dataSave,formIndex,index)
//       console.log(form.value[inputList])
//     };
//   }

  removeDocumentCall(formName: any, inputList: string,name:string,formIndex:number, index: number)
  {
    const dataRemove={...formName.value[inputList][index],createdBy: this.userDetails,
      buildingPlanReqDetailGenId:this.reqGenID,
      docId:index,
      docByteStream:"",//(formName.value[inputList][index].docByteStream==null)?'':formName.value[inputList][index].docByteStream,
      docUuId:this.formuuid[formIndex][index],
      docFileName:this.formdocFileName[formIndex][index],
      docName:"HCC",
      docContentType:'PDF'
    }
    this.rmvDocument(dataRemove)
  }

  downloadFile(name: any, extension: any) {
    let localPath = "assets/download/Hcc";
    let fileName = name + "." + extension;
    let fileUrl = localPath + "/" + fileName;
    let link = document.createElement("a");
    link.download = fileName;
    link.href = fileUrl;
    link.click();
    //console.log(link);
  }

  // uploadFile(event: any, form: any, inputList: string, index: number = 0) {
  //   this.fileTypeValidate = false;
  //   this.fileSizeValidate = false;
  //   this.fileNotFound = false;
  //   const fileData = event.target.files[0];
  //   if (!fileData) {
  //     (form.get([inputList]) as FormArray).at(index).reset('');
  //     this.fileNotFound = true;
  //     this.documentType[index].isDisabled = false;
  //     return;
  //   }
   
  //   if (fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'pdf' && fileData.name.toLowerCase().split(/\.(?=[^\.]+$)/)[1] != 'dwg') {
  //     event.target.value = '';
  //     (form.get([inputList]) as FormArray).at(index).reset('');
  //     this.fileTypeValidate = true;
  //     console.log('Please re-check type');
  //     return;
  //   }

  //   if (fileData.size > 5242880) {
  //     event.target.value = '';
  //     (form.get([inputList]) as FormArray).at(index).reset('');
  //     this.fileSizeValidate = true;
  //     console.log('Please re-check file');
  //     return;
  //   }
  //   let reader = new FileReader();
  //   reader.readAsDataURL(fileData);
  //   // console.log(reader);
  //   var inputValue = ""
  //   reader.onload = (event: any) => {
  //     var base64 = event.target.result.split(',')[1];
  //     inputValue = event.target.result;
  //     // console.log([fileData.name.split(".")[1], fileData.name.split(".")[0] ,inputValue.slice(28)]);
  //     // console.log("DOC BYTE STREAM" ,base64);
  //     if (fileData.name !== "" || inputValue.slice(28) !== null || inputValue.slice(28) !== undefined) {
  //       (form.get([inputList]) as FormArray)?.at(index).patchValue({
  //         "docFileName": fileData.name,
  //         // "docContentType": fileData.name.split(".")[1],
  //         "docByteStream": base64
  //       })
  //     }

  //       console.log("duacFormFour", (form.value));
  //       this.ALLDATA = form.value;

  //   };
  // }

  uploadFile(event:any, form: any, inputList: string, index: number) {
    console.log(form.value[inputList][index]);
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
      this.removeDocumentCall(form,inputList,'',index ,index,)

//Now adding new copy
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      inputValue = event.target.result;
      (form.get([inputList]) as FormArray)?.at(index).patchValue({
        docByteStream: event.target.result.split(',')[1],
        docFileName: fileData.name,
        docName: form.value[inputList][index].docContentType,
        docContentType: (form.value[inputList][index].docContentType=="")?'pdf':form.value[inputList][index].docContentType,
      })
      const dataSave={...form.value[inputList][index],createdBy: this.userDetails,
        buildingPlanReqDetailGenId:this.reqGenID,
        docId:null,
        docUuId:null,
        nocDocType:form.value[inputList][index].docContentType,
        docContentType:'pdf'
      }
      console.log(dataSave);
      this.saveDoc(dataSave)
      console.log(form.value[inputList])
    };
/////////
    
  }

  hccNocFormSubmit1(){
    if (this.hccNocForm1.invalid) {
      console.log(this.hccNocForm1)
     // this.fileNotFound = true;
      return;
    }
    else {
      this.ALLDATA.createdBy=this.userDetails
      this.ALLDATA.buildingPlanReqDetailGenId=parseInt(this.reqGenID)
      this.ALLDATA={...this.ALLDATA,...this.hccNocForm1.value}
      this.nextStep()
      this.hccNocForm1.disable();
    }
  }
  hccNocFormSubmit2(){
     if (this.hccNocForm2.invalid) {
       console.log(this.hccNocForm2)
      // this.fileNotFound = true;
       return;
     }
     else {
      this.ALLDATA={...this.ALLDATA,...this.hccNocForm2.value}
      this.nextStep()
      this.hccNocForm2.disable();
     }
   }
   hccNocFormSubmit3(){
    if (this.hccNocForm3.invalid) {
       console.log(this.hccNocForm3)
      // this.fileNotFound = true;
       return;
     }
     else {
      this.ALLDATA={...this.ALLDATA,
        previousApprovalReference:this.hccNocForm3.value.previousApprovalReference,
        isNecessaryProvisonFreeMove:this.hccNocForm3.value.isNecessaryProvisonFreeMove,
        statusOfWork:this.hccNocForm3.value.statusOfWork}
      this.nextStep()
      this.hccNocForm3.disable();
      console.log(this.ALLDATA)
       this.saveDocument();
     }
   }

//TBD--------------------------------------
  saveDocument() {
    this.spinerLoader = true;
    console.log("queryParams", this.ALLDATA)       
   this.service
    .postService(this.apiConstant.Noc.saveFormHccNoc, this.ALLDATA)
    .subscribe((data: any) => {
      console.log(data, this.apiConstant.Noc.saveFormHccNoc);
      const request = {
        "buildingPlanReqDetailGenId": this.reqGenID,
        "buildingPlanReqDetailId": this.requestId,
        hcc: 'Y'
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

  saveDoc(DATA:any){
    this.service
      .postService(this.apiConstant.hcc.saveDocument, DATA)//data must be in required format
      .subscribe(
        (data:any)=>{
          // console.log(data, this.apiConstant.Noc.saveFormCifNoc);
        }
      )
  }
  rmvDocument(DATA:any){
    this.service
      .postService(this.apiConstant.hcc.removeDocument, DATA)//data must be in required format
      .subscribe(
        (data:any)=>{
          // console.log(data, this.apiConstant.Noc.saveFormCifNoc);
        }
      )
  }
  // saveDoc(DATA:any,formIndex:number,index:number){
  //   console.log(DATA)
  //   this.service
  //     .postService(this.apiConstant.hcc.saveDocument, DATA)//data must be in required format
  //     .subscribe(
  //       (data:any)=>{
  //         console.log(data, this.apiConstant.hcc.saveDocument);
  //         this.formuuid[formIndex][index]=data.data.docUuId
  //         this.formdocFileName[formIndex][index]=data.data.docFileName
  //       }
  //     )
  // }
  // rmvDocument(DATA:any){
  //   console.log(DATA)
  //   this.service
  //     .postService(this.apiConstant.hcc.removeDocument, DATA)//data must be in required format
  //     .subscribe(
  //       (data:any)=>{
  //         console.log(data, this.apiConstant.hcc.removeDocument);
  //       }
  //     )
  // }


}

