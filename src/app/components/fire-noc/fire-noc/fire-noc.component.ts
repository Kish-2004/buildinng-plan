import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl, FormArray } from '@angular/forms';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-fire-noc',
  templateUrl: './fire-noc.component.html',
  styleUrls: ['./fire-noc.component.scss']
})
export class FireNOCComponent {
  selectedIndex: number = 0;
  ownerDetailsForm!: FormGroup;
  // ownerAddressDetailsForm!: FormGroup;
  applicantDetailsForm!: FormGroup;
  archiectDetailsForm!:FormGroup;
  SEDetailsForm!:FormGroup;
  sanctionDetailsForm!:FormGroup;
  propertyDetailsForm!:FormGroup;
  floorDetailsForm!:FormGroup;
  firServicesNocFormPart1!: FormGroup;
  firServicesNocFormPart2!: FormGroup;
  firServicesNocFormPart3!: FormGroup;
  firServicesNocFormPart4!: FormGroup;
  firServicesNocFormPart5!: FormGroup;
  establishmentDetailsForm!:FormGroup;
  fireProtection!: boolean;
  apiConstant = API_PATH;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  spinerLoader: boolean = false;
  maxDob: Date;
  minDob: Date;
  isSuccess:boolean=false;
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
  filteredLicence:any;
  clubbedProfiles:any=[];
  buildingTypes:any=[];
  buildingType: any = [];
  buildingSubTypes: any = [];
  totalNoFloors:any=[];
  totalNoBasements:any=[1,2,3];
  //listFloors:any=[];
  zoneData: any = [];
  wardData: any = [];
  colonyData: any = [];
  districtData:any = [];
  businessType:any=["Institution","Coaching Center","Training Institute","Education Institution"];
  attechmentDocument!: FormGroup;
  getDataFromNavigation:any;
  divisionValues: any = [{ "name": "East Delhi", "id": 1 },
    { "name": "North West Delhi", "id": 2 },
    { "name": "West Delhi", "id": 3 },
    { "name": "South West Delhi", "id": 4 },
    { "name": "South Delhi", "id": 5 },
    { "name": "Central Delhi", "id": 6 }];
    minIssueDate: Date | null = null;
  declarationCheck: boolean = false;
  loginId: any;

  constructor(private fb: FormBuilder,
    private service: McdService,
    private router: Router,
    private route: ActivatedRoute) {
      let userData: any = localStorage?.getItem('userData');
    this.loginId = JSON.parse(userData)?.mcdApplicationUser?.biometricId;
    this.getDataFromNavigation = this.router.getCurrentNavigation()?.extras?.state;
    const today = new Date();
      this.maxDob = new Date(
        today.getFullYear() - 21,
        today.getMonth(),
        today.getDate()
      );
      this.minDob = new Date(
        today.getFullYear() - 100,
        today.getMonth(),
        today.getDate()
      );
      for(let i=1;i<=99;i++){
        this.totalNoFloors.push(i);
      }
    
      route.params.subscribe(params => {
        this.planGenId = params['planGenId'];
      });
  }

  ngOnInit() {
    this.buildOwnerDetailsForm();
    // this.buildOwnerAddressDetailsForm();
    this.buildArchitectDetailsForm();
    this.buildSEDetailsForm();
    this.getSE();
    this.buildsanctionDetailsForm();
    this.getDropdown();
    this.getZone();
    this.buildEstablishmentForm();
    this.buildPropertyDetailsForm();
    this.buildNocFormPart1();
    this.buildNocFormPart2();
    this.buildNocFormPart3();
    this.buildNocFormPart4();
    this.buildNocFormPart5();
    this.attechmentDocumentForm();
    this.buildApplicantDetailsForm();
    this.ownersData(this.planGenId);
    this.applicantData(this.planGenId);
  }

  onSanctionDateChange(date: Date) {
    this.minIssueDate =  new Date(date); // Set min date for issue date
  }

  get listFloors(): FormArray {
    return this.propertyDetailsForm.get('floors') as FormArray;
  }

  get listBasements(): FormArray {
    return this.propertyDetailsForm.get('basement') as FormArray;
  }

  get listClass(): FormArray {
    return this.establishmentDetailsForm.get('class') as FormArray;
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
  buildOwnerDetailsForm() {
    this.ownerDetailsForm = this.fb.group({
      salutation: ['', [Validators.required]],
      firstName: this.fb.control("", this.valiReq()),
      middleName: ['', [Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]],
      lastName: this.fb.control("", this.valiReq()),
      nationality: ['Indian', [Validators.required]],
      //nationality: [{ value: 'Indian', disabled: true }, [Validators.required]],
      dateOfBirth: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      // landlineNumber: ['', [Validators.pattern("^(1\s|1|)?((\(\d{3}\))|\d{3})(\-|\s)?(\d{3})(\-|\s)?(\d{4})$")]],
      landLineNumber: ['', Validators.pattern("^((\\+91-?)|0)?[0-9]{15}$")],
      mobileNumber: ['', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      email: ['', [Validators.required, Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      altEmail: ['', [Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      aadharNo: ['', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^\d{12}$/)]],
      aadharCard: [''],
      panNumber: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10),Validators.pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/)]],
      panCardFile: [''],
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
      ownerPhoto:[''],
      propertyOwnership:['']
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
      aadharCard: [''],
      panCardFile: [''],
      ownerPhoto:[''],
      rentAgreement:['']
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
      this.aadharName=this.ownerDetailsForm.controls['aadharCard'].value.docFileName;
      this.panName=this.ownerDetailsForm.controls['panCardFile']?.value.docFileName;
      this.photoName=this.ownerDetailsForm.controls['ownerPhoto']?.value.docFileName;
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

  // buildOwnerAddressDetailsForm() {
  //   this.ownerAddressDetailsForm = this.fb.group({
  //     residentialAddress: this.fb.group({
  //       address1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
  //       address2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
  //       state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
  //       city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
  //       pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6),Validators.pattern(/^[0-9]*$/)]],
  //     }),
  //     officialAddress: this.fb.group({
  //       address1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
  //       address2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
  //       state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
  //       city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
  //       pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6),Validators.pattern(/^[0-9]*$/)]],
  //     }),
  //     isSameAddress: this.isSameAddressControl

  //   });

  //   // Initialize officialAddress with default values
  //   this.ownerAddressDetailsForm.get('officialAddress')?.setValue({
  //     address1: '',
  //     address2: '',
  //     state: '',
  //     city: '',
  //     pinCode: ''
  //   });
  // }

  // public isSameAddressControl: FormControl = new FormControl(false);
  // copyAddress(event: any): void {
  //   const isSameAddress = event.checked;
  //   if (isSameAddress) {
  //     const residentialAddress = this.ownerAddressDetailsForm.get('residentialAddress')?.value;
  //     this.ownerAddressDetailsForm.get('officialAddress')?.patchValue(residentialAddress);

  //     // Disable official address fields
  //     this.ownerAddressDetailsForm.get('officialAddress')?.disable();
  //   } else {
  //     // Enable official address fields
  //     this.ownerAddressDetailsForm.get('officialAddress')?.enable();
  //   }
  // }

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
  let extensions = ['pdf', 'gif', 'jpg', 'jpeg', 'png','dwg'];
  var ext = fileData.name.split('.').pop().toLowerCase();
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

  ownerDetailsSubmit() {
    console.log("this is the list of floors----------------->",this.listFloors)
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
  SEDetailSubmit(){
    if(this.SEDetailsForm.invalid){
      this.fileNotFound =true;
      return
    }else{
      this.fileNotFound = false;
      this.nextStep();
    }
  }
  sanctionDetailsSubmit(){
    if(this.sanctionDetailsForm.invalid){
      this.fileNotFound = true;
      return
    }else{
      this.fileNotFound = false;
      this.nextStep();
    }
  }
  propertyDetailsSubmit(){
    console.log("list of floors----------------->",this.listFloors)
    if(this.propertyDetailsForm.invalid){
      this.fileNotFound=true;
      return
    }else{
      this.fileNotFound = false;
      this.nextStep();
    }
  }
  establishmentDetailsSubmit(){
    console.log("this is the area class room------------------->",this.establishmentDetailsForm.value)
    console.log("this is the area class room------------------->",this.listClass)
    if(this.establishmentDetailsForm.invalid){
      this.fileNotFound=true;
      return
    }else{
      this.fileNotFound = false;
      this.nextStep();
    }
  }

  // CHECK MOBILE EXIST
  checkMobileVerified() {
    // http://111.93.47.75:9012/SE/registration/SEcheckMobileNo?mobileNo=9811038352
    const mobileNumber = "" + this.ownerDetailsForm.get('mobileNumber')?.value;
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
    const aAdharNumber = "" + this.ownerDetailsForm.get('aadharNo')?.value;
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
      architectNo: [''],
      nameArchitect: [''],
      COARegistrationNo: [''],
      mobileNumberArchitect: [''],
      landLineNo: [''],
      emailIdArchitect: [''],
      alternateEmail: [''],
      address: [''],
      regValidMonth: [''],
      regValidYear: [''],
      validation: ['']
    })  
  }
  buildSEDetailsForm(){
    this.SEDetailsForm = this.fb.group({
      nameSE: [''],
      licenceNo: ['', [Validators.required]],
      licenseIssusedDate: [''],
      mobileNumberArchitect: [''],
      emailIdArchitect: [''],
      uploadCertificate:this.documentForm()
    })
  }
  buildsanctionDetailsForm(){
    this.sanctionDetailsForm = this.fb.group({
      sanctionPlanId:['', [Validators.required]],
      sanctionDate:['', [Validators.required]],
      sanctionNo:['', [Validators.required]],
      sanctionIssuanceDate:['', [Validators.required]],
      sanctionPlan:this.documentForm(),
      sanctionLetter:this.documentForm(),
      completionCertificateIssued:['N',[Validators.required]],
      completionPlanIssuedID:[''],
      certificateIssuanceDate:[''],
      completionCertificate:this. createDocumentForm(),
      completionPlan:this. createDocumentForm(),
      AltPlanReleased:['N',[Validators.required]],
      alterationID:[''],
      altDate:[''],
      altPlanDoc:this.createDocumentForm(),
      alterationLetter:this.createDocumentForm(),
      regularized:['N',[Validators.required]],
      regularizationId:[''],
      regularizationDate:[''],
      regularizationPlan:this.createDocumentForm(),
      regularizationLetter:this.createDocumentForm(),
      drawingVerified:this.createDocumentForm(),
      structureStabilityCertificate:this.createDocumentForm(),
      // completionCertificateDate:['',[Validators.required]]
    })
  }
  buildPropertyDetailsForm(){
    this.propertyDetailsForm=this.fb.group({
      type:['',[Validators.required]],
      subType:['',[Validators.required]],
      other:['',[Validators.required]],
      propertyNo:['',[Validators.required]],
      plotArea:['',[Validators.required]],
      totalFloor:['',[Validators.required]],
      totalBasement:[''],
      stiltFloorAvailable:['N',[Validators.required]],
      stiltArea:[''],
      availableParkingArea:['N',[Validators.required]],
      parkingArea:[''], 
      // floor:[''],
      // district:[''],
      propertyZone:['',[Validators.required]],
      propertyWard:['',[Validators.required]],
      propertyColony:['',[Validators.required]],
      propertyBlock:['',[Validators.required]],
      address1:['',[Validators.required]],
      address2:['',[Validators.required]],
      city:['',[Validators.required]],
      pincode:['',[Validators.required]],
      state:['',[Validators.required]],
      floodingPoint:['N',[Validators.required]],
      latitude:['',[Validators.pattern(/^[0-9]{2,3}\.[0-9]{5,12}$/),Validators.required]],
      longitude:['',[Validators.pattern(/^[0-9]{2,3}\.[0-9]{5,12}$/),Validators.required]],
      // floors: this.fb.array([
      //   this.fb.group({
      //     floorNumber: ['floor 0'],
      //     floorArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      // })
      // ]),
      floors: this.fb.array([]),
      basement:this.fb.array([]),
     
    });
  }
  isStiltFloor:boolean=true;
  checkStiltFloor(event:any){
    if(event.value=='N'){
      this.propertyDetailsForm.removeControl('stiltArea');
      this.isStiltFloor=true;
    }else{
      this.propertyDetailsForm.get(['stiltArea'])?.setValidators([Validators.required]);
      this.isStiltFloor=false;
    }
    this.propertyDetailsForm.get(['stiltArea'])?.updateValueAndValidity()
  }
  isParkingArea:boolean=true;
  checkParkingArea(event:any){
    if(event.value=='N'){
      this.propertyDetailsForm.removeControl('parkingArea');
      this.isParkingArea=true;
    }else{
      this.propertyDetailsForm.get(['parkingArea'])?.setValidators([Validators.required]);
      this.isParkingArea=false;
    }
    this.propertyDetailsForm.get(['parkingArea'])?.updateValueAndValidity()
  }

  buildEstablishmentForm(){
    this.establishmentDetailsForm=this.fb.group({
      coachingName:['',[Validators.required]],
      businessType:['',[Validators.required]],
      other:['',[Validators.required]],
      whtCoachingRegstr:['N',[Validators.required]],
      registerDate:[''],
      regNo:[''],
      gstNo:['',[Validators.required]],
      totalStudent:['',[Validators.required]],
      // totalNoStudent:[0,[Validators.required]],
      totalClassRoom:['',[Validators.required]],
      gstregistration:this.documentForm(),
      registrationCertificate:this.documentForm(),
      photographBuilding:this.documentForm(),
      class:this.fb.array([])
      
    })
  }
    // "whtCoachingRegstr": "s",
    // "regNo": "s",
    // "gstNo": "s",
    // "totalStudent": 0,
    // "regCertificate": "s",
    // "gstRegDoc": "s",
    // "buildPhoto": "s",
    // "crtDtm": "2024-08-18T23:28:00.763Z",
    // "totalClassRoom": 0,
   
  isCRDate:boolean=true;
  checkCRDate(event:any){
    if(event.value=='N'){
      this.sanctionDetailsForm.removeControl('dateOfRegistration');
      this.isCRDate=true;
    }else{
      this.sanctionDetailsForm.get(['dateOfRegistration'])?.setValidators([Validators.required]);
      this.isCRDate=false;
    }
  }
  getSE() {
    let requestData;
    this.service.getService(this.apiConstant.SE2LicenceNo, requestData).subscribe((res: any) => {
      this.clubbedProfiles = res.data;
        this.filteredLicence = this.clubbedProfiles.slice();
      if (res.flag == 200) {
      }
    })
  
  }
   
  setDocumnetValidator(){
   if(!this.isCPIID){
    const compeCertficate = this.sanctionDetailsForm.get('completionCertificate')
    const compCertPlan = this.sanctionDetailsForm.get('completionPlan')
    compeCertficate?.get(['docName'])?.setValidators([Validators.required]);
    compeCertficate?.get(['docContentType'])?.setValidators([Validators.required]);
    compeCertficate?.get(['docFileName'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docName'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docContentType'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docFileName'])?.setValidators([Validators.required]);
   
   compeCertficate?.get(['docName'])?.updateValueAndValidity();
   compeCertficate?.get(['docContentType'])?.updateValueAndValidity();
   compeCertficate?.get(['docFileName'])?.updateValueAndValidity();
   compCertPlan?.get(['docName'])?.updateValueAndValidity();
    compCertPlan?.get(['docContentType'])?.updateValueAndValidity();
    compCertPlan?.get(['docFileName'])?.updateValueAndValidity();
   }
  }
  
  setDocumentAltrvalidator(){
    const compeCertficate = this.sanctionDetailsForm.get('altPlanDoc')
    const compCertPlan = this.sanctionDetailsForm.get('alterationLetter')
    compeCertficate?.get(['docName'])?.setValidators([Validators.required]);
    compeCertficate?.get(['docContentType'])?.setValidators([Validators.required]);
    compeCertficate?.get(['docFileName'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docName'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docContentType'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docFileName'])?.setValidators([Validators.required]);
   
   compeCertficate?.get(['docName'])?.updateValueAndValidity();
   compeCertficate?.get(['docContentType'])?.updateValueAndValidity();
   compeCertficate?.get(['docFileName'])?.updateValueAndValidity();
   compCertPlan?.get(['docName'])?.updateValueAndValidity();
    compCertPlan?.get(['docContentType'])?.updateValueAndValidity();
    compCertPlan?.get(['docFileName'])?.updateValueAndValidity();
  }

  setRegularizeDocumentvalidator(){
    const compeCertficate = this.sanctionDetailsForm.get('regularizationPlan')
    const compCertPlan = this.sanctionDetailsForm.get('regularizationLetter')
    const drawingVerified = this.sanctionDetailsForm.get('drawingVerified')
    const strctrStabCertificate = this.sanctionDetailsForm.get('structureStabilityCertificate')

    compeCertficate?.get(['docName'])?.setValidators([Validators.required]);
    compeCertficate?.get(['docContentType'])?.setValidators([Validators.required]);
    compeCertficate?.get(['docFileName'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docName'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docContentType'])?.setValidators([Validators.required]);
    compCertPlan?.get(['docFileName'])?.setValidators([Validators.required]);
    drawingVerified?.get(['docName'])?.setValidators([Validators.required]);
    drawingVerified?.get(['docContentType'])?.setValidators([Validators.required]);
    drawingVerified?.get(['docFileName'])?.setValidators([Validators.required]);
    strctrStabCertificate?.get(['docName'])?.setValidators([Validators.required]);
    strctrStabCertificate?.get(['docContentType'])?.setValidators([Validators.required]);
    strctrStabCertificate?.get(['docFileName'])?.setValidators([Validators.required]);
   
   compeCertficate?.get(['docName'])?.updateValueAndValidity();
   compeCertficate?.get(['docContentType'])?.updateValueAndValidity();
   compeCertficate?.get(['docFileName'])?.updateValueAndValidity();
   compCertPlan?.get(['docName'])?.updateValueAndValidity();
   compCertPlan?.get(['docContentType'])?.updateValueAndValidity();
    compCertPlan?.get(['docFileName'])?.updateValueAndValidity();
    drawingVerified?.get(['docName'])?.updateValueAndValidity();
    drawingVerified?.get(['docContentType'])?.updateValueAndValidity();
    drawingVerified?.get(['docFileName'])?.updateValueAndValidity();
    strctrStabCertificate?.get(['docName'])?.updateValueAndValidity();
    strctrStabCertificate?.get(['docContentType'])?.updateValueAndValidity();
    strctrStabCertificate?.get(['docFileName'])?.updateValueAndValidity();
  }

  seUserDetail:any;
  getSEUserDetail(event:any){
    let requestData: any = '?licenceNo=' + event.value;
    this.service.getDataService(this.apiConstant.SELicenceData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        this.seUserDetail = res.data
      }
    });
  }
  isCPIID:boolean=true;
  checkcompletionCertificate(event:any){
    if(event.value=='N'){
      this.sanctionDetailsForm.get(['completionPlanIssuedID'])?.setValue('');
      this.sanctionDetailsForm.get(['certificateIssuanceDate'])?.setValue('');
      this.sanctionDetailsForm.removeControl('completionPlanIssuedID');
      this.sanctionDetailsForm.removeControl('completionPlan')
      this.sanctionDetailsForm.removeControl('completionCertificate')
      this.sanctionDetailsForm.removeControl('certificateIssuanceDate')
      this.isCPIID=true;
    }else{
      this.sanctionDetailsForm.get(['completionPlanIssuedID'])?.setValidators([Validators.required]);
      this.sanctionDetailsForm.get(['certificateIssuanceDate'])?.setValidators([Validators.required]);
      this.isCPIID=false;
      this.setDocumnetValidator()
      
    }
    this.sanctionDetailsForm.get('completionPlanIssuedID')?.updateValueAndValidity();
    this.sanctionDetailsForm.get('certificateIssuanceDate')?.updateValueAndValidity();
  }
  isAPR:boolean=true;
  checkAlterationPlan(event:any){
    if(event.value=='N'){
      this.sanctionDetailsForm.get(['alterationID'])?.setValue('');
      this.sanctionDetailsForm.removeControl('alterationID');
      this.sanctionDetailsForm.removeControl('altPlanDoc')
      this.sanctionDetailsForm.removeControl('alterationLetter')
      this.sanctionDetailsForm.removeControl('altDate')
      this.isAPR=true;
    }else{
      this.sanctionDetailsForm.get(['alterationID'])?.setValidators([Validators.required]);
      this.sanctionDetailsForm.get(['altDate'])?.setValidators([Validators.required]);
      this.isAPR=false;
      this. setDocumentAltrvalidator()
    }
    this.sanctionDetailsForm.get('alterationID')?.updateValueAndValidity();
    this.sanctionDetailsForm.get(['altDate'])?.updateValueAndValidity();

  }
  isRegularization:boolean=true;
  checkRegularized(event:any){
    if(event.value=='N'){
      this.sanctionDetailsForm.get('regularizationId')?.setValue('');
      this.sanctionDetailsForm.removeControl('regularizationId');
      this.sanctionDetailsForm.removeControl('regularizationPlan')
      this.sanctionDetailsForm.removeControl('regularizationLetter')
      this.sanctionDetailsForm.removeControl('regularizationDate')
      this.isRegularization=true;
    }else{
      this.sanctionDetailsForm.get(['regularizationId'])?.setValidators([Validators.required]);
      this.sanctionDetailsForm.get(['regularizationDate'])?.setValidators([Validators.required]);
      this.isRegularization=false;
      this.setRegularizeDocumentvalidator()
    }
    this.sanctionDetailsForm.get('regularizationId')?.updateValueAndValidity();
    this.sanctionDetailsForm.get(['regularizationDate'])?.updateValueAndValidity();
  }
  getDropdown() {
    let request = 4;
    this.service.getDService(this.apiConstant.getAllBuildingTypeNew, request).subscribe((res: any) => {
        if (res.flag == 200) {
            this.buildingTypes = res.data;
            this.buildingType = this.buildingTypes.slice();
        }
      });
  }
  showSubBuildingType(id: any) {
    let request = id;
    let requestData: any = '?btypeId=' + request + '&moduleId=' + '4';
    this.service
      .getDService(this.apiConstant.buildingSubType, requestData).subscribe((res: any) => {
        if (res.flag == 200) {
          this.buildingSubTypes = res.data;
        }
      });
  }

  getFloor(event:any){
    const listFloors = this.listFloors;

    listFloors.clear(); // Clear existing controls
     for(let i=0;i<event.value;i++){
      this.listFloors.push(
        this.fb.group({
          floorNumber: ['floor ' + (i)],
          floorArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
      }))
     }
  }
  getNoClass(event:any){
    const listClass= this.listClass;

    listClass.clear(); // Clear existing controls
     for(let i=0;i<event.value;i++){
      this.listClass.push(
        this.fb.group({
          establishmentGenId: 0,
          // classRoomNo: ['Class Room ' + (i)],
          classRoomNo:i,
          classRoomArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          noStdntClsRoom:['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          displayOrder: i
      }))
     }
  }
  //listClass:any;
  // getNoClass(event:any){
  //   const listClass= this.listClass;

  //   listClass.clear(); // Clear existing controls
  //    for(let i=0;i<event.value;i++){
  //     this.listClass.push(
  //       this.fb.group({
  //         classRome: ['Class Room ' + (i)],
  //         areaClassRoom: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
  //         noStudent:['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]]
  //     }))
  //    }
  // }
 // listBasements:any;
  getBasement(event:any){
   // this.listBasements=[];
   const listBasements= this.listBasements;

   listBasements.clear(); // Clear existing controls
     for(let i=0;i<event.value;i++){
      this.listBasements.push(
        this.fb.group({
          // floorNumber: ['floor ' + (i)],
          // floorArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          basementNo: ['Basement ' + (i)],
          basementArea: ['', [Validators.required, Validators.pattern(/^(?:\d*[0-9](?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/)]],
          basementPurpose: "",
          displayOrder: i
      }))
     }
  }
  getZone() {
    let request = {};
    this.service
      .getService(this.apiConstant.saralZone, request)
      .subscribe((res: any) => {
        this.zoneData = res.data;
      });
  }
  getZoneDataName(id: any) {
    let tempData = this.zoneData;
    let zone = tempData.find(
      (e: { [x: string]: any; id: number }) => e['zoneId'] == id
    );
  }
  getWard(id: any) {
    let request = id;
    this.service
      .getDService(this.apiConstant.saralWard, request)
      .subscribe((res: any) => {
        if (res.flag == 200) {
          this.wardData = res.data;
        }
      });
  }
  getColony(id: any) {
    let request = id;
    this.service
      .getDService(this.apiConstant.saralColony, request)
      .subscribe((res: any) => {
        if (res.flag == 200) {
          this.colonyData = res.data;
        }
      });
  }
  getDistrict() {
    let request = {};
    this.service
      .getService(this.apiConstant.district, request)
      .subscribe((res: any) => {
        console.log(res);
        this.districtData = res.data;
      });
  }
  buildNocFormPart1() {
    this.firServicesNocFormPart1 = this.fb.group({
      divison: ['', [Validators.required]],
      typeOfOccupancy: ['', [Validators.required, Validators.maxLength(200)]],
      buildingHt: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      numberOfFloors: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      coveredAreaAtGroundFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      floorArea: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      numberOfBasement: ['', [Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      basementFloorAreaIfAny: ['', [ Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      totalCoveredAreaInDFS: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      roadWidth: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      gateWidth: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      internalRoadWidth: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      buildingLineDistance: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      accessRemarks: ['', Validators.maxLength(500)],
      travelDistance: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      deadTravelDistance: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      upperFloorStaicase: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      basementStaircase: ['', [Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      widthOfUpperFloorStaircase: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      widthOfBasementsStaircase: ['', [Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      provisionOfStaircase: ['N', [Validators.required]],
      fireTower: ['N', [Validators.required]],
      noOfStairCaseToTerrace: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      ramp: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      isFireCheckDoorProtectionExits: new FormControl('N', [Validators.required,]),
      isPressurizationProtectionExits: ['N', [Validators.required]],
      widthOfCorridor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      doorWidth: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      exitsRemarks: ['', [Validators.maxLength(500)]],
      studentClassRoom:['',[Validators.required]],
      totalstudent:[''],
      doorClassRoom:[''],
      ratingInHours:['']
    });
  }

  buildNocFormPart2() {
    this.firServicesNocFormPart2 = this.fb.group({
      compartmentLength: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      compartmentsAtUpperLevel: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      compartmentsAtBasementLevel: ['', [Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      compartmentFireWall: ['N', [Validators.required]],
      isFireCurtainRating: ['N', [Validators.required]],
      waterCurtain: ['N', [Validators.required]],
      isFireDampers: ['N', [Validators.required]],
      isFireCheckDoorCompartment: ['N', [Validators.required]],
      isFireCheckDoorProtectionExits: new FormControl('no', [Validators.required,]),
      compartmentRemarks: ['', Validators.maxLength(500)],
      mechanicalNaturalVentilation: ['', [Validators.required, Validators.maxLength(200)]],
      basementsAirChanges: ['N', [Validators.required]],
      upperFloorsAirChange: ['N', [Validators.required]],
      freshAir: ['N', [Validators.required]],
      exhaustAirDischargeCeilingLevel: ['N', [Validators.required]],
      locOfFreshAir: ['N', [Validators.required]],
      exhaustAirCutOuts: ['N', [Validators.required]],
      ventilationOfFreshAir: ['N', [Validators.required]],
      smokeRemarks: ['', Validators.maxLength(500)],
      totalNoFireExtinguishersEachFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      fireExtinguishersRemarks: ['', Validators.maxLength(500)],
      firstAidlocation: ['N', [Validators.required]],
      firstAidNoOnFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      firstAidRemarks: ['', Validators.maxLength(500)],
      typeOfDetectors: ['', [Validators.required, Validators.maxLength(200)]],
      falseCeiling: ['N', [Validators.required]],
      provisionOfDetectorsInDuct: ['N', [Validators.required]],
      fireDetectionRemarks: ['', Validators.maxLength(500)],
      electricFireAlarm: ['N', [Validators.required]],
      publicAddressSystem: ['N', [Validators.required]],
      ratingInHours:[]
    });
  }

  buildNocFormPart3() {
    this.firServicesNocFormPart3 = this.fb.group({
      numberOfSprinklerHead: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      basementSprinkler: ['', [Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      upperFloorSprinkler: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      sprinklerFalseCeiling: ['N', [Validators.required]],
      calculation: ['N', [Validators.required]],
      sprinklerfireServicesInlet: ['N', [Validators.required]],
      sizeOfRiser: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      noOfHydrantsPerFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      staircaseLocation: ['N', [Validators.required]],
      hoseBoxesNearLandingValve: ['N', [Validators.required]],
      internalHydrantfireServicesInlet: ['N', [Validators.required]],
      internalHydrantsRemarks: ['', Validators.maxLength(500)],
      noOfYardHydrantsPerFloor: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      distbetweenHydrants: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      hoseBox: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      yardHydrantsRemarks: ['', Validators.maxLength(500)],
      locationOfPumpRoom: ['', [Validators.required, Validators.maxLength(200)]],
      dischargeOfGroundLevelPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      headOfGroundLevelPMainPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      noOfMainPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      jockeyPumpOutput: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      jockeyPumpHead: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      numberOfJockeyPumps: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      standbyPumpOutput: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      standbyPumpHead: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      pumpHouseAccess: ['N', [Validators.required]],
      dischargeOfTerraceLevelPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      headTerraceLevelPump: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      pumpingRemarks: ['', Validators.maxLength(500)],
      exhaustCeilingLevel:['N']
    });
  }

  buildNocFormPart4() {
    this.firServicesNocFormPart4 = this.fb.group({
      locationOfUndergroundTank: ['', [Validators.required, Validators.maxLength(200)]],
      undergroundTankCapacity: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      drawOffConnection: ['N', [Validators.required]],
      fireServiceInlet: ['N', [Validators.required]],
      accessToTank: ['N', [Validators.required]],
      overheadTankCapacity: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      ladderForInspection: ['N', [Validators.required]],
      crossSectionDrawingTank: ['N', [Validators.required]],
      waterStorageRemarks: ['', Validators.maxLength(500)],
      exitSignage: ['N', [Validators.required]],
      noOfPassengerLifts: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      noOfFireLifts: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      firemenLiftSwich: ['N', [Validators.required]],
      pressurizationOfLiftShaft: ['N', [Validators.required]],
      pressurizationOfLiftLobby: ['N', [Validators.required]],
      provisonRemarks: ['', Validators.maxLength(500)],
      powerSupply: ['N', [Validators.required]],
      levelFloor: ['', [Validators.required, Validators.maxLength(200)]],
      areaAtEachLevel: ['', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[1-9]\d*(?:\.\d{1,3})?$/)]],
      directAccessToStaircase: ['N', [Validators.required]],
      fireCheckFloor: ['N', [Validators.required]],
      refugeRemarks: ['', Validators.maxLength(500)],
      proposedLocationOfControl: ['N', [Validators.required]],
      provisionOfFireSafetyOfficer: ['N', [Validators.required]],
      controlRoomRemarks: ['', Validators.maxLength(500)],
      fireProtectionSystems: ['', Validators.maxLength(500)]
    });
  }
  buildNocFormPart5() {
    this.firServicesNocFormPart5 = this.fb.group({
      locationOfUndergroundTank:[''],
      remarks:[''],
      docContentType:[''],
      layout:this.documentForm(),
      drawingFile:this.documentForm(),
      smokeDrawing:this.documentForm(),
      firefighting:this.documentForm(),
      other:this.documentForm(),
      declaration1:[false],
      declaration2:[false]

    })
  }
  nocForm1(){
    if(this.firServicesNocFormPart1.invalid){
      this.fileNotFound=true;
      return
    }else{
    this.nextStep()
    }
  }

  nocForm2(){
    if(this.firServicesNocFormPart2.invalid){
      this.fileNotFound=true;
      return
    }else{
    this.nextStep()
    }
  }

  nocForm3(){
    if(this.firServicesNocFormPart3.invalid){
      this.fileNotFound=true;
      return
    }else{
    this.nextStep()
    }
  }

  nocForm4(){
    if(this.firServicesNocFormPart4.invalid){
      this.fileNotFound=true;
      return
    }else{
    this.nextStep()
    }
  }
  checkFireProtection(event: any){
    if (event.value == 'Y') {
      this.firServicesNocFormPart1.get(['ratingInHours'])?.setValidators([Validators.required]);
     this.fireProtection = true
    }else{
      this.fireProtection = false
    }
  }


  uploadAttechedFileDwg(event: any, fileName: any, index: number, extensions = ['dwg']) {
    var fileData = event.target.files[0];
    // var base64 = event.target.result.split(',')[1];
    if (!this.checkFileType(event, extensions)) {
      event.target.value = '';
      (this.attechmentDocument.get([fileName]) as FormArray)
        ?.at(index)
        .patchValue({
          docName: '',
          docFileName: '',
          docContentType: '',
          docByteStream: '',
        });
      return;
    };

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    // console.log(reader);
    var inputValue = ""
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      inputValue = event.target.result;
      console.log(base64)
      let jsonData = {
        docName: fileData.name.split(".")[0],
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: base64,
        // buildingPlanReqDetailGenId: this.reqGenId
      }
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);     
        (this.attechmentDocument.get([fileName]) as FormArray)?.at(index).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          "docName": res.data.docName,
        })

      });
    };

    // console.log("jsonData", jsonData);

    if (fileData.size > 15728640) {
      event.target.value = '';
      alert('Please Upload under 15 MB File');
      return;
    }


  }
  checkFileType(event: any, extensions = ['pdf', 'PDF']) {
    var fileData = event.target.files[0];
    if (!fileData) return false;
    var ext = fileData.name.split('.').slice(-1)[0];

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
  attechmentDocumentForm() {
    this.attechmentDocument = this.fb.group({
      buildingPlan: this.fb.array([this.fileTypeForm()], [Validators.required]),
      layoutPlan: this.fb.array([this.fileTypeForm()], [Validators.required]),
      otherPlan: this.fb.array(
        [this.fb.group({
          docContentType: ['',],
          docFileName: [''],
          docName: [''],
          docByteStream: [''],
          docUUID: [''],
        })],
        [Validators.maxLength(10)]
      ),
    });
  }
  fileTypeForm() {
    return this.fb.group({
      docContentType: ['', Validators.required],
      docFileName: ['', Validators.required],
      docName: ['', Validators.required],
      docByteStream: [''],
      docUUID: ['', Validators.required],
    });
  }
  removeDownloadFile(arrayName: any, index: number) {
    (this.attechmentDocument.get([arrayName]) as FormArray)
      .at(index)
      .patchValue({
        docName: '',
        docFileName: '',
        docContentType: '',
        docByteStream: '',
      });
  }
  fireNocData:any;
  planGenId:any;
  // saveFireNOC(){
  //   console.log("this.firServicesNocFormPart5.get(['declaration1'])------------------>",this.firServicesNocFormPart5.get(['declaration1'])?.value)
  //   if(this.firServicesNocFormPart5.invalid){
  //     this.fileNotFound = true;
  //     return
    
  //   }
  //   else if(!this.firServicesNocFormPart5.get(['declaration1'])?.value && !this.firServicesNocFormPart5.get(['declaration2'])?.value){
      
  //     this.declarationCheck = true;
  //     return;

  //   }
  //   else{
      
  //     this.declarationCheck = false;
  //   const floorWiseList = this.propertyDetailsForm.get('floors')?.value
  //   this.propertyDetailsForm.removeControl('floors');
  //   const basementWiseArea = this.propertyDetailsForm.get('basement')?.value
  //   this.propertyDetailsForm.removeControl('basement');
  //   const classRoomWiseList = this.establishmentDetailsForm.get('class')?.value 
  //   this.establishmentDetailsForm.removeControl('class')
  //    let saveFireNocJson={
  //     "applicantDetailsModel":this.applicantDetailsForm.value,
  //      "fireNocDetail": {
  //        "divison": this.firServicesNocFormPart1.controls['divison'].value,
  //        "typeOccupancy": this.firServicesNocFormPart1.controls['typeOfOccupancy'].value,
  //        "heightOfBuilding": this.firServicesNocFormPart1.controls['buildingHt'].value,
  //        "totalNoFloor": this.firServicesNocFormPart1.controls['numberOfFloors'].value,
  //        "grndFlrCvrdArea": this.firServicesNocFormPart1.controls['coveredAreaAtGroundFloor'].value,
  //        "floorArea": this.firServicesNocFormPart1.controls['floorArea'].value,
  //        "noOfBasement": this.firServicesNocFormPart1.controls['numberOfBasement'].value,
  //        "basementFloorArea": this.firServicesNocFormPart1.controls['basementFloorAreaIfAny'].value,
  //        "totalFlrCvrdArea": this.firServicesNocFormPart1.controls['totalCoveredAreaInDFS'].value,
  //        "roadWidth": this.firServicesNocFormPart1.controls['roadWidth'].value,
  //        "gateWidth": this.firServicesNocFormPart1.controls['gateWidth'].value,
  //        "intRoadWidth": this.firServicesNocFormPart1.controls['internalRoadWidth'].value,
  //        "distIntRoadFromBlding": this.firServicesNocFormPart1.controls['buildingLineDistance'].value,
  //        "remark": this.firServicesNocFormPart1.controls['accessRemarks'].value,
  //        "travelDistance": this.firServicesNocFormPart1.controls['travelDistance'].value,
  //        "deadEndTrvlDist": this.firServicesNocFormPart1.controls['deadTravelDistance'].value,
  //        "uprFlrStairNo": this.firServicesNocFormPart1.controls['upperFloorStaicase'].value,
  //        "basementStairNo": this.firServicesNocFormPart1.controls['basementStaircase'].value,
  //        "widthStairUprFlr": this.firServicesNocFormPart1.controls['widthOfUpperFloorStaircase'].value,
  //        "widthStairBasement": this.firServicesNocFormPart1.controls['widthOfBasementsStaircase'].value,
  //        "provWdthStaircase": this.firServicesNocFormPart1.controls['provisionOfStaircase'].value,
  //        "widthStaircasesFireTower": this.firServicesNocFormPart1.controls['fireTower'].value,
  //        "wdthStarircasesOfTerrace": this.firServicesNocFormPart1.controls['noOfStairCaseToTerrace'].value,
  //        "widthRampStaircases": this.firServicesNocFormPart1.controls['ramp'].value,
  //        "extFireChkDoor": this.firServicesNocFormPart1.controls['isFireCheckDoorProtectionExits'].value,
  //       //  "exitratingHr": this.firServicesNocFormPart1.controls['isPressurizationProtectionExits'].value,
  //       "exitratingHr":4,
  //       "exitPressurization": this.firServicesNocFormPart1.controls['isPressurizationProtectionExits'].value,
  //        "exitWidthCorridor": this.firServicesNocFormPart1.controls['widthOfCorridor'].value,
  //        "exitDoorWidth": this.firServicesNocFormPart1.controls['doorWidth'].value,
  //        "exitNoDoorClass": this.firServicesNocFormPart1.controls['doorClassRoom'].value,
  //        "exitNoStudent": this.firServicesNocFormPart1.controls['studentClassRoom'].value,
  //        "exitTotalNoStudent": this.firServicesNocFormPart1.controls['totalstudent'].value,
  //        "exitRemark": this.firServicesNocFormPart1.controls['exitsRemarks'].value,
  //        "compartmentSize": this.firServicesNocFormPart2.controls['compartmentLength'].value,
  //        "compartmentNoUprFlr": this.firServicesNocFormPart2.controls['compartmentsAtUpperLevel'].value,
  //        "compartmentNobasement": this.firServicesNocFormPart2.controls['compartmentsAtBasementLevel'].value,
  //        "fireRstWallRating": this.firServicesNocFormPart2.controls['compartmentFireWall'].value,
  //        "fireCurationRating": this.firServicesNocFormPart2.controls['isFireCurtainRating'].value,
  //        "compartemntTypByWtrCurtain": this.firServicesNocFormPart2.controls['waterCurtain'].value,
  //        "fireDampers": this.firServicesNocFormPart2.controls['isFireDampers'].value,
  //        "fireTypeCheckDoors": this.firServicesNocFormPart2.controls['isFireCheckDoorCompartment'].value,
  //        "ratingTypeInHours": this.firServicesNocFormPart2.controls['ratingInHours'].value,
  //        "typeRemarks": this.firServicesNocFormPart2.controls['compartmentRemarks'].value,
  //        "smokeMechNatr": this.firServicesNocFormPart2.controls['mechanicalNaturalVentilation'].value,
  //        "baseMentAirChange": this.firServicesNocFormPart2.controls['basementsAirChanges'].value,
  //        "uprFlrAirChange": this.firServicesNocFormPart2.controls['upperFloorsAirChange'].value,
  //        "freshAirSplyBtmlvl": this.firServicesNocFormPart2.controls['freshAir'].value,
  //        "exhstAirDischargeCeilngLvl": this.firServicesNocFormPart2.controls['exhaustAirDischargeCeilingLevel'].value,
  //        "freshAirCutOuts": this.firServicesNocFormPart2.controls['locOfFreshAir'].value,
  //        "exhaustAirCutouts": this.firServicesNocFormPart2.controls['exhaustAirCutOuts'].value,
  //        "ventilnCal": this.firServicesNocFormPart2.controls['ventilationOfFreshAir'].value,
  //        "smokeRemarks": this.firServicesNocFormPart2.controls['smokeRemarks'].value,
  //        "totalFireExtngsrEachFloor": this.firServicesNocFormPart2.controls['totalNoFireExtinguishersEachFloor'].value,
  //        "fireExtngsrRemarks": this.firServicesNocFormPart2.controls['fireExtinguishersRemarks'].value,
  //       //  "firstAidLocationNrStairs": this.firServicesNocFormPart2.controls['firstAidlocation'].value,
  //        "firstAidLocationNrStairs":66,
  //        "totalNoFirstAidEchFlr": this.firServicesNocFormPart2.controls['firstAidNoOnFloor'].value,
  //        "firstAidRemark": this.firServicesNocFormPart2.controls['firstAidRemarks'].value,
  //        "autoFireDetectTypeDect": this.firServicesNocFormPart2.controls['typeOfDetectors'].value,
  //        "autoFireDetectAbvFlseCeiling": this.firServicesNocFormPart2.controls['falseCeiling'].value,
  //        "autoFireDetectRemarks": this.firServicesNocFormPart2.controls['fireDetectionRemarks'].value,
  //        "autoFireDetectProvDuct": this.firServicesNocFormPart2.controls['provisionOfDetectorsInDuct'].value,
  //        "autoFireAlarmManually": this.firServicesNocFormPart2.controls['electricFireAlarm'].value,
  //        "autoFireDetectPublicAdrsSystem": this.firServicesNocFormPart2.controls['publicAddressSystem'].value,
  //        "totalSprinkler": this.firServicesNocFormPart3.controls['numberOfSprinklerHead'].value,
  //        "autoSprinklerBasement": this.firServicesNocFormPart3.controls['numberOfSprinklerHead'].value,
  //        "autoSprinklerUprFloor": this.firServicesNocFormPart3.controls['upperFloorSprinkler'].value,
  //        "autoSprinklerAbvFalseCeiling": this.firServicesNocFormPart3.controls['sprinklerFalseCeiling'].value,
  //        "autoSprinklerExaustArDchrgCelng": this.firServicesNocFormPart3.controls['exhaustCeilingLevel'].value,
  //        "autoSprnklerCal": this.firServicesNocFormPart3.controls['calculation'].value,
  //        "autoSprinklerFireService": this.firServicesNocFormPart3.controls['sprinklerfireServicesInlet'].value,
  //        "intHydrntSzRiser": this.firServicesNocFormPart3.controls['sizeOfRiser'].value,
  //        "intHydrntNoFlr": this.firServicesNocFormPart3.controls['noOfHydrantsPerFloor'].value,
  //        "intHydrantLocNearStairCase": this.firServicesNocFormPart3.controls['staircaseLocation'].value,
  //        "intHydrntHoseBox": this.firServicesNocFormPart3.controls['hoseBoxesNearLandingValve'].value,
  //        "intHydrantFireSrvcInlet": this.firServicesNocFormPart3.controls['internalHydrantfireServicesInlet'].value,
  //        "intHydrantRemarks": this.firServicesNocFormPart3.controls['internalHydrantsRemarks'].value,
  //        "yardHydrantTotal": this.firServicesNocFormPart3.controls['noOfYardHydrantsPerFloor'].value,
  //        "yardHydrantDistBwTwoHydrants": this.firServicesNocFormPart3.controls['distbetweenHydrants'].value,
  //        "yardHydrantsNoHoseBox": this.firServicesNocFormPart3.controls['hoseBox'].value,
  //        "yardHydrantRemarks": this.firServicesNocFormPart3.controls['yardHydrantsRemarks'].value,
  //        "locPumpRoom": this.firServicesNocFormPart3.controls['locationOfPumpRoom'].value,
  //        "mainPumpDischarge": this.firServicesNocFormPart3.controls['dischargeOfGroundLevelPump'].value,
  //        "mainPumpHead": this.firServicesNocFormPart3.controls['headOfGroundLevelPMainPump'].value,
  //        "noOfMainPump": this.firServicesNocFormPart3.controls['noOfMainPump'].value,
  //        "jockPumpOutput": this.firServicesNocFormPart3.controls['jockeyPumpOutput'].value,
  //        "jockPumpHead": this.firServicesNocFormPart3.controls['jockeyPumpHead'].value,
  //        "noOfJockPump": this.firServicesNocFormPart3.controls['numberOfJockeyPumps'].value,
  //        "standByPumpOutput": this.firServicesNocFormPart3.controls['standbyPumpOutput'].value,
  //        "standByPumpHead": this.firServicesNocFormPart3.controls['standbyPumpHead'].value,
  //       //  "drctAcsPumpHouse": this.firServicesNocFormPart3.controls['pumpHouseAccess'].value,
  //       "drctAcsPumpHouse":66,
  //        "tercLvlDchrgPump": this.firServicesNocFormPart3.controls['dischargeOfTerraceLevelPump'].value,
  //        "trcLvlPumpHead": this.firServicesNocFormPart3.controls['headTerraceLevelPump'].value,
  //        "trcRemarks": this.firServicesNocFormPart3.controls['pumpingRemarks'].value,
  //        "wtrLvlUndrGrndtank": this.firServicesNocFormPart4.controls['locationOfUndergroundTank'].value,
  //        "wtrUndrGrndTankCapcity": this.firServicesNocFormPart4.controls['undergroundTankCapacity'].value,
  //        "wtrDrawoffConnect": this.firServicesNocFormPart4.controls['drawOffConnection'].value,
  //        "wtrFireServiceInlet": this.firServicesNocFormPart4.controls['fireServiceInlet'].value,
  //        "wtrAcsTank": this.firServicesNocFormPart4.controls['accessToTank'].value,
  //        "wtrTankOverHdCapcty": this.firServicesNocFormPart4.controls['overheadTankCapacity'].value,
  //        "wtrLdrFrInspct": this.firServicesNocFormPart4.controls['ladderForInspection'].value,
  //        "wtrCrssSecDrawtanks": this.firServicesNocFormPart4.controls['crossSectionDrawingTank'].value,
  //        "wtrTankRemarks": this.firServicesNocFormPart4.controls['waterStorageRemarks'].value,
  //        "wtrExitSignage": this.firServicesNocFormPart4.controls['exitSignage'].value,
  //        "pressurLift": this.firServicesNocFormPart4.controls['noOfPassengerLifts'].value,
  //        "lftFiremanGrndngSwtch": this.firServicesNocFormPart4.controls['firemenLiftSwich'].value,
  //        "lftPrsrShaft": this.firServicesNocFormPart4.controls['pressurizationOfLiftShaft'].value,
  //        "lftPrsrLobby": this.firServicesNocFormPart4.controls['pressurizationOfLiftLobby'].value,
  //        "liftRemarks": this.firServicesNocFormPart4.controls['provisonRemarks'].value,
  //        "lftStandByPowerSupply": this.firServicesNocFormPart4.controls['powerSupply'].value,
  //        "refgLvlFlr": this.firServicesNocFormPart4.controls['levelFloor'].value,
  //        "rfgAreaEachLevel": this.firServicesNocFormPart4.controls['areaAtEachLevel'].value,
  //        "rfgDrctAcsNrStairCases": this.firServicesNocFormPart4.controls['directAccessToStaircase'].value,
  //        "rfgFireChkFloor": this.firServicesNocFormPart4.controls['fireCheckFloor'].value,
  //        "rfgRemarks": this.firServicesNocFormPart4.controls['refugeRemarks'].value,
  //        "fireCtrlLocNrMainEntrance": this.firServicesNocFormPart4.controls['proposedLocationOfControl'].value,
  //        "fireCtrlRoomProvSafetyOfcr": this.firServicesNocFormPart4.controls['provisionOfFireSafetyOfficer'].value,
  //        "fireCtrlRoomRemarks": this.firServicesNocFormPart4.controls['controlRoomRemarks'].value,
  //        "fireCtrlRoomSpclProtSys": this.firServicesNocFormPart4.controls['fireProtectionSystems'].value,
  //        "noOfPsngrLift": this.firServicesNocFormPart4.controls['noOfPassengerLifts'].value
  //      },
  //      "drawingDocumentsModel": {
  //        "layoutRemark": "",
  //        "drawingRemark": "",
  //        "smokeDwgRemark": "",
  //        "fireDwgRemark": "",
  //        "otherRemark": "",
  //        "remark": this.firServicesNocFormPart5.controls['remarks'].value,
  //        "layout": this.firServicesNocFormPart5.controls['layout'].value,
  //        "drawingFile": this.firServicesNocFormPart5.controls['drawingFile'].value,
  //        "smokeDrawing": this.firServicesNocFormPart5.controls['smokeDrawing'].value,
  //        "firefighting": this.firServicesNocFormPart5.controls['firefighting'].value,
  //        "other": this.firServicesNocFormPart5.controls['other'].value,
  //      },
  //      "establishmentModel":this.establishmentDetailsForm.value,
  //     //  "fireNocMultipleBasementArea": {
  //     //    "basementNo": "Basement 1",
  //     //    "basementArea": 300,
  //     //    "basementPurpose": "test",
  //     //    "displayOrder": 0
  //     //  },
  //     "fireNocMultipleBasementAreaList": basementWiseArea,
  //     "fireNocMultipleClassroomAreaList":classRoomWiseList,
  //     //  "fireNocMultipleClassroomArea": {
  //     //    "establishmentGenId": 0,
  //     //    "classRoomNo": 1,
  //     //    "classRoomArea": 300,
  //     //    "noStdntClsRoom": 100,
  //     //    "displayOrder": 0
  //     //  },
  //      "requestModel":{
  //       "dfsVer": 0,
  //       "firstName": this.ownerDetailsForm.controls['firstName'].value,
  //       "lastName": this.ownerDetailsForm.controls['lastName'].value,
  //       "ownerDob": this.ownerDetailsForm.controls['dateOfBirth'].value,
  //       "nationality": this.ownerDetailsForm.controls['nationality'].value,
  //       "landlineNo": this.ownerDetailsForm.controls['landLineNumber'].value,
  //       "mobileNo": this.ownerDetailsForm.controls['mobileNumber'].value,
  //       "ownerEmail": this.ownerDetailsForm.controls['email'].value,
  //       "alternateEmail": this.ownerDetailsForm.controls['altEmail'].value,
  //       "aadhaar_card_no": this.ownerDetailsForm.controls['aadharNo'].value,
  //       "panNumber": this.ownerDetailsForm.controls['panNumber'].value,
  //       "ownerAddress1": this.ownerDetailsForm.controls['resAddress1'].value,
  //       "ownerAddress2": this.ownerDetailsForm.controls['resAddress2'].value,
  //       "city": this.ownerDetailsForm.controls['city'].value,
  //       "pincode": this.ownerDetailsForm.controls['pinCode'].value,
  //       "state": this.ownerDetailsForm.controls['state'].value,
  //       "officAddress1": this.ownerDetailsForm.controls['officeAddress1'].value,
  //       "officAddress2": this.ownerDetailsForm.controls['officeAddress2'].value,
  //       "officeCity": this.ownerDetailsForm.controls['officeCity'].value,
  //       "officePincode": this.ownerDetailsForm.controls['officePinCode'].value,
  //       "officeState": this.ownerDetailsForm.controls['officeState'].value,
  //       "createdBy": this.archiectDetailsForm.controls['COARegistrationNo'].value,
  //       "seName": this.SEDetailsForm.controls['nameSE'].value,
  //       "seLicNo": this.SEDetailsForm.controls['licenceNo'].value,
  //       "seMobileNo": this.SEDetailsForm.controls['mobileNumberArchitect'].value,
  //       "seEmailId": this.SEDetailsForm.controls['emailIdArchitect'].value,
  //       "status": '',
  //       "flag": "",
  //       "transactionNo": "",
  //       "transactionDtm": "",
  //       "renewalVersion": 0,
  //       "amount": 0,
  //       "receiptNo": "",
  //       "updateDtm": "",
  //       "receiptName": "",
  //       "receiptUuid": "",
  //       "inspectionDate": "",
  //       "processInstanceGenId": 0,
  //       "uploadCertificate": this.SEDetailsForm.controls['uploadCertificate'].value,
  //       "aadharCard": this.ownerDetailsForm.controls['aadharCard'].value,
  //       "panCardFile": this.ownerDetailsForm.get('panCardFile')?.value,
  //       "ownerPhoto": this.ownerDetailsForm.controls['ownerPhoto'].value,
  //       "propertyOwnership": this.ownerDetailsForm.controls['propertyOwnership'].value,
  //       "middleName": this.ownerDetailsForm.controls['middleName'].value,
  //       "issuedDtm": this.SEDetailsForm.controls['licenseIssusedDate'].value,
  //      },
  //     "sanctionDetailsModel": {
  //      "sanctionDate": this.sanctionDetailsForm.controls['sanctionDate'].value,
  //     //  "sanctionNo": this.sanctionDetailsForm.controls['sanctionNo'].value,
  //     "sanctionNo":33,
  //      "sanctionIssuanceDate": this.sanctionDetailsForm.controls['sanctionIssuanceDate'].value,
  //      "certificate": this.sanctionDetailsForm.controls['completionCertificateIssued'].value,
  //      "certificateIssuanceDate": this.sanctionDetailsForm.controls['certificateIssuanceDate'].value,
  //      "altPlanReleased": this.sanctionDetailsForm.controls['AltPlanReleased'].value,
  //      "altPlanId": this.sanctionDetailsForm.controls['alterationID'].value,
  //      "altDate": this.sanctionDetailsForm.controls['altDate'].value,
  //      "regularized": this.sanctionDetailsForm.controls['regularized'].value,
  //     //  "regularizationId": this.sanctionDetailsForm.controls['regularizationId'].value,
  //     "regularizationId":66,
  //      "regularizationDate": this.sanctionDetailsForm.controls['regularizationDate'].value,
  //      "sanctionPlan": this.sanctionDetailsForm.controls['sanctionPlan'].value,
  //      "sanctionLetter": this.sanctionDetailsForm.controls['sanctionLetter'].value,
  //      "completionCertificate": this.sanctionDetailsForm.controls['completionCertificate'].value,
  //      "completionPlan": this.sanctionDetailsForm.controls['completionPlan'].value,
  //      "altPlanDoc": this.sanctionDetailsForm.controls['altPlanDoc'].value,
  //      "alterationLetter": this.sanctionDetailsForm.controls['alterationLetter'].value,
  //      "regularizationPlan": this.sanctionDetailsForm.controls['regularizationPlan'].value,
  //      "regularizationLetter": this.sanctionDetailsForm.controls['regularizationLetter'].value,
  //      "drawingVerified": this.sanctionDetailsForm.controls['drawingVerified'].value,
  //      "structureStabilityCertificate": this.sanctionDetailsForm.controls['structureStabilityCertificate'].value,
  //     },
  //     "propertyDetail":this.propertyDetailsForm.value,
  //     //  "multipleFloorWiseArea": {
  //     //    "floorNumber": "Floor 1",
  //     //    "floorArea": 300,
  //     //    "displayOrder": 0
  //     //  }
  //     //"multipleFloorWiseAreaList":this.propertyDetailsForm.get('floors').value
  //     "multipleFloorWiseAreaList":floorWiseList
       

  //    }
  //    this.spinerLoader = true;
     
  //    let url=this.apiConstant.fireNOC.saveFireNoc;
  //    this.service.postService(url, saveFireNocJson).subscribe((res: any) => {
  //       console.log('successfull--res', res);
  //       this.spinerLoader = false;
  //       this.fireNocData=res.data;
  //       this.planGenId=this.fireNocData?.planGenId;
  //       this.service.setFireNoc(this.planGenId);
  //       this.buildEstablishmentForm()
  //       this.buildPropertyDetailsForm()
  //       if(this.fireNocData){
  //         this.isSuccess=true;
  //       }
  //     })
  //   }
  // }
  saveFireNOC(){
    console.log("this.firServicesNocFormPart5.get(['declaration1'])------------------>",this.firServicesNocFormPart5.get(['declaration1'])?.value)
    if(this.firServicesNocFormPart5.invalid){
      this.fileNotFound = true;
      return
    
    }
    else if(!this.firServicesNocFormPart5.get(['declaration1'])?.value && !this.firServicesNocFormPart5.get(['declaration2'])?.value){
      
      this.declarationCheck = true;
      return;

    }
    else{
      
      this.declarationCheck = false;
    const floorWiseList = this.propertyDetailsForm.get('floors')?.value
    this.propertyDetailsForm.removeControl('floors');
    const basementWiseArea = this.propertyDetailsForm.get('basement')?.value
    this.propertyDetailsForm.removeControl('basement');
    const classRoomWiseList = this.establishmentDetailsForm.get('class')?.value 
    this.establishmentDetailsForm.removeControl('class')

    let seDetails = {
        "seName":this.SEDetailsForm.controls['nameSE'].value,
        "seLicNo": this.SEDetailsForm.controls['licenceNo'].value,
        "seMobileNo":this.SEDetailsForm.controls['mobileNumberArchitect'].value,
        "seEmailId": this.SEDetailsForm.controls['emailIdArchitect'].value,
        "seIssuedDtm":this.SEDetailsForm.controls['licenseIssusedDate'].value,

    }
     let saveFireNocJson={
      // "applicantDetailsModel":this.applicantDetailsForm.value,
       "fireNocDetail": {
         "divison": this.firServicesNocFormPart1.controls['divison'].value,
         "typeOccupancy": this.firServicesNocFormPart1.controls['typeOfOccupancy'].value,
         "heightOfBuilding": this.firServicesNocFormPart1.controls['buildingHt'].value,
         "totalNoFloor": this.firServicesNocFormPart1.controls['numberOfFloors'].value,
         "grndFlrCvrdArea": this.firServicesNocFormPart1.controls['coveredAreaAtGroundFloor'].value,
         "floorArea": this.firServicesNocFormPart1.controls['floorArea'].value,
         "noOfBasement": this.firServicesNocFormPart1.controls['numberOfBasement'].value,
         "basementFloorArea": this.firServicesNocFormPart1.controls['basementFloorAreaIfAny'].value,
         "totalFlrCvrdArea": this.firServicesNocFormPart1.controls['totalCoveredAreaInDFS'].value,
         "roadWidth": this.firServicesNocFormPart1.controls['roadWidth'].value,
         "gateWidth": this.firServicesNocFormPart1.controls['gateWidth'].value,
         "intRoadWidth": this.firServicesNocFormPart1.controls['internalRoadWidth'].value,
         "distIntRoadFromBlding": this.firServicesNocFormPart1.controls['buildingLineDistance'].value,
         "remark": this.firServicesNocFormPart1.controls['accessRemarks'].value,
         "travelDistance": this.firServicesNocFormPart1.controls['travelDistance'].value,
         "deadEndTrvlDist": this.firServicesNocFormPart1.controls['deadTravelDistance'].value,
         "uprFlrStairNo": this.firServicesNocFormPart1.controls['upperFloorStaicase'].value,
         "basementStairNo": this.firServicesNocFormPart1.controls['basementStaircase'].value,
         "widthStairUprFlr": this.firServicesNocFormPart1.controls['widthOfUpperFloorStaircase'].value,
         "widthStairBasement": this.firServicesNocFormPart1.controls['widthOfBasementsStaircase'].value,
         "provWdthStaircase": this.firServicesNocFormPart1.controls['provisionOfStaircase'].value,
         "widthStaircasesFireTower": this.firServicesNocFormPart1.controls['fireTower'].value,
         "wdthStarircasesOfTerrace": this.firServicesNocFormPart1.controls['noOfStairCaseToTerrace'].value,
         "widthRampStaircases": this.firServicesNocFormPart1.controls['ramp'].value,
         "extFireChkDoor": this.firServicesNocFormPart1.controls['isFireCheckDoorProtectionExits'].value,
        //  "exitratingHr": this.firServicesNocFormPart1.controls['isPressurizationProtectionExits'].value,
        "exitratingHr":4,
        "exitPressurization": this.firServicesNocFormPart1.controls['isPressurizationProtectionExits'].value,
         "exitWidthCorridor": this.firServicesNocFormPart1.controls['widthOfCorridor'].value,
         "exitDoorWidth": this.firServicesNocFormPart1.controls['doorWidth'].value,
         "exitNoDoorClass": this.firServicesNocFormPart1.controls['doorClassRoom'].value,
         "exitNoStudent": this.firServicesNocFormPart1.controls['studentClassRoom'].value,
         "exitTotalNoStudent": this.firServicesNocFormPart1.controls['totalstudent'].value,
         "exitRemark": this.firServicesNocFormPart1.controls['exitsRemarks'].value,
         "compartmentSize": this.firServicesNocFormPart2.controls['compartmentLength'].value,
         "compartmentNoUprFlr": this.firServicesNocFormPart2.controls['compartmentsAtUpperLevel'].value,
         "compartmentNobasement": this.firServicesNocFormPart2.controls['compartmentsAtBasementLevel'].value,
         "fireRstWallRating": this.firServicesNocFormPart2.controls['compartmentFireWall'].value,
         "fireCurationRating": this.firServicesNocFormPart2.controls['isFireCurtainRating'].value,
         "compartemntTypByWtrCurtain": this.firServicesNocFormPart2.controls['waterCurtain'].value,
         "fireDampers": this.firServicesNocFormPart2.controls['isFireDampers'].value,
         "fireTypeCheckDoors": this.firServicesNocFormPart2.controls['isFireCheckDoorCompartment'].value,
         "ratingTypeInHours": this.firServicesNocFormPart2.controls['ratingInHours'].value,
         "typeRemarks": this.firServicesNocFormPart2.controls['compartmentRemarks'].value,
         "smokeMechNatr": this.firServicesNocFormPart2.controls['mechanicalNaturalVentilation'].value,
         "baseMentAirChange": this.firServicesNocFormPart2.controls['basementsAirChanges'].value,
         "uprFlrAirChange": this.firServicesNocFormPart2.controls['upperFloorsAirChange'].value,
         "freshAirSplyBtmlvl": this.firServicesNocFormPart2.controls['freshAir'].value,
         "exhstAirDischargeCeilngLvl": this.firServicesNocFormPart2.controls['exhaustAirDischargeCeilingLevel'].value,
         "freshAirCutOuts": this.firServicesNocFormPart2.controls['locOfFreshAir'].value,
         "exhaustAirCutouts": this.firServicesNocFormPart2.controls['exhaustAirCutOuts'].value,
         "ventilnCal": this.firServicesNocFormPart2.controls['ventilationOfFreshAir'].value,
         "smokeRemarks": this.firServicesNocFormPart2.controls['smokeRemarks'].value,
         "totalFireExtngsrEachFloor": this.firServicesNocFormPart2.controls['totalNoFireExtinguishersEachFloor'].value,
         "fireExtngsrRemarks": this.firServicesNocFormPart2.controls['fireExtinguishersRemarks'].value,
        //  "firstAidLocationNrStairs": this.firServicesNocFormPart2.controls['firstAidlocation'].value,
         "firstAidLocationNrStairs":66,
         "totalNoFirstAidEchFlr": this.firServicesNocFormPart2.controls['firstAidNoOnFloor'].value,
         "firstAidRemark": this.firServicesNocFormPart2.controls['firstAidRemarks'].value,
         "autoFireDetectTypeDect": this.firServicesNocFormPart2.controls['typeOfDetectors'].value,
         "autoFireDetectAbvFlseCeiling": this.firServicesNocFormPart2.controls['falseCeiling'].value,
         "autoFireDetectRemarks": this.firServicesNocFormPart2.controls['fireDetectionRemarks'].value,
         "autoFireDetectProvDuct": this.firServicesNocFormPart2.controls['provisionOfDetectorsInDuct'].value,
         "autoFireAlarmManually": this.firServicesNocFormPart2.controls['electricFireAlarm'].value,
         "autoFireDetectPublicAdrsSystem": this.firServicesNocFormPart2.controls['publicAddressSystem'].value,
         "totalSprinkler": this.firServicesNocFormPart3.controls['numberOfSprinklerHead'].value,
         "autoSprinklerBasement": this.firServicesNocFormPart3.controls['numberOfSprinklerHead'].value,
         "autoSprinklerUprFloor": this.firServicesNocFormPart3.controls['upperFloorSprinkler'].value,
         "autoSprinklerAbvFalseCeiling": this.firServicesNocFormPart3.controls['sprinklerFalseCeiling'].value,
         "autoSprinklerExaustArDchrgCelng": this.firServicesNocFormPart3.controls['exhaustCeilingLevel'].value,
         "autoSprnklerCal": this.firServicesNocFormPart3.controls['calculation'].value,
         "autoSprinklerFireService": this.firServicesNocFormPart3.controls['sprinklerfireServicesInlet'].value,
         "intHydrntSzRiser": this.firServicesNocFormPart3.controls['sizeOfRiser'].value,
         "intHydrntNoFlr": this.firServicesNocFormPart3.controls['noOfHydrantsPerFloor'].value,
         "intHydrantLocNearStairCase": this.firServicesNocFormPart3.controls['staircaseLocation'].value,
         "intHydrntHoseBox": this.firServicesNocFormPart3.controls['hoseBoxesNearLandingValve'].value,
         "intHydrantFireSrvcInlet": this.firServicesNocFormPart3.controls['internalHydrantfireServicesInlet'].value,
         "intHydrantRemarks": this.firServicesNocFormPart3.controls['internalHydrantsRemarks'].value,
         "yardHydrantTotal": this.firServicesNocFormPart3.controls['noOfYardHydrantsPerFloor'].value,
         "yardHydrantDistBwTwoHydrants": this.firServicesNocFormPart3.controls['distbetweenHydrants'].value,
         "yardHydrantsNoHoseBox": this.firServicesNocFormPart3.controls['hoseBox'].value,
         "yardHydrantRemarks": this.firServicesNocFormPart3.controls['yardHydrantsRemarks'].value,
         "locPumpRoom": this.firServicesNocFormPart3.controls['locationOfPumpRoom'].value,
         "mainPumpDischarge": this.firServicesNocFormPart3.controls['dischargeOfGroundLevelPump'].value,
         "mainPumpHead": this.firServicesNocFormPart3.controls['headOfGroundLevelPMainPump'].value,
         "noOfMainPump": this.firServicesNocFormPart3.controls['noOfMainPump'].value,
         "jockPumpOutput": this.firServicesNocFormPart3.controls['jockeyPumpOutput'].value,
         "jockPumpHead": this.firServicesNocFormPart3.controls['jockeyPumpHead'].value,
         "noOfJockPump": this.firServicesNocFormPart3.controls['numberOfJockeyPumps'].value,
         "standByPumpOutput": this.firServicesNocFormPart3.controls['standbyPumpOutput'].value,
         "standByPumpHead": this.firServicesNocFormPart3.controls['standbyPumpHead'].value,
        //  "drctAcsPumpHouse": this.firServicesNocFormPart3.controls['pumpHouseAccess'].value,
        "drctAcsPumpHouse":66,
         "tercLvlDchrgPump": this.firServicesNocFormPart3.controls['dischargeOfTerraceLevelPump'].value,
         "trcLvlPumpHead": this.firServicesNocFormPart3.controls['headTerraceLevelPump'].value,
         "trcRemarks": this.firServicesNocFormPart3.controls['pumpingRemarks'].value,
         "wtrLvlUndrGrndtank": this.firServicesNocFormPart4.controls['locationOfUndergroundTank'].value,
         "wtrUndrGrndTankCapcity": this.firServicesNocFormPart4.controls['undergroundTankCapacity'].value,
         "wtrDrawoffConnect": this.firServicesNocFormPart4.controls['drawOffConnection'].value,
         "wtrFireServiceInlet": this.firServicesNocFormPart4.controls['fireServiceInlet'].value,
         "wtrAcsTank": this.firServicesNocFormPart4.controls['accessToTank'].value,
         "wtrTankOverHdCapcty": this.firServicesNocFormPart4.controls['overheadTankCapacity'].value,
         "wtrLdrFrInspct": this.firServicesNocFormPart4.controls['ladderForInspection'].value,
         "wtrCrssSecDrawtanks": this.firServicesNocFormPart4.controls['crossSectionDrawingTank'].value,
         "wtrTankRemarks": this.firServicesNocFormPart4.controls['waterStorageRemarks'].value,
         "wtrExitSignage": this.firServicesNocFormPart4.controls['exitSignage'].value,
         "pressurLift": this.firServicesNocFormPart4.controls['noOfPassengerLifts'].value,
         "lftFiremanGrndngSwtch": this.firServicesNocFormPart4.controls['firemenLiftSwich'].value,
         "lftPrsrShaft": this.firServicesNocFormPart4.controls['pressurizationOfLiftShaft'].value,
         "lftPrsrLobby": this.firServicesNocFormPart4.controls['pressurizationOfLiftLobby'].value,
         "liftRemarks": this.firServicesNocFormPart4.controls['provisonRemarks'].value,
         "lftStandByPowerSupply": this.firServicesNocFormPart4.controls['powerSupply'].value,
         "refgLvlFlr": this.firServicesNocFormPart4.controls['levelFloor'].value,
         "rfgAreaEachLevel": this.firServicesNocFormPart4.controls['areaAtEachLevel'].value,
         "rfgDrctAcsNrStairCases": this.firServicesNocFormPart4.controls['directAccessToStaircase'].value,
         "rfgFireChkFloor": this.firServicesNocFormPart4.controls['fireCheckFloor'].value,
         "rfgRemarks": this.firServicesNocFormPart4.controls['refugeRemarks'].value,
         "fireCtrlLocNrMainEntrance": this.firServicesNocFormPart4.controls['proposedLocationOfControl'].value,
         "fireCtrlRoomProvSafetyOfcr": this.firServicesNocFormPart4.controls['provisionOfFireSafetyOfficer'].value,
         "fireCtrlRoomRemarks": this.firServicesNocFormPart4.controls['controlRoomRemarks'].value,
         "fireCtrlRoomSpclProtSys": this.firServicesNocFormPart4.controls['fireProtectionSystems'].value,
         "noOfPsngrLift": this.firServicesNocFormPart4.controls['noOfPassengerLifts'].value
       },
       "drawingDocumentsModel": {
         "layoutRemark": "",
         "drawingRemark": "",
         "smokeDwgRemark": "",
         "fireDwgRemark": "",
         "otherRemark": "",
         "remark": this.firServicesNocFormPart5.controls['remarks'].value,
         "layout": this.firServicesNocFormPart5.controls['layout'].value,
         "drawingFile": this.firServicesNocFormPart5.controls['drawingFile'].value,
         "smokeDrawing": this.firServicesNocFormPart5.controls['smokeDrawing'].value,
         "firefighting": this.firServicesNocFormPart5.controls['firefighting'].value,
         "other": this.firServicesNocFormPart5.controls['other'].value,
       },
       "establishmentModel":this.establishmentDetailsForm.value,
      //  "fireNocMultipleBasementArea": {
      //    "basementNo": "Basement 1",
      //    "basementArea": 300,
      //    "basementPurpose": "test",
      //    "displayOrder": 0
      //  },
      "fireNocMultipleBasementAreaList": basementWiseArea,
      "fireNocMultipleClassroomAreaList":classRoomWiseList,
      //  "fireNocMultipleClassroomArea": {
      //    "establishmentGenId": 0,
      //    "classRoomNo": 1,
      //    "classRoomArea": 300,
      //    "noStdntClsRoom": 100,
      //    "displayOrder": 0
      //  },
      //  "requestModel":{
      //   "dfsVer": 0,
      //   "firstName": this.ownerDetailsForm.controls['firstName'].value,
      //   "lastName": this.ownerDetailsForm.controls['lastName'].value,
      //   "ownerDob": this.ownerDetailsForm.controls['dateOfBirth'].value,
      //   "nationality": this.ownerDetailsForm.controls['nationality'].value,
      //   "landlineNo": this.ownerDetailsForm.controls['landLineNumber'].value,
      //   "mobileNo": this.ownerDetailsForm.controls['mobileNumber'].value,
      //   "ownerEmail": this.ownerDetailsForm.controls['email'].value,
      //   "alternateEmail": this.ownerDetailsForm.controls['altEmail'].value,
      //   "aadhaar_card_no": this.ownerDetailsForm.controls['aadharNo'].value,
      //   "panNumber": this.ownerDetailsForm.controls['panNumber'].value,
      //   "ownerAddress1": this.ownerDetailsForm.controls['resAddress1'].value,
      //   "ownerAddress2": this.ownerDetailsForm.controls['resAddress2'].value,
      //   "city": this.ownerDetailsForm.controls['city'].value,
      //   "pincode": this.ownerDetailsForm.controls['pinCode'].value,
      //   "state": this.ownerDetailsForm.controls['state'].value,
      //   "officAddress1": this.ownerDetailsForm.controls['officeAddress1'].value,
      //   "officAddress2": this.ownerDetailsForm.controls['officeAddress2'].value,
      //   "officeCity": this.ownerDetailsForm.controls['officeCity'].value,
      //   "officePincode": this.ownerDetailsForm.controls['officePinCode'].value,
      //   "officeState": this.ownerDetailsForm.controls['officeState'].value,
      //   "createdBy": this.archiectDetailsForm.controls['COARegistrationNo'].value,
      //   "seName": this.SEDetailsForm.controls['nameSE'].value,
      //   "seLicNo": this.SEDetailsForm.controls['licenceNo'].value,
      //   "seMobileNo": this.SEDetailsForm.controls['mobileNumberArchitect'].value,
      //   "seEmailId": this.SEDetailsForm.controls['emailIdArchitect'].value,
      //   "status": '',
      //   "flag": "",
      //   "transactionNo": "",
      //   "transactionDtm": "",
      //   "renewalVersion": 0,
      //   "amount": 0,
      //   "receiptNo": "",
      //   "updateDtm": "",
      //   "receiptName": "",
      //   "receiptUuid": "",
      //   "inspectionDate": "",
      //   "processInstanceGenId": 0,
      //   "uploadCertificate": this.SEDetailsForm.controls['uploadCertificate'].value,
      //   "aadharCard": this.ownerDetailsForm.controls['aadharCard'].value,
      //   "panCardFile": this.ownerDetailsForm.get('panCardFile')?.value,
      //   "ownerPhoto": this.ownerDetailsForm.controls['ownerPhoto'].value,
      //   "propertyOwnership": this.ownerDetailsForm.controls['propertyOwnership'].value,
      //   "middleName": this.ownerDetailsForm.controls['middleName'].value,
      //   "issuedDtm": this.SEDetailsForm.controls['licenseIssusedDate'].value,
      //  },
      "sanctionDetailsModel": {
       "sanctionDate": this.sanctionDetailsForm.controls['sanctionDate'].value,
      //  "sanctionNo": this.sanctionDetailsForm.controls['sanctionNo'].value,
      "sanctionNo":33,
       "sanctionIssuanceDate": this.sanctionDetailsForm.controls['sanctionIssuanceDate'].value,
       "certificate": this.sanctionDetailsForm.controls['completionCertificateIssued'].value,
       "certificateIssuanceDate": this.sanctionDetailsForm.controls['certificateIssuanceDate'].value,
       "altPlanReleased": this.sanctionDetailsForm.controls['AltPlanReleased'].value,
       "altPlanId": this.sanctionDetailsForm.controls['alterationID'].value,
       "altDate": this.sanctionDetailsForm.controls['altDate'].value,
       "regularized": this.sanctionDetailsForm.controls['regularized'].value,
      //  "regularizationId": this.sanctionDetailsForm.controls['regularizationId'].value,
      "regularizationId":66,
       "regularizationDate": this.sanctionDetailsForm.controls['regularizationDate'].value,
       "sanctionPlan": this.sanctionDetailsForm.controls['sanctionPlan'].value,
       "sanctionLetter": this.sanctionDetailsForm.controls['sanctionLetter'].value,
       "completionCertificate": this.sanctionDetailsForm.controls['completionCertificate'].value,
       "completionPlan": this.sanctionDetailsForm.controls['completionPlan'].value,
       "altPlanDoc": this.sanctionDetailsForm.controls['altPlanDoc'].value,
       "alterationLetter": this.sanctionDetailsForm.controls['alterationLetter'].value,
       "regularizationPlan": this.sanctionDetailsForm.controls['regularizationPlan'].value,
       "regularizationLetter": this.sanctionDetailsForm.controls['regularizationLetter'].value,
       "drawingVerified": this.sanctionDetailsForm.controls['drawingVerified'].value,
       "structureStabilityCertificate": this.sanctionDetailsForm.controls['structureStabilityCertificate'].value,
      },
      "propertyDetail":this.propertyDetailsForm.value,
      //  "multipleFloorWiseArea": {
      //    "floorNumber": "Floor 1",
      //    "floorArea": 300,
      //    "displayOrder": 0
      //  }
      //"multipleFloorWiseAreaList":this.propertyDetailsForm.get('floors').value
      "multipleFloorWiseAreaList":floorWiseList,
       
      "seDetails": seDetails
     
     }
     this.spinerLoader = true;
     const urlParams = {
      planGenId: this.planGenId,
    };
    
     
     let url=this.apiConstant.fireNOC.saveFirenocRegistation;
     this.service.postParamService(url, saveFireNocJson,urlParams).subscribe((res: any) => {
        console.log('successfull--res', res);
        this.spinerLoader = false;
        this.fireNocData=res.flag;
       // this.planGenId=this.fireNocData?.planGenId;
        this.service.setFireNoc(this.planGenId);
        this.buildEstablishmentForm()
        this.buildPropertyDetailsForm()
        if(this.fireNocData == 300){
          this.isSuccess=true;
        }
      })
    }
  }
  // redirect(event:any){
  //   console.log("this is login id ----------------->",this.loginId)
  //   this.router.navigate(['fire-noc/fire-noc/payment'], {
  //     state: {
  //       loginId: this.loginId,
  //       requestId: this.planGenId
  //     }
  //   })
  // }
  redirect(event:any){
    console.log("login id-------------------->",this.loginId)
    this.router.navigate(['fire-noc/payment-fire-noc/payment'], {
      state: {
        loginId: this.fireNocData.loginId,
        requestId: this.planGenId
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

  ownersDetails: any;
  ownersData(genId: any) {
    let url = API_PATH.fireNOC.ownerData;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.service.getService(url, parms).subscribe((res: any) => {
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          const splitdob = res[0].ownerDob.split('T')
          res[0].ownerDob = splitdob[0]
          this.ownersDetails = res[0];
          this.setOwnerDetails(this.ownersDetails);
          // this.fireNocStatusData(this.ownersDetails?.['status']);
          //this.service.setPaymentType(this.ownersDetails.paymentStatusId)
          // this.getRegistrationStatus.emit(this.ownersDetails.paymentStatusId);
          // this.architectLoginId = this.ownersDetails?.['createdBy'];
          this.architectDetail(this.ownersDetails?.['createdBy']);
          this.buildArchitectDetailsForm();
          this.spinerLoader = false;
          console.log("data we got:   " + this.ownersDetails);
        }
      )
  }

  applicantDetails: any;
  applicantData(genId: any) {
    let url = API_PATH.fireNOC.applicantsData;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.service.getService(url, parms).subscribe((res: any) => {
          this.applicantDetails = res[0];
          this.setApplicant(this.applicantDetails);
          this.spinerLoader = false;
          console.log("data we got:   " + this.applicantDetails);
        }
      )
  }
  architectDetail(licenceNo:any){
    let requestData: any = '?licenceNo=' + licenceNo;
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data;
        console.log("res.data[0]", res.data);
        this.archiectDetailsForm.patchValue({
          nameArchitect: (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName),
          COARegistrationNo: licenceNo,
          mobileNumberArchitect: Number(data.mobileNo) || 0,
          landLineNo:Number(data.landlineNo) || "NA",
          emailIdArchitect: data.email || "NA",
          alternateEmail:data.alternateEmail || "NA",
          address: data.address || "NA",
          validation:(data.validMonth+"/"+data.validYear) || "NA",
          regValidMonth: data.validMonth || "NA",
          regValidYear: data.validYear || "NA",
        });
      }
    })
  }
  setOwnerDetails(data:any){
    this.ownerDetailsForm.patchValue({
      salutation: 'Mr.',
      firstName: data?.firstName,
      middleName: data?.middleName,
      lastName: data?.lastName,
      nationality: 'Indian',
      dateOfBirth: data?.ownerDob,
      landLineNumber: data?.landlineNo,
      mobileNumber: data?.mobileNo,
      email: data?.ownerEmail,
      altEmail: data?.alternateEmail,
      aadharNo: data?.aadhaar_card_no,
      aadharCard: this.documentForm(),
      panNumber: data?.panNumber,
      panCardFile: this.documentForm(),
      resAddress1: data?.ownerAddress1,
      resAddress2: data?.ownerAddress2,
      city: data?.city,
      pinCode: data?.pincode,
      state: data?.state,
      officeAddress1: data?.ownerAddress1,
      officeAddress2: data?.ownerAddress2,
      officeCity: data?.officeCity,
      officePinCode: data?.officePincode,
      officeState: data?.officeState,
      ownerPhoto: this.documentForm(),
      propertyOwnership: this.documentForm()
    })
  }
  setApplicant(data:any){
    this.applicantDetailsForm.patchValue({
      dfsVer:data?.dfsVer,
      // salutation: ['', [Validators.required]],
      firstName: data?.firstName,
      middleName: data?.middleName,
      lastName: data?.lastName,
      nationality: 'Indian',
      // dateOfBirth: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      landLineNo: data?.landLineNo,
      mobileNumber: data?.mobileNumber,
      email: data?.email,
      altEmail: data?.altEmail,
      aadharNo: data?.aadharNo, 
      panNumber: data?.panNumber,
      resAddress1: data?.resAddress1,
      resAddress2: data?.resAddress2,
      city: data?.city,
      pinCode: data?.pinCode,
      state: data?.state,
      officeAddress1: data?.officeAddress1,
      officeAddress2: data?.officeAddress2,
      officeCity: data?.officeCity,
      officePinCode: data?.officePinCode,
      officeState: data?.officeState,
      aadharCard: this.documentForm(),
      panCardFile: this.documentForm(),
      ownerPhoto:this.documentForm(),
      rentAgreement:this.documentForm()
    })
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
}



