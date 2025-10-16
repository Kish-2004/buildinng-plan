import { Component,ChangeDetectionStrategy } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router'; 
import { environment } from 'src/environments/environment';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { CustomValidator } from 'src/app/form/formValidators';
import {Location} from '@angular/common'

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-duac-form',
  templateUrl: './duac-form.component.html',
  styleUrls: ['./duac-form.component.scss', '../../../shared-styles/saral-form-one.scss'],
})
export class DuacFormComponent {
  duacFormOne!: FormGroup;
  duacFormTwo!: FormGroup;
  duacFormThree!: FormGroup;
  duacFormFour!: FormGroup;
  duacFormFifth!: FormGroup;
  requestId:any;
  reqGenID:any;
  userDetails: any;
  spinerLoader!: boolean;
  apiConstant = API_PATH;
  ALLDATA: any = {};
  fileNotFound:boolean=false
  fileTypeValidate: boolean = false;
  fileSizeValidate:boolean= false;
  isReferBack:string=''
  errorMessage: any='';
  selectedPart: any='';
  lastDropdownIndex: any='';
  // lastDropdownIndex: number | null = null;
  // lastDropdownIndex: number = -1;
  valiReqNum() {
    return [
      Validators.required,
      Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/),
    ];
  }
  valiReq() {
    return [Validators.required];
  }
  constructor(
    private router: Router,
    private mcdService: McdService, 
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private location: Location
    ) {
      let  userData:any = localStorage.getItem('userData');
      this.userDetails = JSON.parse(userData).mcdApplicationUser.biometricId;
   }
  ngOnInit(): void {
    //console.log(this.apiConstant.Noc.saveFormDuacNoc);
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID; 
    this.builDuacFormOne();
    this.builDuacFormTwo();
    this.builDuacFormThree();
    this.builDuacFormfourth();
    this.builDuacFormfifth();
    this.isReferBack=queryParams.params.referBack;

  

  }

  masterPlan: any = [
    { value: 'Residential', viewValue: 'Residential' },
    { value: 'Industrial', viewValue: 'Industrial' },
    { value: 'Commercial', viewValue: 'Commercial' },
    { value: 'Institutional', viewValue: 'Institutional' },
    { value: 'Storage', viewValue: 'Storage' },
    { value: 'Assembly', viewValue: 'Assembly' },
    { value: 'Public Utility', viewValue: 'Public Utility' },
    { value: 'Transportation and Communication', viewValue: 'Transportation and Communication' },
    { value: 'Educational', viewValue: 'Educational' },
    { value: 'Medical', viewValue: 'Medical' },
    { value: 'Residential cum Commercial', viewValue: 'Residential cum Commercial' },
    { value: 'Not Applicable', viewValue: 'Not Applicable' },
  ];

  approvedMasterPlan: any = [
    { value: 'Residential', viewValue: 'Residential' },
    { value: 'Industrial', viewValue: 'Industrial' },
    { value: 'Commercial', viewValue: 'Commercial' },
    { value: 'Institutional', viewValue: 'Institutional' },
    { value: 'Storage', viewValue: 'Storage' },
    { value: 'Assembly', viewValue: 'Assembly' },
    { value: 'Public Utility', viewValue: 'Public Utility' },
    { value: 'Transportation and Communication', viewValue: 'Transportation and Communication' },
    { value: 'Educational', viewValue: 'Educational' },
    { value: 'Medical', viewValue: 'Medical' },
    { value: 'Residential cum Commercial', viewValue: 'Residential cum Commercial' },
    { value: 'Not Applicable', viewValue: 'Not Applicable' },
  ];


  workStatus: any = [
    { value: 'Y', viewValue: 'Started' },
    { value: 'N', viewValue: 'To be started after approval' },
  ];

  documentType: any = [
    { isDisabled: false, value: 'KeyPlan/LocationPlan', viewValue: 'Key Plan/Location Plan' },
    { isDisabled: false, value: 'Site/SurveyPlan', viewValue: 'Site/Survey Plan' },
    { isDisabled: false, value: 'Landscape Drawings/Parking Plan', viewValue: 'Landscape Drawings/Parking Plan as per DUAC Guidelines (refer website:www.duac.org)' },
    { isDisabled: false, value: 'All Plans/elevations/sections', viewValue: 'All Plans/Elevations/Sections' },
    { isDisabled: false, value: 'Line plan in case of group housing projects', viewValue: 'Line Plan in case of Group Housing Projects' },
    { isDisabled: false, value: 'Latest Site photograhs', viewValue: 'Latest Site Photographs (minimum 06 nos.)' },
    { isDisabled: false, value: 'Brief Project Report', viewValue: 'Brief Project Report as per DUAC guidelines (refer website:www.duac.org)' },
    { isDisabled: false, value: '3D views', viewValue: '3D views' },
    { isDisabled: false, value: 'Other', viewValue: 'Other Document' },
  ];




  public LABELS = [
    'Ground coverage (%)',
    'FAR',
    'Height',
    'Parking Norms',
    'Green Areas',
    'Play-Fields',
    'Density',
    'Community Facilities',
    'Envelope',
  ];
  public TABLE_VALUES = [
    'GroundCoverage',
    'FAR',
    'Height',
    'ParkingNorms',
    'GreenAreas',
    'PlayFields',
    'Density',
    'CommunityFacilities',
    'Envelope',
  ];


  public selectedIndex = 0;

  selectOption(event:any) {
    this.disabledOption();
  }
  disabledOption(){
     // Extract the idProof array from architectureDetailsModel
     const docDetails = this.duacFormFour.getRawValue().docDetails;
  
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
  nextStep() {
    if(this.selectedPart === "Part 4"){
      let docTypeOpt:any=[];
      this.documentType.filter((item:any)=>{
        if(item.viewValue !== "Other Document"){
          docTypeOpt.push(item.value);
        }
       return item;
      });
      const docLength= this.documentType.length-1;
      for(let optionValue of this.duacFormFour.value.docDetails){
        if(docTypeOpt.includes(optionValue.docContentType) && (this.duacFormFour.value.docDetails.length>=docLength)){
          this.errorMessage="";
          if (this.selectedIndex < 4) {
            this.selectedIndex = this.selectedIndex + 1;
          }
        }else if(optionValue.docContentType !== "Other Document" && this.duacFormFour.value.docDetails.length==this.documentType.length){
          this.errorMessage="";
          if (this.selectedIndex < 4) {
            this.selectedIndex = this.selectedIndex + 1;
          }
        }else{
          this.errorMessage = "All 'Options' are required instead of 'Other Document'";
        }
      }
    }else{
      if (this.selectedIndex < 4) {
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
  duacFormOneSubmit() {
    //console.log(this.duacFormOne.value);
    if (this.duacFormOne.invalid) {
      return;
    } else {
      this.ALLDATA.addressOfArchitect = this.duacFormOne['value']['addressOfArchitect'];
      this.ALLDATA.contactOfArchitect = this.duacFormOne['value']['contactOfArchitect'];
      this.ALLDATA.emailOfArchitect = this.duacFormOne['value']['emailOfArchitect'];
      this.ALLDATA.nameOfArchitect  = this.duacFormOne['value']['nameOfArchitect'];
      this.ALLDATA.nameOfProposal   = this.duacFormOne['value']['nameOfProposal'];
      this.nextStep()
     
    }
  }
  duacFormTwoSubmit(){
    //console.log(this.duacFormTwo.value);
    if (this.duacFormTwo.invalid) {
      return;
    } else { 
      this.ALLDATA.netPlotArea = this.duacFormTwo['value']['netPlotArea'];
      this.ALLDATA.masterPlan = this.duacFormTwo['value']['masterPlan'];
      this.ALLDATA.zonalLayoutPlan = this.duacFormTwo['value']['zonalLayoutPlan'];
      this.ALLDATA.checkedZonalPlan  = this.duacFormTwo['value']['checkedZonalPlan'];
      this.ALLDATA.numberBuildBlocks   = this.duacFormTwo['value']['numberBuildBlocks'];    
      this.nextStep()
     
    }
  }

  duacFormThirdSubmit(){
    // console.log(this.duacFormThree.value);
    if (this.duacFormThree.invalid) {
      return;
    } else {     
      this.ALLDATA.obpDuacNocDevControlList = this.duacFormThree['value']['obpDuacNocDevControlList'];
      // console.log(this.duacFormThree.value);
      this.nextStep()
     // console.log(this.ALLDATA);
    }
  }

  builDuacFormfourthSubmit(){
    if (this.duacFormFour.invalid) {
      this.fileNotFound=true;
      return;
    } else {  

      this.ALLDATA.docDetails = this.duacFormFour['value']['docDetails'];
      this.ALLDATA.isConstructionStarted = this.duacFormFour['value']['isConstructionStarted'];
      this.ALLDATA.isHeritageCategory = this.duacFormFour['value']['isHeritageCategory'];
      this.ALLDATA.necessaryProvisions  = this.duacFormFour['value']['necessaryProvisions'];
      this.ALLDATA.positionOfConstrucation   = this.duacFormFour['value']['positionOfConstrucation']; 
      this.ALLDATA.previousApprRef = this.duacFormFour['value']['previousApprRef'];
      this.ALLDATA.specifications = this.duacFormFour['value']['specifications'];
    //  console.log(this.duacFormFour.value);  
      this.nextStep()
     
    }
  }

  builDuacFormfifthSubmit(){
   // console.log(this.duacFormFifth.value);
    if (this.duacFormFifth.invalid) {
      return;
    }  
      this.ALLDATA.buildingPlanReqDetailGenId = this.reqGenID;
      this.ALLDATA.createdBy = this.userDetails;
      this.ALLDATA.remarks = this.duacFormFifth['value']['remarks'];  
     // console.log(this.duacFormFifth.value);
      this.nextStep()
      this.duacFormOne.disable();
      this.duacFormTwo.disable();
      this.duacFormThree.disable();
      this.duacFormFour.disable();
      this.duacFormFifth.disable();
      this.spinerLoader = true
      console.log(this.ALLDATA);
      this.saveDocument()
   
  }

  saveDocument() {
    this.mcdService.postDuac(this.apiConstant.Noc.saveFormDuacNoc, this.ALLDATA).subscribe((res: any) => {
    if (res.error == null) {
      console.log("saveEntry", res);
      const request= {
        "buildingPlanReqDetailGenId": this.reqGenID,
        "buildingPlanReqDetailId": this.requestId,
        duac: 'Y'
      }
      this.mcdService.postService(API_PATH.postNocStatus, request).subscribe((res:any)=>{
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
    }
  }, error => {
    console.log("error.message---------------------", error.message);
  });
  }

  backButton() {
    this.location.back();
  }

  disableForm() {
    this.duacFormFour.disable()
  }



  addMoreDocument(inputList: string) {
    this.errorMessage="";
    // console.log("inputList", (this.duacFormFour.get([inputList]) as FormArray).length)
    // this.lastDropdownIndex = (this.duacFormFour.get([inputList]) as FormArray).length  || (this.duacFormFour.get([inputList]) as FormArray).length === 0;
    (this.duacFormFour.get([inputList]) as FormArray).push(
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
      })
    );
  }


  removeDocument(inputList: string, index: number) {   
    (this.duacFormFour.get([inputList]) as FormArray).removeAt(index);
    this.disabledOption();
  }
  
  // uploadFile(event: any, inputList: string, index: number = 0) {   
  //   console.log((this.duacFormFour.get([inputList]) as FormArray).at(index));
  //   const fileData = event.target.files[0];
  //   console.log(fileData);
  //   if (!fileData) {
  //     (this.duacFormFour.get([inputList]) as FormArray).at(index).reset('');
  //     alert('file not present');
  //     return;
  //   }

  //   if (fileData.size > 5242880) {
  //     event.target.value = '';
  //     (this.duacFormFour.get([inputList]) as FormArray).at(index).reset('');
  //      this.fileSizeValidate = true;
  //     //alert('Please re-check file');
  //     return;
  //   }
  //   this.fileSizeValidate = false;
  //   this.fileNotFound=false;
  //   let reader = new FileReader();
  //   reader.readAsDataURL(fileData);
  //   var inputValue = '';
  //   reader.onload = (event: any) => {
  //     inputValue = event.target.result;

  //     (this.duacFormFour.get([inputList]) as FormArray)?.at(index).patchValue({
  //       docByteStream: inputValue.slice(28),
  //       docFileName:fileData.name
  //     });
  //     console.log('this.duacFormFour', this.duacFormFour.value);
  //   };
  // }

  uploadFile(event: any, form: any, inputList: string, index: number = 0) {
    this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    this.fileNotFound = false;
    const fileData = event.target.files[0];
    if (!fileData) {
      (form.get([inputList]) as FormArray).at(index).reset('');
      this.fileNotFound = true;
      this.documentType[index].isDisabled = false;
      return;
    }
   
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
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      // console.log([fileData.name.split(".")[1], fileData.name.split(".")[0] ,inputValue.slice(28)]);
      // console.log("DOC BYTE STREAM" ,base64);
      if (fileData.name !== "" || inputValue.slice(28) !== null || inputValue.slice(28) !== undefined) {
        (form.get([inputList]) as FormArray)?.at(index).patchValue({
          "docFileName": fileData.name,
          // "docContentType": fileData.name.split(".")[1],
          "docByteStream": base64
        })
      }

        console.log("duacFormFour", (form.value));

    };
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


  getListValues(form:any,arrList: any): FormArray {
    console.log("getListValues",this.documentType)
    return form?.get([arrList]) as FormArray;
    
  }



  builDuacFormOne() {
    this.duacFormOne = new FormGroup({
      nameOfProposal: new FormControl('', [Validators.required]),
      nameOfArchitect: new FormControl('', [Validators.required]),
      addressOfArchitect: this.fb.control('', this.valiReq()),
      contactOfArchitect: new FormControl('', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]),
      emailOfArchitect: this.fb.control('', [Validators.required, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]),
    });
  }

  builDuacFormTwo() {
    this.duacFormTwo = new FormGroup({
      netPlotArea: new FormControl('', [Validators.required, Validators.pattern(/^\d{1,7}(\.\d{0,3})?$/)]),
      masterPlan: new FormControl('', [Validators.required]),
      zonalLayoutPlan: new FormControl('', [Validators.required]),
      checkedZonalPlan: new FormControl('N', [Validators.required]),
      numberBuildBlocks: new FormControl('', [
        Validators.required,
        Validators.maxLength(200),
      ]),
    });
  }

  tableForm() {
    return this.fb.group({
      regulations: this.fb.control('', [
        Validators.pattern(/^\d{1,}(\.\d{0,3})?$/),
        Validators.required,
      ]),
      existing: this.fb.control('', [
        Validators.pattern(/^\d{1,}(\.\d{0,3})?$/),
        Validators.required
      ]),
      proposed: this.fb.control('', [
        Validators.pattern(/^\d{1,}(\.\d{0,3})?$/),
        Validators.required
      ]),
      total: this.fb.control('', [
        Validators.pattern(/^\d{1,}(\.\d{0,3})?$/),
        Validators.required
      ]),
    }) 
  }


  builDuacFormThree() {
    return this.duacFormThree = new FormGroup({
      obpDuacNocDevControlList: this.fb.array([
        this.fb.group({
          developmentControlName: [`GroundCoverage`], ...this.tableForm().value,
        }),
        this.fb.group({
          developmentControlName: [`Far`], ...this.tableForm().value,
        }),
        this.fb.group({
          developmentControlName: [`Height`], ...this.tableForm().value,
        }),
        this.fb.group({
          developmentControlName: [`ParkingNorms`], ...this.tableForm().value,
        }),
        this.fb.group({
          developmentControlName: [`GreenAreas`], ...this.tableForm().value,
        }),
        this.fb.group({
          developmentControlName: [`PlayFields`], ...this.tableForm().value,
        }),
        this.fb.group({
          developmentControlName: [`Density`], ...this.tableForm().value,
        }),
        this.fb.group({
          developmentControlName: [`CommunityFacilities`], ...this.tableForm().value,
        }),
        this.fb.group({
          developmentControlName: [`Envelope`], ...this.tableForm().value,
        }) ,       
      ]),     
    });
  }




  builDuacFormfourth() {
    this.duacFormFour = new FormGroup({
      specifications: new FormControl('', [Validators.required]),
      previousApprRef: new FormControl('', [Validators.required]),
      necessaryProvisions: new FormControl('N', [Validators.required]),
      isHeritageCategory: new FormControl('N', [Validators.required]),
      isConstructionStarted: new FormControl('', [Validators.required]),
      positionOfConstrucation: new FormControl('',[Validators.maxLength(90)]),
      docDetails: this.documentForm(),
    });
  }

  builDuacFormfifth() {
    this.duacFormFifth = new FormGroup({
      remarks: new FormControl('', [
        Validators.required,
        Validators.maxLength(200),
      ]),
    });
  }

  


  // addDevelopmentalControls() {
  //   for (var tableVal of this.TABLE_VALUES) {
  //     (this.duacForm.get(['third']) as FormGroup).addControl(tableVal, this.tableForm())
  //   }
  // }

  // Validation To fill only Numeric Values
  validateNo(e:any): boolean {
    const charCode = e.which ? e.which : e.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)  && charCode != 46) {
      return false
    }
    return true
}

tabChanged(event:any){
  console.log(event);
  this.selectedPart = event.tab.textLabel;
}


}
