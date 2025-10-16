import { Component, ElementRef, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MatSelectChange } from '@angular/material/select';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth.service';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-owner-registration',
  templateUrl: './owner-registration.component.html',
  styleUrls: ['./owner-registration.component.scss']
})
export class OwnerRegistrationComponent {
  apiConstant = API_PATH;
  spinerLoader: boolean = false;
  isSuccess: boolean = false;
  personalDetailsForm!: FormGroup
  addressDetailsForm!: FormGroup
  professionalDetailsForm!: FormGroup
  passwordDetailsForm!: FormGroup;
  personalDetails: boolean = false;
  addressDetails: boolean = true;
  passwordDetails: boolean = true;
  @ViewChild('captchaInput', { read: ElementRef }) captchaInput!: ElementRef<HTMLInputElement>;
  captchaText: string = this.generateCaptcha();
  captchaMismatch: boolean = false;
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  photographFileNotFound:boolean = false;
  aadharFileNotFound:boolean = false;
  panCardFileNotFound:boolean = false;
  response: any;
  selectedIndex: number = 0;
  salutation: any = ['Mr.', 'Ms.', 'Miss.', 'M/S.', 'Mrs.','Dr.'];
  maxDob: Date;
  minDob: Date;
  allData: any = {}
  securityReason: any = [
    { id: 1, value: "In what city were you born?" },
    { id: 2, value: "What is the name of your favourite pet?" },
    { id: 3, value: "What is your mother's maiden name?" },
    { id: 4, value: "What was the make of your first car?" },
    { id: 5, value: "What was your favourite food as a child?" }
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
    'Andaman and Nicobar Islands', 
    'Chandigarh', 
    'Dadra and Nagar Haveli' , 
    'Daman and Diu', 
    'Delhi (NCT)', 
    'Jammu and Kashmir', 
    'Ladakh', 
    'Lakshadweep',
    'Puducherry'
  ]
  ownerName: string = "";

  constructor(private router: Router,
    private authService: AuthService,
    private service: McdService,
    private fb: FormBuilder) {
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
 today: Date = new Date(); // Sets today's date
  
  ngOnInit() {
    this.buildPersonalDetailsForm()
    this.buildAddressDetailsForm()
    this.buildPasswordDetailsForm()
    this.personalDetails = false;
    this.addressDetails = false;
    this.passwordDetails = false;
    this.passwordDetailsForm.get(['securityAnswer'])?.disable();
    document.body.addEventListener('click', (event) => {

    });
  }

  valiReq() {
    return [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]
  }

  buildPersonalDetailsForm() {
    this.personalDetailsForm = this.fb.group({
      salutation: ['', [Validators.required]],
      firstName: this.fb.control("", this.valiReq()),
      middleName: ['', [Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]],
      lastName: this.fb.control("", this.valiReq()),
      // landlineNumber: ['', [Validators.pattern("^(1\s|1|)?((\(\d{3}\))|\d{3})(\-|\s)?(\d{3})(\-|\s)?(\d{4})$")]],
      landLineNumber: ['', Validators.pattern("^((\\+91-?)|0)?[0-9]{15}$")],
      mobileNumber: ['', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      emailId: ['', [Validators.required, Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      aadharNumber: ['', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^\d{12}$/)]],
      eadharCard: this.documentForm(),
      pancard: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10),Validators.pattern("[A-Z]{5}[0-9]{4}[A-Z]{1}")]],
      panCardFile: this.documentForm(),
      photoGraphFile: this.documentForm(),
      photoGraph:[''],
      dob:['',[Validators.required]]
    });
  }

  buildAddressDetailsForm() {
    this.addressDetailsForm = this.fb.group({
      residentialAddress: this.fb.group({
        address1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
        address2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
        state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6),Validators.pattern(/^[0-9]*$/)]],
      }),
      officialAddress: this.fb.group({
        address1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
        address2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
        state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6),Validators.pattern(/^[0-9]*$/)]],
      }),
      isSameAddress: this.isSameAddressControl

    });

    // Initialize officialAddress with default values
    this.addressDetailsForm.get('officialAddress')?.setValue({
      address1: '',
      address2: '',
      state: '',
      city: '',
      pinCode: ''
    });
  }

  public isSameAddressControl: FormControl = new FormControl(false);
  copyAddress(event: any): void {
    const isSameAddress = event.checked;
    if (isSameAddress) {
      const residentialAddress = this.addressDetailsForm.get('residentialAddress')?.value;
      this.addressDetailsForm.get('officialAddress')?.patchValue(residentialAddress);

      // Disable official address fields
      this.addressDetailsForm.get('officialAddress')?.disable();
    } else {
      // Enable official address fields
      this.addressDetailsForm.get('officialAddress')?.setValue({
        address1: '',
        address2: '',
        state: '',
        city: '',
        pinCode: ''
      });
      this.addressDetailsForm.get('officialAddress')?.enable();
    }
  }

  buildPasswordDetailsForm() {
    this.passwordDetailsForm = this.fb.group({
      securityQuestion: ['', [Validators.required]],
      securityAnswer: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(25)]],
      // choosePassword: ['', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{9,25}$/)]],
      choosePassword: ['', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\S\s])(?=.*[!@#$%^&*])[A-Za-z\d\S\s!@#$%^&*]{9,25}$/)]],
      confirmPassword: ['', [Validators.required, this.matchPasswords.bind(this)]],
      // captchaText: ['', Validators.required],
      captchaText: ['', [Validators.required, this.matchCaptcha.bind(this)]],
    });
  }

  // Custom validator function
  matchCaptcha(control: AbstractControl): ValidationErrors | null {
    const captchaInput = control.value;
    const captchaText = this.captchaText;
    if (captchaInput !== captchaText) {
      return { captchaMismatch: true };
    }

    return null;
  }

  matchPasswords(control: AbstractControl) {
    const password = control.root.get('choosePassword')?.value;
    const confirmPassword = control.value;
    return password === confirmPassword ? null : { passwordsNotMatch: true };
  }

  generateCaptcha(): string {
  const possibleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let captcha = '';
  for (let i = 0; i < 6; i++) {
    captcha += possibleChars.charAt(Math.floor(Math.random() * possibleChars.length));
  }
  return captcha;
}

refreshCaptcha(): void {
  this.captchaText = this.generateCaptcha();
  if (this.captchaInput) {
    this.captchaInput.nativeElement.value = '';
  }
  this.captchaMismatch = false;
}

isSecurityQuestionFound(event: MatSelectChange) {
  const question = event.value;
  if (event.value !== "") {
    this.passwordDetailsForm.get('securityAnswer')?.enable();
  }
  // console.log("question==========", question);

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

uploadFile(event: any, formNames: any, formControlNames: any, fileName: any) {
  //this.fileTypeValidate = false; 
  this.fileSizeValidate = false;
  var fileData = event.target.files[0];
  if (!fileData) {
    this.fileNotFound = true;
    formNames.controls[formControlNames].setValue({
    docName: '',
    docContentType: '',
    docFileName: '',
    docByteStream: '',
    docUUID: ''
    })  
    if (formControlNames=="photograph"){
      this.photographFileNotFound=true
    } else if (formControlNames == "panCardFile") {
      this.panCardFileNotFound = true
    } 
    else if (formControlNames == "eadharCard") {
      this.aadharFileNotFound = true
    }
    return;
  }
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
    let jsonData = ({
      docFileName: fileData.name.split('.')[0],
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      docName: fileName,
      doctype: fileName
    })
     let apiUrl=this.apiConstant.Registration.converToUuidReg;
    this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
      setTimeout(() => {(formNames.get([formControlNames]).patchValue({
          docFileName: res.docFileName,
          docContentType: res.docContentType,
          docUUID: res.docUUID,
          docName: res.docName,
          doctype: res.docName
         }))
      }, 500);

    });
  };
}

openRequest(loginId: any) {
  // loginId=(this.registrationType=="SE")?loginId:this.userDetails.GenID;
  const base_url = window.location.href.replace(/\/login$/, '/');
  console.log("base_url",base_url);
  const URL = `${base_url}/${loginId}`;  
  console.log("URL=====",URL);  
  // let URL = `/user-registration/SE/view?user=${loginId}`;
  window.open(URL, '_blank');
}
resetForm(){
  this.personalDetailsForm.reset();
  this.addressDetailsForm.reset();
  this.passwordDetailsForm.reset();
}

saveOwnerDetails(){
  if(this.personalDetailsForm.invalid || this.addressDetailsForm.invalid || this.passwordDetailsForm.invalid){
    this.photographFileNotFound = true;
    this.aadharFileNotFound = true;
    this.panCardFileNotFound = true;
    return
  }else{
    this.photographFileNotFound = false;
    this.aadharFileNotFound = false;
    this.panCardFileNotFound = false;
    this.allData.personalDetails = this.personalDetailsForm.value
    const addressDetails = {
      residentialAddress: this.addressDetailsForm.get('residentialAddress')?.value,
      officialAddress: this.addressDetailsForm.get('officialAddress')?.value
    };
    this.allData.addressDetails = addressDetails;
    this.allData.passwordDetails = this.passwordDetailsForm.value
  }
}

submitRegistrationForm(finalData: any) {
  console.log("finalData", finalData);
  this.spinerLoader = true;
  let APIPath =this.apiConstant.propertyOwner.saveOwnerDetail;
  this.service.postService(APIPath, finalData)
    .subscribe(
      (res: any) => {
        console.log('successfull--res', res);
         this.response = res;
        this.spinerLoader = false;
        if(this.response){
          this.isSuccess = true;
        } 
      },
      (error) => {
        this.spinerLoader = true;
      }
    );
}

onInputChange(event: any): void {
  const inputValue = event.target.value.toUpperCase();
  this.personalDetailsForm.get('pancard')?.setValue(inputValue);
} 

public tabChanged(tabChangeEvent: MatTabChangeEvent): void {
  this.selectedIndex = tabChangeEvent.index;
}


public nextStep() {
  this.selectedIndex += 1;
  // console.log(this.selectedIndex)
}

public previousStep() {
  this.selectedIndex -= 1;
}
resetPersonalForm(){
  this.personalDetailsForm.reset();
  this.personalDetailsForm.controls['photograph'].setValue({
    docName: '',
    docContentType: '',
    docFileName: '',
    docByteStream: '',
    docUUID: ''
    })  
    this.photographFileNotFound=false;
    this.aadharFileNotFound = false;
    this.panCardFileNotFound = false;
}
resetAddressForm(){
  this.addressDetailsForm.reset();
}
resetPasswordForm(){
  this.passwordDetailsForm.reset();
}
personalDetailsSubmit() {
  if (this.personalDetailsForm.invalid) {
    this.photographFileNotFound = true;
    this.aadharFileNotFound = true;
    this.panCardFileNotFound = true;
    return
  } else {
    this.photographFileNotFound = false;
    this.aadharFileNotFound = false;
    this.panCardFileNotFound = false;
    this.allData.personalDetails = this.personalDetailsForm.value
    this.ownerName = this.personalDetailsForm.get('firstName')?.value + " " + this.personalDetailsForm.get('middleName')?.value + " " + this.personalDetailsForm.get('lastName')?.value
    // {
    //   "salutation": this.personalDetailsForm.controls['salutation'].value,
    //   "firstName": this.personalDetailsForm.controls['firstName'].value,
    //   "middleName": this.personalDetailsForm.controls['middleName'].value,
    //   "lastName": this.personalDetailsForm.controls['lastName'].value,
    //   // landlineNumber: ['', [Validators.pattern("^(1\s|1|)?((\(\d{3}\))|\d{3})(\-|\s)?(\d{3})(\-|\s)?(\d{4})$")]],
    //   "landLineNumber": this.personalDetailsForm.controls['landLineNumber'].value,
    //   "mobileNumber": this.personalDetailsForm.controls['mobileNumber'].value,
    //   "emailId": this.personalDetailsForm.controls['emailId'].value,
    //   "alternateEmailId": this.personalDetailsForm.controls['alternateEmailId'].value,
    //   "photograph": this.personalDetailsForm.controls['photograph'].value['docUUID'],
    //   "aadharNumber": this.personalDetailsForm.controls['aadharNumber'].value,
    //   "eadharCardUUID": this.personalDetailsForm.controls['eadharCard'].value['docUUID'],
    //   "pancard": this.personalDetailsForm.controls['pancard'].value,
    //   "panCardFileUUID": this.personalDetailsForm.controls?.['panCardFile'].value['docUUID'],
    // }
    console.log("allData.personalDetails", this.allData);
    this.nextStep()
  }
}
addressDetailsSubmit() {
  if (this.addressDetailsForm.invalid) {
    return
  } else {
    const addressDetails = {
      residentialAddress: this.addressDetailsForm.get('residentialAddress')?.value,
      officialAddress: this.addressDetailsForm.get('officialAddress')?.value
    };

    this.allData.addressDetails = addressDetails;
    // console.log("addressDetails", addressDetails);
    console.log("allData.addressDetails", this.allData);
    this.nextStep()
  }
}
  passwordDetailsFormSubmit() {
    if (this.passwordDetailsForm.invalid) {
      return
    } else {
      this.allData.passwordDetails = this.passwordDetailsForm.value
      this.submitRegistrationForm(this.allData);
    }

  }
  // CHECK PAN-CARD EXIST
  checkpanExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckpanNumber?panNumber=BEIPK3418P 
    const panNumber = this.personalDetailsForm.get('pancard')?.value;
    if (panNumber.length === 10) {
      const regex = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
      var result=panNumber.match(regex);
      
      if (result == null) {
        console.log("pan check==="+result);
        this.personalDetailsForm.controls.pancard.markAsTouched();
        // this.loginForm.controls.email.invalid = true;
      } else {
        console.log("pan check==="+result);
        const linkref = "?panNumber=";
        const apiUrl = `${API_PATH.Registration.verifyPanNumber}${linkref}`;
        // this.service.getDataService(apiUrl, panNumber).subscribe((res: any) => {
        //   console.log("responseData======", res);
        //   if (res.message.includes("TRUE")) {
        //     this.personalDetailsForm.get('pancard')?.setErrors({ 'panExists': true });
        //   } else {
        //     this.personalDetailsForm.get('pancard')?.setErrors(null);
        //   }
        // });
      }
    }
  }
  // CHECK AADHAR EXIST
  checkAadharExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckAadharNumber?aadharNumber=876565456724
    const aAdharNumber = ""+this.personalDetailsForm.get('aadharNumber')?.value;
    console.log("Hello", aAdharNumber);
    if (aAdharNumber.length === 12) {
      const linkref = "?aadharNumber=";
      const apiUrl = `${API_PATH.Registration.verifyAadharNumber}${linkref}`;
      this.service.getDataService(apiUrl, aAdharNumber).subscribe((res: any) => {
        console.log("responseData======", res);
        if (res.message.includes("TRUE")) {
          this.personalDetailsForm.get('aadharNumber')?.setErrors({ 'AadharExist': true });
        } else {
          this.personalDetailsForm.get('aadharNumber')?.setErrors(null);
        }
      });
    }
  }


}
