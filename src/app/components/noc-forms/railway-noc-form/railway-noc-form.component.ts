import { Component, } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { DatePipe } from '@angular/common'
import { Location } from '@angular/common'
@Component({
  selector: 'app-railway-noc-form',
  templateUrl: './railway-noc-form.component.html',
  styleUrls: ['./railway-noc-form.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class RailwayNocFormComponent {
  railwayFormOne!: FormGroup;
  railwayFormTwo!: FormGroup;
  railwayFormThree!: FormGroup;
  railwayFormFourth!: FormGroup;
  requestId: any;
  reqGenID: any;
  spinerLoader!: boolean;
  public FINAL_DATA: any = {};
  public selectedIndex = 0;
  apiConstant = API_PATH;
  FINAL_FORM!: FormGroup;
  userDetails: any;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  isReferBack: string = ''
  ALLDATA: any = {}
  documentForm() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),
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
    this.builRailwayFormOne();
    this.builRailwayFormTwo();
    this.builRailwayFormThree();
    this.builRailwayFormfourth();
  }
  // Validators.pattern('^[a-zA-Z \-\']+')
  builRailwayFormOne() {
    this.railwayFormOne = new FormGroup({
      plotArea1: this.fb.control("", Validators.pattern(/^(?:\d{1,15})$/)),
      railwayLandmark: this.fb.control("", this.valiReq()),
      propertyOwnedBy: this.fb.control("", this.valiReq()),
      locality: this.fb.control("", this.valiReq())
    });
  }

  builRailwayFormTwo() {
    this.railwayFormTwo = new FormGroup({
      locality1: this.fb.control("", this.valiReq()),
      taluk: this.fb.control("", this.valiReq()),
      district: this.fb.control("", this.valiReq()),
      state: this.fb.control("", this.valiReq()),
      areaMapDocumentsList: this.documentForm()
    });
  }

  builRailwayFormThree() {
    this.railwayFormThree = new FormGroup({
      natureOfWork: this.fb.control("", this.valiReq()),
      titleOfLandDocumentsList: this.documentForm(),
      drawingDocumentsList: this.documentForm(),
      heightIncluding: this.fb.control("",this.valiReqNum()),
      heightExcluding: this.fb.control("", this.valiReqNum()),
      basement: this.fb.control("", this.valiReq()),
      width: this.fb.control("", this.valiReqNum()),
      length: this.fb.control("", this.valiReqNum()),
      distance1: this.fb.control("", this.valiReqNum()),
      distance2: this.fb.control("", this.valiReqNum()),
      structuralStabilityCertificateDocumentsList: this.documentForm(),
      structuralDesignDocumentsList: this.documentForm(),
      detailRoughSketchDocumentsList: this.documentForm(),
      commencementDate: this.fb.control("", this.valiReq()),
      duration: this.fb.control("", this.valiReq()),
      statusOfRoad: this.fb.control("", this.valiReq()),
      widthOfRoad: this.fb.control("", this.valiReqNum()),
      roadDocumentsList: this.documentForm(),
      typeOfRoad: this.fb.control("", this.valiReq()),
      sullageDocumentsList: this.documentForm(),
      remarks: this.fb.control("",[Validators.maxLength(200)]),
      purposeOfRoad: this.fb.control("", this.valiReq()),
    });
  }

  builRailwayFormfourth() {
    this.railwayFormFourth = new FormGroup({
      stabilityCertificateDocumentsList: this.documentForm(),
      siteVerificationDocumentsList: this.documentForm(),
      checkListDocumentsList: this.documentForm(),
      declarationDocumentsList: this.documentForm(),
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

  incrementIndex() {
    this.selectedIndex += 1;
  }
  decrementIndex() {
    this.selectedIndex -= 1;
  }

  addMoreDocument(formName: any, inputList: string) {
    (formName.get([inputList]) as FormArray).push(this.fb.group({
      docContentType: this.fb.control('', this.valiReq()),
      docFileName: this.fb.control('', this.valiReq()),
      docByteStream: this.fb.control('', this.valiReq()),
      docName: this.fb.control('', this.valiReq()),
    }))
  }
  removeDocument(formName: any, inputList: string, index: number) {
    (formName.get([inputList]) as FormArray).removeAt(index)
  }
  uploadFile(event: any, form: any, inputList: string, index: number = 0) {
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
    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      // console.log([fileData.name.split(".")[1], fileData.name.split(".")[0] ,inputValue.slice(28)]);
      if (fileData.name !== "" || inputValue.slice(28) !== null || inputValue.slice(28) !== undefined) {
        (form.get([inputList]) as FormArray)?.at(index).patchValue({
          "docFileName": fileData.name,
          "docContentType": fileData.name.split(".")[1],
          "docByteStream": base64
        })
      }

       // console.log("railwayFormValue", (form.value));

    };
  }


  downloadFile(name: any, extension: any) {
    let localPath = "assets/download/Railway";
    let fileName = name + "." + extension;
    let fileUrl = localPath + "/" + fileName;
    let link = document.createElement("a");
    link.download = fileName;
    link.href = fileUrl;
    link.click();
    //console.log(link);
  }

  railwayFormOneSubmit() {
    // console.log("first",this.railwayFormOne.value);
    if (this.railwayFormOne.invalid) {
      return;
    }
    else {
      const firstValues = this.railwayFormOne.value;   
      this.ALLDATA.locality = firstValues.locality;
      this.ALLDATA.plotArea1 = firstValues.plotArea1;
      this.ALLDATA.propertyOwnedBy = firstValues.propertyOwnedBy;
      this.ALLDATA.railwayLandmark = firstValues.railwayLandmark;
      console.log( this.ALLDATA);
      this.nextStep()
    }
  }
  railwayFormTwoSubmit() {
     //console.log("Second", this.railwayFormTwo.value);
    if (this.railwayFormTwo.invalid) {
      this.fileNotFound = true;
      return;
    }
    else {
      const secondValues = this.railwayFormTwo.value;   
      this.ALLDATA.locality1 = secondValues.locality1;
      this.ALLDATA.taluk = secondValues.taluk;
      this.ALLDATA.district = secondValues.district;
      this.ALLDATA.state = secondValues.state;
      this.ALLDATA.areaMapDocumentsList = secondValues.areaMapDocumentsList;
      console.log( this.ALLDATA);
      this.nextStep() 
    }

  }

  railwayFormThreeSubmit(){
   // console.log("Third", this.railwayFormThree.value);
    if (this.railwayFormThree.invalid) {
      this.fileNotFound = true;
      return;
    }
    else {
      const thirdValues = this.railwayFormThree.value;   
      this.ALLDATA.basement = thirdValues.basement;
      this.ALLDATA.commencementDate =  this.datepipe.transform(thirdValues.commencementDate, 'dd-MM-yyyy');
      this.ALLDATA.duration =  this.datepipe.transform(thirdValues.duration, 'dd-MM-yyyy');;
      this.ALLDATA.detailRoughSketchDocumentsList = thirdValues.detailRoughSketchDocumentsList;
      this.ALLDATA.distance1 = thirdValues.distance1;
      this.ALLDATA.distance2 = thirdValues.distance2;
      this.ALLDATA.drawingDocumentsList = thirdValues.drawingDocumentsList;      
      this.ALLDATA.heightExcluding = thirdValues.heightExcluding;
      this.ALLDATA.heightIncluding = thirdValues.heightIncluding;
      this.ALLDATA.length = thirdValues.length;
      this.ALLDATA.natureOfWork = thirdValues.natureOfWork;
      this.ALLDATA.purposeOfRoad = thirdValues.purposeOfRoad;
      this.ALLDATA.remarks = thirdValues.remarks;
      this.ALLDATA.roadDocumentsList = thirdValues.roadDocumentsList ;
      this.ALLDATA.statusOfRoad = thirdValues.statusOfRoad;
      this.ALLDATA.structuralDesignDocumentsList = thirdValues.structuralDesignDocumentsList;
      this.ALLDATA.structuralStabilityCertificateDocumentsList = thirdValues.structuralStabilityCertificateDocumentsList;
      this.ALLDATA.sullageDocumentsList = thirdValues.sullageDocumentsList;
      this.ALLDATA.titleOfLandDocumentsList = thirdValues.titleOfLandDocumentsList;
      this.ALLDATA.typeOfRoad = thirdValues.typeOfRoad;
      this.ALLDATA.width = thirdValues.width;
      this.ALLDATA.widthOfRoad = thirdValues.widthOfRoad;
      this.nextStep()
     // console.log( this.ALLDATA);
    }
  }

  railwayFormFourthSubmit(){
      // console.log("first",this.railwayFormOne.value);
      // console.log("Second", this.railwayFormTwo.value);
      // console.log("Third", this.railwayFormThree.value);
       //console.log("fourth", this.railwayFormFourth.value);
    if (this.railwayFormFourth.invalid) {
      this.fileNotFound = true;
      return;
    }
    else {
      this.ALLDATA.buildingPlanReqDetailGenId = this.reqGenID;
      this.ALLDATA.createdBy = this.userDetails;    
      const fourthValues = this.railwayFormFourth.value;   
      this.ALLDATA.checkListDocumentsList = fourthValues.checkListDocumentsList;
      this.ALLDATA.declarationDocumentsList = fourthValues.declarationDocumentsList;
      this.ALLDATA.siteVerificationDocumentsList = fourthValues.siteVerificationDocumentsList;
      this.ALLDATA.stabilityCertificateDocumentsList = fourthValues.stabilityCertificateDocumentsList;    
     // console.log( this.ALLDATA);
      this.saveDocument( this.ALLDATA);


    //  this.nextStep();
      
    }
  }

  saveDocument(postData: any) {
    console.log(postData);
    this.spinerLoader = true;
    this.railwayFormOne.disable();
    this.railwayFormTwo.disable();
    this.railwayFormThree.disable();
    this.railwayFormFourth.disable();
    this.service.postRailway(this.apiConstant.Noc.saveFormRailwayNoc, postData).subscribe((res: any) => {
        console.log("saveEntrysaveEntrysaveEntry", res);
        const request = {
          "buildingPlanReqDetailGenId": this.reqGenID,
          "buildingPlanReqDetailId": this.requestId,
          railway: 'Y'
        }
        this.service.postService(API_PATH.postNocStatus, request).subscribe((res: any) => {
          console.log("succepostNocStatuspostNocStatusss", res);
          this.spinerLoader = false;
          if (this.isReferBack != '' || this.isReferBack != null || this.isReferBack != undefined) {
            this.backButton()
          } else {
            this.router.navigate(['../../saralSanction'], {
              relativeTo: this.activatedRoute,
              queryParams: {
                reqGenID: this.reqGenID,
                reqId: this.requestId
              }
            })
          }
        })
     
    }, error => {
      console.log("error-------------------:", error);
      console.log("error.message---------------------", error.message);
    });

  }
  backButton() {
    this.location.back();
  }


}
