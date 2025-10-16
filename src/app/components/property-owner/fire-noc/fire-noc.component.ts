import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-fire-noc',
  templateUrl: './fire-noc.component.html',
  styleUrls: ['./fire-noc.component.scss']
})
export class FireNocComponent {
  selectedIndex: number = 0;
  ownerDetailsForm!: FormGroup;
  applicantDetailsForm!: FormGroup;
  archiectDetailsForm!:FormGroup;
  apiConstant = API_PATH;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  spinerLoader: boolean = false;
  maxDob: Date;
  minDob: Date;
  isSuccess:boolean=false;
  fireNocData:any;
  salutation: any = ['Mr.', 'Ms.', 'Miss.', 'M/S.', 'Mrs.'];
  relationList: any = [
    { id: 1, value: 'Son Of' },
    { id: 2, value: 'Wife' },
    { id: 3, value: 'Daughter Of' },
  ];
  statesList = [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Delhi',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttarakhand',
    'Uttar Pradesh',
    'West Bengal',
  ]
  isApplicant:boolean=true;
  userDate = JSON.parse(localStorage.getItem('userData') || "{}");
  loginId:any;
  constructor(private fb: FormBuilder,
    private service: McdService,
    private router: Router,
  ) {
    let userData: any = localStorage?.getItem('userData');
    this.loginId = JSON.parse(userData)?.mcdApplicationUser?.biometricId;
    const today = new Date();
      this.maxDob = new Date(
        today.getFullYear() - 21,
        today.getMonth(),
        today.getDate()
      );
      this.minDob = new Date(
        today.getFullYear() - 70,
        today.getMonth(),
        today.getDate()
      );
  }

  ngOnInit() {
    this.buildOwnerDetailsForm();
    this.buildApplicantDetailsForm();
    this.buildArchitectDetailsForm();
    this.getArchitectList();
    this.viewRegisteredUser(this.loginId);
  }


  public tabChanged(tabChangeEvent: MatTabChangeEvent): void {
    this.selectedIndex = tabChangeEvent.index;
  }
  
  nextStep() {
    this.selectedIndex += 1;
  }

  previousStep() {
    this.selectedIndex -= 1;
  }
  valiReq() {
    return [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]
  }
  documentForm() {
    return (this.fb.group({
     docName: ['', [Validators.required]],
     docContentType: ['', [Validators.required]],
     docFileName: ['', [Validators.required]],
     docByteStream: [''],
     docUUID: ['']
   }))
 }

 createDocumentForm(){

  return (this.fb.group({
    docName: [''],
    docContentType: [''],
    docFileName: [''],
    docByteStream: [''],
    docUUID: ['']
  }))

 }

 uploadFile(event: any, formNames: any, formControlNames: any, fileName: any) {
  //this.fileTypeValidate = false;
  this.fileSizeValidate = false;
  var fileData = event.target.files[0];
  if (!fileData) {
    this.fileNotFound = true;
    formNames.get([formControlNames]).reset();
    // console.log('file not present');
    return;
  }
  // Checking File Extension is only PDF
  //let extensions = ['pdf', 'PDF'];
  //  let extensions = ['pdf', 'PDF','gif','jpg','jpeg','png'];
  // var ext = fileData.name.split('.').slice(-1)[0];
  let extensions = ['pdf','gif', 'jpg', 'jpeg', 'png'];
  let photoExt = ['gif', 'jpg', 'jpeg', 'png'];
  var ext = fileData.name.split('.').pop().toLowerCase();
  if((fileName=="Photograph")&&!(photoExt.includes(ext))){
    event.target.value = '';
    alert("The file type your're trying to upload is not allowed")
    return
  }
  console.log("extensions===", ext);
  if (!extensions.includes(ext)) {
    event.target.value = '';
    formNames.get([formControlNames]).reset();
    this.fileTypeValidate = true;
    this.fileSizeValidate = false;
    console.log('File type is incorrect.');
    return;
  }
  // Checking File Size of 5 Mb
  if (fileData.size > 5242880) {
    event.target.value = '';
    formNames.get([formControlNames]).reset();
    // this.fileTypeValidate = false;
    this.fileSizeValidate = true;
    console.log('File Size is more than 5 MB');
    return;
  }



  let reader = new FileReader();
  reader.readAsDataURL(fileData);
  var inputValue = ""
  reader.onload = (event: any) => {
    let jsonData = 
     ({
      docFileName: fileData.name.split('.')[0],
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      docName: fileName
    })
     let apiUrl=this.apiConstant.Plinth.byteStreamToUuid;
    this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
      setTimeout(() => {
        (formNames.get([formControlNames]).patchValue({
          docFileName: res.docFileName,
          docContentType: res.docContentType,
          docUUID: res.docUUID,
          docName: res.docName
        }))
      }, 500);

    });
  };
  
  }
  buildOwnerDetailsForm() {
    this.ownerDetailsForm = this.fb.group({
      salutation: ['Mr.', [Validators.required]],
      firstName: this.fb.control("", this.valiReq()),
      middleName: ['', [Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]],
      lastName: this.fb.control("", this.valiReq()),
      nationality: ['Indian', [Validators.required]],
      //nationality: [{ value: 'Indian', disabled: true }, [Validators.required]],
      dateOfBirth: [''],
      // landlineNumber: ['', [Validators.pattern("^(1\s|1|)?((\(\d{3}\))|\d{3})(\-|\s)?(\d{3})(\-|\s)?(\d{4})$")]],
      landLineNumber: ['', Validators.pattern("^((\\+91-?)|0)?[0-9]{15}$")],
      mobileNumber: ['', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      email: ['', [Validators.required, Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      altEmail: ['', [Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      aadharNo: ['', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^\d{12}$/)]],
      panNumber: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10),Validators.pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/)]],
      resAddress1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      resAddress2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6),Validators.pattern(/^[0-9]*$/)]],
      state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      officeAddress1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      officeAddress2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      officeCity: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      officePinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6),Validators.pattern(/^[0-9]*$/)]],
      officeState: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      propertyOwnership:this.documentForm()
    });
  }
  buildApplicantDetailsForm(){
    this.applicantDetailsForm = this.fb.group({
      dfsVer:[0],
      // salutation: ['', [Validators.required]],
      firstName: this.fb.control("", this.valiReq()),
      middleName: ['', [Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]],
      lastName: this.fb.control("", this.valiReq()),
      nationality: ['Indian', [Validators.required]],
      // dateOfBirth: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      landLineNo: ['', Validators.pattern("^((\\+91-?)|0)?[0-9]{15}$")],
      mobileNumber: ['', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      email: ['', [Validators.required, Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      altEmail: ['', [Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      aadharNo: ['', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^\d{12}$/)]], 
      panNumber: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10),Validators.pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/)]],
      resAddress1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      resAddress2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6),Validators.pattern(/^[0-9]*$/)]],
      state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      officeAddress1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      officeAddress2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      officeCity: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      officePinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6),Validators.pattern(/^[0-9]*$/)]],
      officeState: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      aadharCard: this.documentForm(),
      panCardFile: this.documentForm(),
      ownerPhoto:this.documentForm(),
      rentAgreement:this.documentForm()
    })
  }
  copyApplicantAddress(event: any): void {
    const isSameAddress = event.checked;
    if (isSameAddress) {
      this.applicantDetailsForm.controls['officeAddress1']?.setValue(this.applicantDetailsForm.controls['resAddress1']?.value);
      this.applicantDetailsForm.controls['officeAddress2']?.setValue(this.applicantDetailsForm.controls['resAddress2']?.value);
      this.applicantDetailsForm.controls['officeCity']?.setValue(this.applicantDetailsForm.controls['city']?.value);
      this.applicantDetailsForm.controls['officePinCode']?.setValue(this.applicantDetailsForm.controls['pinCode']?.value);
      this.applicantDetailsForm.controls['officeState']?.setValue(this.applicantDetailsForm.controls['state']?.value);

      // Disable official address fields
      this.applicantDetailsForm.get('officeAddress1')?.disable();
      this.applicantDetailsForm.get('officeAddress2')?.disable();
      this.applicantDetailsForm.get('officeCity')?.disable();
      this.applicantDetailsForm.get('officePinCode')?.disable();
      this.applicantDetailsForm.get('officeState')?.disable();
    } else {
      this.applicantDetailsForm.controls['officeAddress1']?.setValue('');
      this.applicantDetailsForm.controls['officeAddress2']?.setValue('');
      this.applicantDetailsForm.controls['officeCity']?.setValue('');
      this.applicantDetailsForm.controls['officePinCode']?.setValue('');
      this.applicantDetailsForm.controls['officeState']?.setValue('');
      // Enable official address fields
      this.applicantDetailsForm.get('officeAddress1')?.enable();
      this.applicantDetailsForm.get('officeAddress2')?.enable();
      this.applicantDetailsForm.get('officeCity')?.enable();
      this.applicantDetailsForm.get('officePinCode')?.enable();
      this.applicantDetailsForm.get('officeState')?.enable();
    }
  }
  copyOwnerAddress(event: any): void {
    const isSameAddress = event.checked;
    if (isSameAddress) {
      this.ownerDetailsForm.controls['officeAddress1']?.setValue(this.ownerDetailsForm.controls['resAddress1']?.value);
      this.ownerDetailsForm.controls['officeAddress2']?.setValue(this.ownerDetailsForm.controls['resAddress2']?.value);
      this.ownerDetailsForm.controls['officeCity']?.setValue(this.ownerDetailsForm.controls['city']?.value);
      this.ownerDetailsForm.controls['officePinCode']?.setValue(this.ownerDetailsForm.controls['pinCode']?.value);
      this.ownerDetailsForm.controls['officeState']?.setValue(this.ownerDetailsForm.controls['state']?.value);

      // Disable official address fields
      this.ownerDetailsForm.get('officeAddress1')?.disable();
      this.ownerDetailsForm.get('officeAddress2')?.disable();
      this.ownerDetailsForm.get('officeCity')?.disable();
      this.ownerDetailsForm.get('officePinCode')?.disable();
      this.ownerDetailsForm.get('officeState')?.disable();
    } else {
      this.ownerDetailsForm.controls['officeAddress1']?.setValue('');
      this.ownerDetailsForm.controls['officeAddress2']?.setValue('');
      this.ownerDetailsForm.controls['officeCity']?.setValue('');
      this.ownerDetailsForm.controls['officePinCode']?.setValue('');
      this.ownerDetailsForm.controls['officeState']?.setValue('');
      // Enable official address fields
      this.ownerDetailsForm.get('officeAddress1')?.enable();
      this.ownerDetailsForm.get('officeAddress2')?.enable();
      this.ownerDetailsForm.get('officeCity')?.enable();
      this.ownerDetailsForm.get('officePinCode')?.enable();
      this.ownerDetailsForm.get('officeState')?.enable();
    }
  }
  aadharName:any;
  panName:any;
  photoName:any;
  rentAgreementName:any
  isOwner:boolean=false;
  applicantDOB:any="";
  salutationName:any=""
  copyOwnerDetailsForm(event: any): void {
    const isSameAddress = event.checked;
    if (isSameAddress) {
      this.isOwner=true;
      this.applicantDetailsForm.disable();
      this.salutationName=this.ownerDetailsForm.controls['salutation']?.value;
      this.applicantDOB=this.ownerDetailsForm.controls['dateOfBirth']?.value;
      this.applicantDetailsForm.controls['salutation']?.setValue(this.ownerDetailsForm.controls['salutation']?.value);
      this.applicantDetailsForm.controls['firstName']?.setValue(this.ownerDetailsForm.controls['firstName']?.value);
      this.applicantDetailsForm.controls['middleName']?.setValue(this.ownerDetailsForm.controls['middleName']?.value);
      this.applicantDetailsForm.controls['lastName']?.setValue(this.ownerDetailsForm.controls['lastName']?.value);
      this.applicantDetailsForm.controls['nationality']?.setValue(this.ownerDetailsForm.controls['nationality']?.value);
      this.applicantDetailsForm.controls['dateOfBirth']?.setValue(this.ownerDetailsForm.controls['dateOfBirth']?.value);
      this.applicantDetailsForm.controls['mobileNumber']?.setValue(this.ownerDetailsForm.controls['mobileNumber']?.value);
      this.applicantDetailsForm.controls['email']?.setValue(this.ownerDetailsForm.controls['email']?.value);
      this.applicantDetailsForm.controls['landLineNo']?.setValue(this.ownerDetailsForm.controls['landLineNo']?.value);
      this.applicantDetailsForm.controls['altEmail']?.setValue(this.ownerDetailsForm.controls['altEmail']?.value);
      this.applicantDetailsForm.controls['aadharNo']?.setValue(this.ownerDetailsForm.controls['aadharNo']?.value);    
      this.applicantDetailsForm.controls['panNumber']?.setValue(this.ownerDetailsForm.controls['panNumber']?.value);
      this.applicantDetailsForm.controls['resAddress1']?.setValue(this.ownerDetailsForm.controls['resAddress1']?.value);
      this.applicantDetailsForm.controls['resAddress2']?.setValue(this.ownerDetailsForm.controls['resAddress1']?.value);
      this.applicantDetailsForm.controls['city']?.setValue(this.ownerDetailsForm.controls['city']?.value);
      this.applicantDetailsForm.controls['pinCode']?.setValue(this.ownerDetailsForm.controls['pinCode']?.value);
      this.applicantDetailsForm.controls['state']?.setValue(this.ownerDetailsForm.controls['state']?.value);
      this.applicantDetailsForm.controls['officeAddress1']?.setValue(this.ownerDetailsForm.controls['officeAddress1']?.value);
      this.applicantDetailsForm.controls['officeAddress2']?.setValue(this.ownerDetailsForm.controls['officeAddress2']?.value);
      this.applicantDetailsForm.controls['officeCity']?.setValue(this.ownerDetailsForm.controls['officeCity']?.value);
      this.applicantDetailsForm.controls['officePinCode']?.setValue(this.ownerDetailsForm.controls['officePinCode']?.value);
      this.applicantDetailsForm.controls['officeState']?.setValue(this.ownerDetailsForm.controls['officeState']?.value);
      this.aadharName=this.allStoredData.Documents.aadharCard.docName;
      this.panName=this.allStoredData.Documents.pancard.docName;
      this.photoName=this.allStoredData.Documents.photoGraph.docName;
      this.rentAgreementName=this.ownerDetailsForm.controls['propertyOwnership']?.value.docFileName
      this.applicantDetailsForm.controls['ownerPhoto']?.setValue(this.ownerDetailsForm.controls['ownerPhoto']?.value);
      this.applicantDetailsForm.controls['rentAgreement']?.setValue(this.ownerDetailsForm.controls['propertyOwnership']?.value);
      this.applicantDetailsForm.controls['panCardFile']?.setValue(this.ownerDetailsForm.controls['panCardFile']?.value);
      this.applicantDetailsForm.controls['aadharCard']?.setValue(this.ownerDetailsForm.controls['aadharCard']?.value);
       
      
    } else {
      this.isOwner=false;
      this.applicantDetailsForm.enable();
      this.applicantDetailsForm.controls['salutation']?.setValue('');
      this.applicantDetailsForm.controls['firstName']?.setValue('');
      this.applicantDetailsForm.controls['middleName']?.setValue('');
      this.applicantDetailsForm.controls['lastName']?.setValue('');
      // this.applicantDetailsForm.controls['nationality']?.setValue('');
      this.applicantDetailsForm.controls['dateOfBirth']?.setValue('');
      this.applicantDetailsForm.controls['mobileNumber']?.setValue('');
      this.applicantDetailsForm.controls['email']?.setValue('');
      this.applicantDetailsForm.controls['landLineNo']?.setValue('');
      this.applicantDetailsForm.controls['altEmail']?.setValue('');
      this.applicantDetailsForm.controls['aadharNo']?.setValue('');    
      this.applicantDetailsForm.controls['panNumber']?.setValue('');
      this.applicantDetailsForm.controls['resAddress1']?.setValue('');
      this.applicantDetailsForm.controls['resAddress2']?.setValue('');
      this.applicantDetailsForm.controls['city']?.setValue('');
      this.applicantDetailsForm.controls['pinCode']?.setValue('');
      this.applicantDetailsForm.controls['state']?.setValue('');
      this.applicantDetailsForm.controls['officeAddress1']?.setValue('');
      this.applicantDetailsForm.controls['officeAddress2']?.setValue('');
      this.applicantDetailsForm.controls['officeCity']?.setValue('');
      this.applicantDetailsForm.controls['officePinCode']?.setValue('');
      this.applicantDetailsForm.controls['officeState']?.setValue('');
    }

  
  }

  ownerDetailsSubmit() {
    if(this.ownerDetailsForm.invalid){
      this.fileNotFound = true;
      return
    }else{
      this.fileNotFound = false;
      this.nextStep();
    }
  }
  applicantDetailSubmit(){
    if(this.applicantDetailsForm.invalid){
      this.fileNotFound =true;
      return
    }else{
      this.fileNotFound = false;
      this.nextStep();
    }
  }
  // CHECK MOBILE EXIST
  checkMobileVerified() {
    // http://111.93.47.75:9012/SE/registration/SEcheckMobileNo?mobileNo=9811038352
    const mobileNumber = this.ownerDetailsForm.get('mobileNumber')?.value;
    if (mobileNumber.length === 10) {
      const linkref = "?mobileNo=";
      const apiUrl = `${API_PATH.Registration.verifyMobile}${linkref}`;
      this.service.getDataService(apiUrl, mobileNumber).subscribe((res: any) => {
        // console.log("responseData======", res);
        if (res.message.includes("TRUE")) {
          this.ownerDetailsForm.get('mobileNumber')?.setErrors({ 'mobileExists': true });
        } else {
          this.ownerDetailsForm.get('mobileNumber')?.setErrors(null);
        }
      });
    }
  }
  // CHECK PAN-CARD EXIST
  checkpanExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckpanNumber?panNumber=BEIPK3418P 
    const panNumber = this.ownerDetailsForm.get('panNumber')?.value;
    if (panNumber.length === 10) {
      const linkref = "?panNumber=";
      const apiUrl = `${API_PATH.Registration.verifyPanNumber}${linkref}`;
      this.service.getDataService(apiUrl, panNumber).subscribe((res: any) => {
        console.log("responseData======", res);
        if (res.message.includes("TRUE")) {
          this.ownerDetailsForm.get('panNumber')?.setErrors({ 'panExists': true });
        } else {
          this.ownerDetailsForm.get('panNumber')?.setErrors(null);
        }
      });
    }
  }
  // CHECK AADHAR EXIST
  checkAadharExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckAadharNumber?aadharNumber=876565456724
    const aAdharNumber = this.ownerDetailsForm.get('aadharNo')?.value;
    console.log("Hello", aAdharNumber);
    if (aAdharNumber.length === 12) {
      const linkref = "?aadharNo=";
      const apiUrl = `${API_PATH.Registration.verifyAadharNumber}${linkref}`;
      this.service.getDataService(apiUrl, aAdharNumber).subscribe((res: any) => {
        console.log("responseData======", res);
        if (res.message.includes("TRUE")) {
          this.ownerDetailsForm.get('aadharNo')?.setErrors({ 'AadharExist': true });
        } else {
          this.ownerDetailsForm.get('aadharNo')?.setErrors(null);
        }
      });
    }
  }
  onInputChange(event: any): void {
    const inputValue = event.target.value.toUpperCase();
    this.ownerDetailsForm.get('panNumber')?.setValue(inputValue);
  }

  buildArchitectDetailsForm() {
    this.archiectDetailsForm = this.fb.group({
        architectNo: ['',[Validators.required]],
        nameArchitect: ['', [Validators.required]],
        COARegistrationNo: ['', [Validators.required]],
        mobileNumberArchitect: [''],
        landLineNo:[''],
        emailIdArchitect: ['', [Validators.required]],
        alternateEmail:[''],
        address:[''],
        regValidMonth:[''],
        regValidYear:[''],
        validation:['',[Validators.required]]

      })  
  }

  clubbedProfiles: any=[];
  filteredArchitect:any;
  architectDetail(licenceNo:any){
    let requestData: any = '?licenceNo=' + licenceNo.value[0];
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data;
        console.log("res.data[0]", res.data);
        this.archiectDetailsForm.patchValue({
          nameArchitect: (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName),
          COARegistrationNo: licenceNo.value[0],
          mobileNumberArchitect: Number(data.mobileNo) || 0,
          landLineNo:Number(data.landlineNo) || "NA",
          emailIdArchitect: data.email || "NA",
          alternateEmail:data.alternateEmail || "NA",
          address: data.address || "NA",
          validation:(data.validMonth+"/"+data.validYear) || "NA",
          regValidMonth: data.validMonth || "NA",
          regValidYear: data.validYear || "NA",
        });

        // (this.superVisorDetails as FormGroup).disable();
        // (this.superVisorDetails as FormGroup).get(['licenseNum'])?.enable()
        // console.log("this.superVisorDetails.", this.superVisorDetails.getRawValue());
      }
    })

  }

  getArchitectList(){
    this.spinerLoader = true;
    this.service.getServe(API_PATH.propertyOwner.getArchitect).subscribe((res: any) => {
      if(res){
        this.spinerLoader = false;
        this.clubbedProfiles = res.data;
        this.filteredArchitect = this.clubbedProfiles.slice();
      }
    },(error) => {
      this.spinerLoader = true;
    })
  }
  archiectDetailSubmit(){
    if(this.archiectDetailsForm.invalid){
      return
    }else{
      this.saveFireNOC();
    }
  }
  planGenId:any;
  saveFireNOC(){
    let aadhar = {}
    let pancard = {}
    let ownerPhoto = {}
    let rentAgreement  = {}
    if(this.isOwner){
      const documentsData = this.allStoredData.Documents
       aadhar = {
            "docName":documentsData.aadharCard.docName,          
            "docContentType": "pdf",
            "docFileName": documentsData.aadharCard.docName,
            "docByteStream": "",
            "docUUID":documentsData.aadharCard.docUuid
      }
       pancard = {
        "docName":documentsData.pancard.docName,          
        "docContentType": "pdf",
        "docFileName": documentsData.pancard.docName,
        "docByteStream": "",
        "docUUID":documentsData.pancard.docUuid
      }
       ownerPhoto = {
        "docName":documentsData.photoGraph.docName,          
        "docContentType": documentsData.photoGraph.docType,
        "docFileName": documentsData.photoGraph.docName,
        "docByteStream": "",
        "docUUID":documentsData.photoGraph.docUuid
      }
       rentAgreement = {
        "docName":this.ownerDetailsForm.controls['propertyOwnership']?.value.docName,          
        "docContentType": "pdf",
        "docFileName": this.ownerDetailsForm.controls['propertyOwnership']?.value.docFileName,
        "docByteStream": "",
        "docUUID":this.ownerDetailsForm.controls['propertyOwnership']?.value.docUUID
      }
      this.applicantDetailsForm.controls['aadharCard']?.setValue(aadhar);
      this.applicantDetailsForm.controls['panCardFile']?.setValue(pancard);
      this.applicantDetailsForm.controls['ownerPhoto']?.setValue(ownerPhoto);
      this.applicantDetailsForm.controls['rentAgreement']?.setValue(rentAgreement);
      //this.ownerDetailsForm.controls['officeState']?.setValue();
    }
    else{
      const documentsData = this.allStoredData.Documents
      aadhar = {
           "docName":documentsData.aadharCard.docName,          
           "docContentType": "pdf",
           "docFileName": documentsData.aadharCard.docName,
           "docByteStream": "",
           "docUUID":documentsData.aadharCard.docUuid
     }
      pancard = {
       "docName":documentsData.pancard.docName,          
       "docContentType": "pdf",
       "docFileName": documentsData.pancard.docName,
       "docByteStream": "",
       "docUUID":documentsData.pancard.docUuid
     }
      ownerPhoto = {
       "docName":documentsData.photoGraph.docName,          
       "docContentType": documentsData.photoGraph.docType,
       "docFileName": documentsData.photoGraph.docName,
       "docByteStream": "",
       "docUUID":documentsData.photoGraph.docUuid
     }
      rentAgreement = {
       "docName":this.ownerDetailsForm.controls['propertyOwnership']?.value.docName,          
       "docContentType": "pdf",
       "docFileName": this.ownerDetailsForm.controls['propertyOwnership']?.value.docFileName,
       "docByteStream": "",
       "docUUID":this.ownerDetailsForm.controls['propertyOwnership']?.value.docUUID
     }
    }
     let saveFireNocJson={
      "applicantDetailsModel":this.applicantDetailsForm.value,
       "requestModel":{
        "dfsVer": 0,
        "firstName": this.ownerDetailsForm.controls['firstName'].value,
        "lastName": this.ownerDetailsForm.controls['lastName'].value,
        "ownerDob": this.ownerDetailsForm.controls['dateOfBirth'].value,
        "nationality": this.ownerDetailsForm.controls['nationality'].value,
        "landlineNo": this.ownerDetailsForm.controls['landLineNumber'].value,
        "mobileNo": this.ownerDetailsForm.controls['mobileNumber'].value,
        "ownerEmail": this.ownerDetailsForm.controls['email'].value,
        "alternateEmail": this.ownerDetailsForm.controls['altEmail'].value,
        "aadhaar_card_no": this.ownerDetailsForm.controls['aadharNo'].value,
        "panNumber": this.ownerDetailsForm.controls['panNumber'].value,
        "ownerAddress1": this.ownerDetailsForm.controls['resAddress1'].value,
        "ownerAddress2": this.ownerDetailsForm.controls['resAddress2'].value,
        "city": this.ownerDetailsForm.controls['city'].value,
        "pincode": this.ownerDetailsForm.controls['pinCode'].value,
        "state": this.ownerDetailsForm.controls['state'].value,
        "officAddress1": this.ownerDetailsForm.controls['officeAddress1'].value,
        "officAddress2": this.ownerDetailsForm.controls['officeAddress2'].value,
        "officeCity": this.ownerDetailsForm.controls['officeCity'].value,
        "officePincode": this.ownerDetailsForm.controls['officePinCode'].value,
        "officeState": this.ownerDetailsForm.controls['officeState'].value,
        "createdBy": this.archiectDetailsForm.controls['COARegistrationNo'].value,
        "seName": '',
        "seLicNo": '',
        "seMobileNo": '',
        "seEmailId": '',
        "status": '',
        "flag": "",
        "transactionNo": "",
        "transactionDtm": "",
        "renewalVersion": 0,
        "amount": 0,
        "receiptNo": "",
        "updateDtm": "",
        "receiptName": "",
        "receiptUuid": "",
        "inspectionDate": "",
        "processInstanceGenId": 0,
        "archLoginId":this.archiectDetailsForm.controls['COARegistrationNo'].value,
        "ownerLoginId":this.loginId,
        "uploadCertificate": {},
        // "aadharCard": this.ownerDetailsForm.controls['aadharCard'].value,
        // "panCardFile": this.ownerDetailsForm.get('panCardFile')?.value,
        // "ownerPhoto": this.ownerDetailsForm.controls['ownerPhoto'].value,
        // "propertyOwnership": this.ownerDetailsForm.controls['propertyOwnership'].value,
        "aadharCard": aadhar,
        "panCardFile": pancard,
        "ownerPhoto": ownerPhoto,
        "propertyOwnership": rentAgreement,
        "middleName": this.ownerDetailsForm.controls['middleName'].value,
        "issuedDtm": '',
       }
     }
     this.spinerLoader = true;
     
     let url=this.apiConstant.propertyOwner.saveFirenocOAA;
     this.service.postService(url, saveFireNocJson).subscribe((res: any) => {
        console.log('successfull--res', res);
        this.spinerLoader = false;
        this.fireNocData=res.data;
        this.planGenId = this.fireNocData?.planGenId;
        if(this.fireNocData){
          this.isSuccess=true;
        }
      })
  }

  openRequest(planGenId:any){
    const base_url = window.location.href.replace(/\/login$/, '/');
    console.log("base_url",base_url);
    const URL = `${base_url}/view/${planGenId}`;  
    console.log("URL=====",URL);  
    // let URL = `/user-registration/SE/view?user=${loginId}`;
    window.open(URL, '_blank');
  }

  allStoredData:any;
  viewRegisteredUser(loginId: any) {
    let url ='?loginId='+loginId
    this.service.viewOwnerRegisterData(url).subscribe((res: any) => {
           console.log("viewRegisteredUser",res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          this.allStoredData = res['data'];
          this.setOwnerDetail(this.allStoredData?.cmnOwnwerPersonalDetails,this.allStoredData?.residentialAddress,this.allStoredData?.officialAddress);
        }
      )
  }

  
  downloadFileDocUUIDPdf(name: string, uuid: string, contentType: string) {
    // alert()
    console.log("name------------------------>",)
    const request = {

      "docContentType": "",
      "docName": "",
      "docByteStream": "",
      "docFileName": "",
      "docUUID": uuid,
      "docId": null

    }
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");
      // alert("")

      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream
      a.download = `${name}.${contentType}`
      a.click();
    })
  }

  setOwnerDetail(data:any,residentialAddress:any,officialAddress:any){
    this.ownerDetailsForm.controls['firstName']?.setValue(data['firstName']);
    this.ownerDetailsForm.controls['middleName']?.setValue(data['middleName']);
    this.ownerDetailsForm.controls['lastName']?.setValue(data['lastName']);
    this.ownerDetailsForm.controls['nationality']?.setValue('Indian');
    this.ownerDetailsForm.controls['dateOfBirth']?.setValue(data['dob']);
    this.ownerDetailsForm.controls['mobileNumber']?.setValue(data['mobileNumber']);
    this.ownerDetailsForm.controls['email']?.setValue(data['emailId']);
    this.ownerDetailsForm.controls['landLineNo']?.setValue(data['landLineNo']);
    this.ownerDetailsForm.controls['altEmail']?.setValue(data['altEmail']);
    this.ownerDetailsForm.controls['aadharNo']?.setValue(data['aadharNumber']);    
    this.ownerDetailsForm.controls['panNumber']?.setValue(data['pancard']);

    this.ownerDetailsForm.controls['resAddress1']?.setValue(residentialAddress['address1']);
    this.ownerDetailsForm.controls['resAddress2']?.setValue(residentialAddress['address2']);
    this.ownerDetailsForm.controls['city']?.setValue(residentialAddress['city']);
    this.ownerDetailsForm.controls['pinCode']?.setValue(residentialAddress['pin']);
    this.ownerDetailsForm.controls['state']?.setValue(residentialAddress['state']);
    this.ownerDetailsForm.controls['officeAddress1']?.setValue(officialAddress['address1']);
    this.ownerDetailsForm.controls['officeAddress2']?.setValue(officialAddress['address2']);
    this.ownerDetailsForm.controls['officeCity']?.setValue(officialAddress['city']);
    this.ownerDetailsForm.controls['officePinCode']?.setValue(officialAddress['pin']);
    this.ownerDetailsForm.controls['officeState']?.setValue(officialAddress['state']);

  }

}
