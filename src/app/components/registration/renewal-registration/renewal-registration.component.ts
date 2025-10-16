import { DatePipe } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MatSelectChange } from '@angular/material/select';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { RegistrationJSON } from 'src/app/CONSTANTS/registrationForm-JSON';
import { AuthService } from 'src/app/auth.service';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { EUndertakingComponent } from '../e-undertaking/e-undertaking.component';
import { EUndertakingRenewalComponent } from '../e-undertaking-renewal/e-undertaking-renewal.component';
import { PDFDocument } from 'pdf-lib';
import { IndemnityBondComponent } from '../indemnity-bond/indemnity-bond.component';
import { RegistrationService } from '../registration.service';

@Component({
  selector: 'app-renewal-registration',
  templateUrl: './renewal-registration.component.html',
  styleUrls: ['./renewal-registration.component.scss']
})
export class RenewalRegistrationComponent implements OnInit{
  @ViewChild('captchaInput', { read: ElementRef }) captchaInput!: ElementRef<HTMLInputElement>;
  captchaText: string = this.generateCaptcha();
  captchaMismatch: boolean = false;

  selectedIndex: number = 0;
  // trackByFn: TrackByFunction<any>;
  startDate = new Date(1950, 0, 1);
  personalDetailsForm!: FormGroup
  addressDetailsForm!: FormGroup
  professionalDetailsForm!: FormGroup
  passwordDetailsForm!: FormGroup;
  renewalDocumentsForm! : FormGroup;

  personalDetails: boolean = false;
  addressDetails: boolean = true;
  professionalDetailsss: boolean = true;
  passwordDetails: boolean = true;

  responseData = RegistrationJSON;
  selectedOption: any;
  searchControl = new FormControl();
  yearArr: any = [];
  fileNotFound: boolean = false
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  allData: any = {}
  years: any = [];

  salutation: any = ['Mr.', 'Ms.', 'Miss.', 'M/S.', 'Mrs.'];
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
  ]
  months = [
    "January",
    " February",
    " March",
    " April",
    " May",
    " June",
    " July",
    " August",
    " September",
    " October",
    " November",
    " December",
  ]
  validMonth:any;
  relationList: any = [
    { id: 1, value: 'Son Of' },
    { id: 2, value: 'Wife' },
    { id: 3, value: 'Daughter Of' },
  ];
  fullName:any="";
  soName:any;
  address:any;
  yearRE:any

  response: any

  filteredOptions!: string[];
  spinerLoader: boolean = false;
  apiConstant = API_PATH;
  userType: string = ''
  mcdRegistered!: boolean;
  isDebar!: boolean;
  registrationType: any;
  userDetails: any;
  allStoredData: any;
  loginId: any;
  constructor(private router: Router,
    private authService: AuthService,
    public datepipe: DatePipe,
    private service: McdService,
    private fb: FormBuilder,
    public registrationService:RegistrationService,
    private route: ActivatedRoute) {
    // this.refreshCaptcha();
    this.filteredOptions = this.statesList;
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(value => {
        this.filterOptions(value);
      });
    //this.response = RegistrationJSON.data.SE_registration;
    //   console.log("this.response=====ABC", this.response);
    this.route.params.subscribe(params => {
      this.registrationType = params['userType'];
    });
    console.log("type ====" + this.registrationType)
    let currentYear = new Date().getFullYear();
    for (let i = currentYear; i <= (currentYear + 19); i++) {
      this.years.push(i);
    }
    let userData: any = localStorage?.getItem('userData');
    this.loginId = JSON.parse(userData)?.mcdApplicationUser?.biometricId;
  }


  filterOptions(value: string): void {
    this.filteredOptions = this.statesList.filter(option =>
      option.toLowerCase().includes(value.toLowerCase())
    );
  }


  ngOnInit(): void {
    
    console.log("calling ngonit------------>")
    this.buildPersonalDetailsForm()
    this.buildAddressDetailsForm()
    this.buildProfessionalDetailsForm();
    this.buildPasswordDetailsForm()
    this.buildRenewalDocumentsForm();

    this.getYearFunction();
    this.viewRegisteredUser(this.loginId.toLowerCase());
    // console.log(this.yearArr)
    this.personalDetails = false;
    this.addressDetails = false;
    this.professionalDetailsss = false;
    this.passwordDetails = false;
    this.userType = "SE"
    this.passwordDetailsForm.get(['securityAnswer'])?.disable();
    document.body.addEventListener('click', (event) => {

    });
    let Aadhar = this.personalDetailsForm.get('eadharCard')
    console.log("aadhar document form-------------->",Aadhar)
  }



  isSecurityQuestionFound(event: MatSelectChange) {
    const question = event.value;
    if (event.value !== "") {
      this.passwordDetailsForm.get('securityAnswer')?.enable();
    }
    // console.log("question==========", question);

  }



  valiReq() {
    return [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]
  }
  buildPersonalDetailsForm() {
    this.personalDetailsForm = this.fb.group({
      salutation: ['',[Validators.required]],
      //firstName: this.fb.control("", this.valiReq()),
      firstName:['',[Validators.required]],
      middleName: [''],
      lastName: this.fb.control("", this.valiReq()),
      relationOf: ['', [Validators.required]],
      relationName: this.fb.control("", this.valiReq()),
      nationality: [{ value: 'Indian', disabled: true }, [Validators.required]],
      //nationality: [{ value: 'Indian', disabled: true }, [Validators.required]],
      dateOfBirth: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      // landlineNumber: ['', [Validators.pattern("^(1\s|1|)?((\(\d{3}\))|\d{3})(\-|\s)?(\d{3})(\-|\s)?(\d{4})$")]],
      landLineNumber: [''],
      mobileNumber: ['', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      emailId: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      aadharNumber: ['', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^\d{12}$/)]],
      eadharCard:this.documentForm(),
      pancard: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      panCardFile: this.documentForm(),
    });
  }

  onInputChange(event: any): void {
    const inputValue = event.target.value.toUpperCase();
    this.personalDetailsForm.get('pancard')?.setValue(inputValue);
  }

  buildAddressDetailsForm() {
    this.addressDetailsForm = this.fb.group({
      residentialAddress: this.fb.group({
        address1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        address2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]],
      }),
      officialAddress: this.fb.group({
        address1: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        address2: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        city: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]],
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

  buildProfessionalDetailsForm() {
    this.professionalDetailsForm = (this.registrationType=="Supervisor")?(this.fb.group({
      degreeCertificate: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      masterDegree: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      phd: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      // indenminityBond: this.documentForm(),
      highSchoolCertificate: this.documentForm(),
      diplomaCertificate: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      debarredOrgnisation: ['no', [Validators.required]],
      // seniorSecondarySchoolCertificate: this.documentForm(),
      photograph: this.documentForm(),
      experienceCertificate: this.documentForm(),
      // idProof: this.documentForm(),
      // undertaking: this.documentForm(),
      isRegisteredWithMcd: new FormControl('no', [Validators.required,]),
      // registeredWithMcdCertificate: this.documentForm(),
      shortProfileRemarks: new FormControl('', [Validators.required, Validators.maxLength(5000),]),
      isDebarred: ['no', [Validators.required]],

    })):(this.registrationType=="Engineer")? (this.fb.group({
      degreeCertificate: this.documentForm(),
      masterDegree: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      phd: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      // indenminityBond: this.documentForm(),
      highSchoolCertificate: this.documentForm(),
      diplomaCertificate: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      // seniorSecondarySchoolCertificate: this.documentForm(),
      photograph: this.documentForm(),
      debarredOrgnisation: ['no', [Validators.required]],
      experienceCertificate: this.documentForm(),
      // idProof: this.documentForm(),
      // undertaking: this.documentForm(),
      isRegisteredWithMcd: new FormControl('no', [Validators.required,]),
      // registeredWithMcdCertificate: this.documentForm(),
      shortProfileRemarks: new FormControl('', [Validators.required, Validators.maxLength(5000),]),
      isDebarred: ['no', [Validators.required]],
    })):(this.registrationType=="Architect")? (this.fb.group({
      degreeCertificate: this.documentForm(),
      masterDegree: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      phd: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      // indenminityBond: this.documentForm(),
      highSchoolCertificate: this.documentForm(),
      councilOfArchitectCertificate: this.documentForm(),
      // seniorSecondarySchoolCertificate: this.documentForm(),
      photograph: this.documentForm(),
      experienceCertificate: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: [''],
        doctype: ['']
      }),
      debarredOrgnisation: ['no', [Validators.required]],
      // idProof: this.documentForm(),
      //undertaking: this.documentForm(),
      isRegisteredWithMcd: new FormControl('yes', [Validators.required,]),
      // registeredWithMcdCertificate: this.documentForm(),
      shortProfileRemarks: [''],
      isDebarred: ['no', [Validators.required]],
      councilArchitectRegistration: ['',[Validators.required,Validators.minLength(11), Validators.maxLength(20)]],
      validToMonth: ['', [Validators.required]],
      validToYear: ['', [Validators.required]],
      professionalDetails:['A']
    })):(this.fb.group({
      degreeCertificate: this.documentForm(),
      masterDegree: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: ['']
      }),
      phd: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: ['']
      }),
      highSchoolCertificate: this.documentForm(),
      photograph: this.documentForm(),
      experienceCertificate: this.documentForm(),
      // eadharCard: this.documentForm(),
      // panCardFile: this.documentForm(),
      // idProof: this.documentForm(),
      // undertaking: this.documentForm(),
    //   earlierRegister: new FormControl('no', [Validators.required,]),
    //  // registrationCertificate: this.documentForm(),
       shortProfileRemarks: new FormControl('', [Validators.required, Validators.maxLength(5000),]),
       debarredOrgnisation: ['no', [Validators.required]],
      
      // debarLetter: this.fb.group({
      //   docName: ['', [Validators.required]],
      //   docContentType: ['', [Validators.required]],
      //   docFileName: ['', [Validators.required]],
      //   docByteStream: [''],
      //   docUUID: ['']
      // }),

      // professionalDetails: ['', [Validators.required]],
      // validToMonth: ['', [Validators.required,]],
      // validToYear: ['', [Validators.required,]],
      // councilOfArchitectCertificate: this.fb.array([this.fileTypeForm()], [Validators.required]),


    }));
  }
  buildPasswordDetailsForm() {
    this.passwordDetailsForm = this.fb.group({
      securityQuestion: ['', [Validators.required]],
      securityAnswer: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(25)]],
      // choosePassword: ['', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{9,25}$/)]],
      choosePassword: ['', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\S\s])[A-Za-z\d\S\s]{9,25}$/)]],
      confirmPassword: ['', [Validators.required, this.matchPasswords.bind(this)]],
      // captchaText: ['', Validators.required],
      captchaText: ['', [Validators.required, this.matchCaptcha.bind(this)]],
    });
  }

  buildRenewalDocumentsForm() {
    this.renewalDocumentsForm = this.fb.group({
      renewalEUndertaking : this.documentForm(),
      indenminityBond : this.documentForm(),
      annualStructuralStabilityCertificate : this.documentRenewalForm(),
      structuralStabilityCertificateDetails : this.documentRenewalForm()
    })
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


  fileTypeForm() {
    return this.fb.group({
      docContentType: ['', Validators.required],
      docFileName: ['', Validators.required],
      type: ['', Validators.required],
      docName: ['', Validators.required],
      docByteStream: ['']
    });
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


  checkRegistered(event: any) {
    if (event.value == 'yes') {
      if (this.registrationType == "Engineer" || this.registrationType == "Supervisor" || this.registrationType == "Architect") {
        this.professionalDetailsForm.addControl('registeredWithMcdCertificate', this.documentForm());
        this.mcdRegistered = true;
      } else {
        this.professionalDetailsForm.addControl('registrationCertificate', this.documentForm());
        this.mcdRegistered = true;
      }
    }
    else {
      if (this.registrationType == "Engineer" || this.registrationType == "Supervisor" || this.registrationType == "Architect") {
        this.professionalDetailsForm.removeControl('registeredWithMcdCertificate');
        this.mcdRegistered = false;
      } else {
        this.professionalDetailsForm.removeControl('registrationCertificate');
        this.mcdRegistered = false;
      }
    }
  }

  checkDebarStatus(event: any) {
    if (event.value == 'yes') {
      this.professionalDetailsForm.addControl('debarLetter', this.documentForm());
      this.isDebar = true;
    }
    else {
      this.professionalDetailsForm.removeControl('debarLetter');
      this.isDebar = false;
    }
  }

  personalDetailsSubmit() {
    console.log("personalDetailsForm", this.personalDetailsForm);
    this.personalDetailsForm.value.dateOfBirth = this.datepipe.transform(this.personalDetailsForm.get(['dateOfBirth'])?.value, 'dd-MM-yyyy')
    if (this.personalDetailsForm.invalid) {
      console.log("invalid", this.personalDetailsForm.value);
      this.fileNotFound = true;
      return
    } else {
      this.allData.personalDetails = this.personalDetailsForm.value
      console.log("allData.personalDetails", this.allData);
      this.fileNotFound = false;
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
  professionalDetailsFormSubmit() {
  //   console.log("ProfessionalDetailsForm", this.professionalDetailsForm);
  //   if(this.professionalDetailsForm.get('debarredOrgnisation')?.value != 'yes' || this.professionalDetailsForm.get('debarredOrgnisation')?.value != 'no'){
  //     alert('Please select "Yes" or "No" to indicate if you have ever been debarred from any organization')
  //     return
  // }
     if (this.professionalDetailsForm.invalid) {
      this.fileNotFound = true;
      return
    }
     else {
      this.allData.professionalDetails = this.professionalDetailsForm.value
      console.log("allData.professionalDetails", this.allData)
      this.fileNotFound = false;
      this.nextStep()
    }
  }
  isAgree: boolean = false
  isAgreeOrNot(data: any) {
    console.log("this.passwordDetailsForm.value;", this.passwordDetailsForm.value)
    console.log(data.target.value);
    if (data.target.value === 'yes') {
      this.isAgree = true
    }
    else {
      this.isAgree = false;
      data.checked;
    }
  }

  isSuccess: boolean = false;
  renewalDocumentsFormSubmit() {
    // console.log("this.passwordDetailsForm.value;", this.passwordDetailsForm.value)

    if (this.renewalDocumentsForm.invalid) {
      this.fileNotFound = true;
      return
    } else {
      console.log("test renewal ==== "+(this.service.getRenewal()=='R'))
      this.fileNotFound = false;
      this.allData.registrationtype = ((this.registrationType=="SE")?"Structural Engineer renewal":(this.registrationType=="Engineer")?'Engineer':(this.registrationType=="Supervisor")?"Supervisor":(this.registrationType=="Architect")?"Architect":"");
      this.allData.loginId = ((this.registrationType=="SE")?this.allStoredData?.seDeatils?.loginId:this.allStoredData?.['AES Deatils ']?.loginId);
      // this.allData.registrationtype = ((this.registrationType == "Engineer") ? 'Engineer' : (this.registrationType == "Supervisor") ? "Supervisor" : (this.registrationType == "Architect") ? "Architect" : "Structural Engineer");
      // Below professionalDetails is hardcode only for SE, In other(AES) it will a Input field
      this.allData.professionalDetails['professionalDetails'] = ((this.registrationType == "Engineer") ? 'E' : (this.registrationType == "Supervisor") ? 'S' : (this.registrationType == "Architect") ? 'A' : 'SE');
      this.allData.renewalDetails = this.renewalDocumentsForm.value
      console.log("allData.professionalDetails", this.allData)
      this.submitRegistrationForm(this.allData);
    }

  }



  submitRegistrationForm(finalData: any) {
    console.log("finalData", finalData);
    this.spinerLoader = true;
    let APIPath = ((this.registrationType == 'SE') ? this.apiConstant.Registration.submitRenewalSEForm : ((this.registrationType == "Engineer") ? this.apiConstant.Registration.submitRenewalEngineerForm : ((this.registrationType == "Supervisor") ? this.apiConstant.Registration.submitRenewalSuperVisiorForm : ((this.registrationType == "Architect") ? this.apiConstant.Registration.submitRenewalArchitectForm : ""))));
    this.service.postService(APIPath, finalData)
      .subscribe(
        (res: any) => {
          console.log('successfull--res', res);
          this.response = (this.registrationType == "SE") ? res.data.SE_registration : res.data["Detail save for Login Purpose in mcdApplicationUser Table : "];
          this.userDetails = res.data;
          // console.log("this.response=====", this.response);
          this.spinerLoader = false;
          if (this.response) {
            this.isSuccess = true;
          }



        },
        (error) => {
          this.spinerLoader = true;
        }
      );
  }

  openRequest(loginId: any) {
    // loginId=(this.registrationType=="SE")?loginId:this.userDetails.GenID;
    const base_url = window.location.href.replace(/\/login$/, '/');
    console.log("base_url", base_url);
    const URL = `${base_url}/view?user=${loginId}`;
    console.log("URL=====", URL);
    // let URL = `/user-registration/SE/view?user=${loginId}`;
    window.open(URL, '_blank');
  }

  getYearFunction() {
    let year = 1950;
    for (let i = year; i <= 2050; i++) {
      // this.yearArr=i
      this.yearArr.push(i)
      // console.log(this.yearArr)
    }
  }
//   docByteStream
// : 
// ""
// docContentType
// : 
// "pdf"
// docFileName
// : 
// null
// docName
// : 
// "HighSchoolDegree"
// docUUID
// : 
//null
documentRenewalForm() {
  return (this.registrationType == "Engineer" || this.registrationType == "Supervisor" || this.registrationType == "Architect") ? (this.fb.group({
    docName: [''],
    docContentType: [''],
    docFileName: [''],
    docByteStream: [''],
    docUUID: [''],
    doctype: ['']
  }))
    : (this.fb.group({
      docName: [''],
      docContentType: [''],
      docFileName: [''],
      docByteStream: [''],
      docUUID: ['']
    }))
}
  documentForm() {
    return (this.registrationType == "Engineer" || this.registrationType == "Supervisor" || this.registrationType == "Architect") ? (this.fb.group({
      docName: [''],
      docContentType: [''],
      docFileName: [''],
      docByteStream: [''],
      docUUID: [''],
      doctype: ['']
    }))
      : (this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: ['']
      }))
  }
  compressedFile: any
  async uploadFile(event: any, formNames: any, formControlNames: any, fileName: any) {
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
    let extensions = ['pdf', 'gif', 'jpg', 'jpeg', 'png'];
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
    if((formControlNames=="undertaking")||(formControlNames=="indenminityBond")){
      if (fileData.size > 5242880) {
        fileData = await this.compressPdf(fileData);
      }
    }
    else{
      if (fileData.size > 5242880) {
        event.target.value = '';
        formNames.get([formControlNames]).reset();
        // this.fileTypeValidate = false;
        this.fileSizeValidate = true;
        console.log('File Size is more than 5 MB');
        return;
      }
    }



    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = ""
    reader.onload = (event: any) => {
      let jsonData =
        (this.registrationType == "Engineer" || this.registrationType == "Supervisor" || this.registrationType == "Architect") ? ({
          docFileName: fileData.name.split('.')[0],
          docContentType: fileData.name.split(".")[1],
          docByteStream: event.target.result.split(',')[1],
          docName: fileName,
          doctype: fileName
        }) : ({
          docFileName: fileData.name.split('.')[0],
          docContentType: fileData.name.split(".")[1],
          docByteStream: event.target.result.split(',')[1],
          docName: fileName
        })

      //console.log("jsonData", jsonData);
      let apiUrl = (this.registrationType == "Engineer" || this.registrationType == "Supervisor" || this.registrationType == "Architect") ? this.apiConstant.Registration.converToUuidReg : this.apiConstant.Plinth.byteStreamToUuid;
      this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
        // console.log("responseData======", res);
        setTimeout(() => {
          (this.registrationType == "Engineer" || this.registrationType == "Supervisor" || this.registrationType == "Architect") ? (formNames.get([formControlNames]).patchValue({
            docFileName: res.docFileName,
            docContentType: res.docContentType,
            docUUID: res.docUUID,
            docName: res.docName,
            doctype: res.docName
          })) : (formNames.get([formControlNames]).patchValue({
            docFileName: res.docFileName,
            docContentType: res.docContentType,
            docUUID: res.docUUID,
            docName: res.docName
          }))
        }, 500);

      });



      // (formNames.get([formControlNames]).patchValue({
      //   docFileName: fileData.name,
      //   docContentType: fileData.name.split('.')[1],
      //   docByteStream: event.target.result.split(',')[1],
      //   docName: fileName,
      // }))

      //  console.log("Upload File Details", formNames.get([formControlNames]).value);
    };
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




  // CHECK MOBILE EXIST
  checkMobileVerified() {
    // http://111.93.47.75:9012/SE/registration/SEcheckMobileNo?mobileNo=9811038352
    const mobileNumber = ""+this.personalDetailsForm.get('mobileNumber')?.value;
    if (mobileNumber.length === 10) {
      const linkref = "?mobileNo=";
      const apiUrl = `${API_PATH.Registration.verifyMobile}${linkref}`;
      this.service.getDataService(apiUrl, mobileNumber).subscribe((res: any) => {
        // console.log("responseData======", res);
        if (res.message.includes("TRUE")) {
          this.personalDetailsForm.get('mobileNumber')?.setErrors({ 'mobileExists': true });
        } else {
          this.personalDetailsForm.get('mobileNumber')?.setErrors(null);
        }
      });
    }
  }
  // CHECK PAN-CARD EXIST
  checkpanExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckpanNumber?panNumber=BEIPK3418P 
    const panNumber = this.personalDetailsForm.get('pancard')?.value;
    if (panNumber.length === 10) {
      const linkref = "?panNumber=";
      const apiUrl = `${API_PATH.Registration.verifyPanNumber}${linkref}`;
      this.service.getDataService(apiUrl, panNumber).subscribe((res: any) => {
        console.log("responseData======", res);
        if (res.message.includes("TRUE")) {
          this.personalDetailsForm.get('pancard')?.setErrors({ 'panExists': true });
        } else {
          this.personalDetailsForm.get('pancard')?.setErrors(null);
        }
      });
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


  redirect(page: string) {
    let route = '';
    let userType = ''
    console.log("this.router.url", this.router.url.endsWith((this.registrationType == "SE") ? "/SE" : (this.registrationType == "Engineer") ? "/Engineer" : (this.registrationType == "Supervisor") ? "/Supervisor" : (this.registrationType == "Architect") ? "/Architect" : ""));
    if ((this.registrationType == "SE") || (this.registrationType == "Engineer") || (this.registrationType == "Supervisor") || (this.registrationType == "Architect")) {
      userType = (this.registrationType == "SE") ? "SE" : (this.registrationType == "Engineer") ? "Engineer" : (this.registrationType == "Supervisor") ? "Supervisor" : (this.registrationType == "Architect") ? "Architect" : "";
      //route = 'main/dashboard/se-registration-dashboard/'+this.userType+'/renewal/' + page;
      route = 'user-registration/'+userType+'/' + page;
      this.registrationService.setPaymentStatus('111')
     // this.service.setRenewal()

    }
    console.log("ROUTE", route);
    this.router.navigate([route], {
      state: {
        loginId: this.response.loginId,
        userType: userType,
        requestId: (this.registrationType == "SE")?(this.response.structuralEngineerRegistrationGenId):(this.userDetails.GenID)
      }
    })

  }

  //API CALL TO SHOW THE Registered User Data
  viewRegisteredUser(loginId: any) {
    let url = this.registrationType=="SE"?"?loginId="+loginId:"?loginID=" + loginId;
    if (this.registrationType == "SE") {
      this.service.viewRegisterUserData(url)
        .subscribe(
          (res: any) => {
            console.log("viewRegisteredUser", res);
            setTimeout(() => {
              this.spinerLoader = false;
            }, 1000);
            this.allStoredData = res['data'];
            this.service.setRenewal(this.allStoredData['is_active']);
            this.setPersonalDetailsForm();
            // this.deptActivityButton();
            // this.buildSEDocumentForm();
             //this.isCheckDebarLetter(this.allStoredData['seDeatils']['dedebarredOrgnisation']);
            // this.isCheckRegistrationCertificate(this.allStoredData['seDeatils']['earlierRegister']);
            // this.getRegistrationStatus.emit(this.allStoredData.seDeatils.obpSeRegistrationStatusId);
            // this.workFlowHistorySE(this.allStoredData['seDeatils']['structuralEngineerRegistrationGenId']);
            // console.log("allStoredData", this.allStoredData);

          })
    }else{
      this.service.viewRegisterUserAesData(url)
      .subscribe(
        (res: any) => {
           console.log("viewRegisteredUser",res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          this.allStoredData = res['data'];
          this.validMonth=this.months[this.allStoredData?.['AES Deatils ']?.['validMonth']-1]
          this.service.setRenewal(this.allStoredData['is_active']);
          this.setPersonalDetailsForm();
        })
    }
  }
  downloadPdfFile(ev: any, name: string, uuid: string, contentType: string) {
    ev.preventDefault();
    const request = {
      "docContentType": contentType,
      "docName": "",
      "docByteStream": "",
      "docFileName": name,
      "docUUID": uuid,
      "docId": null

    }
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");
      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream
      a.download = `${name}.${contentType}`
      a.click();
    })
  }
  relationOf:any
  setPersonalDetailsForm() {

    //vishal start 

// Get the firstName (e.g., 'Mr. Ram')
const firstName = this.allStoredData?.['seDeatils']?.['firstName'] || this.allStoredData?.['AES Deatils ']['firstName'];

// Split firstName by the dot (.) and assign parts
const nameParts = firstName.split('.');

// Set the salutation (first part before the dot)
this.personalDetailsForm.controls['salutation'].setValue(nameParts[0]+'.' || '');

// Set the firstName (remaining part after the dot)
this.personalDetailsForm.controls['firstName'].setValue(nameParts.length > 1 ? nameParts.slice(1).join('.').trim() : '');



    this.personalDetailsForm.controls['salutation'].setValue(this.allStoredData?.['seDeatils']?.['salutation'] || this.allStoredData?.['AES Deatils ']['firstName']);
    this.personalDetailsForm.controls['firstName'].setValue(this.allStoredData?.['seDeatils']?.['firstName'] || this.allStoredData?.['AES Deatils ']['firstName']);
    //this.personalDetailsForm.controls['firstName'].setValue(this.allStoredData?.['seDeatils']?.['firstName'] || this.allStoredData?.['AES Deatils ']['firstName']);
    //vishal end 
    this.personalDetailsForm.controls['middleName'].setValue(this.allStoredData?.['seDeatils']?.['middleName'] || this.allStoredData?.['AES Deatils ']?.['middleName']);
    this.personalDetailsForm.controls['lastName'].setValue(this.allStoredData?.['seDeatils']?.['lastName'] || this.allStoredData?.['AES Deatils ']?.['lastName']);
   // this.fullName=((this.allStoredData?.['seDeatils']?.['firstName'] || this.allStoredData?.['AES Deatils ']['firstName'].substring(4))+" "+this.allStoredData?.['seDeatils']?.['middleName'] || this.allStoredData?.['AES Deatils ']?.['middleName'] || '')+" "+(this.allStoredData?.['seDeatils']?.['lastName'] || this.allStoredData?.['AES Deatils ']?.['lastName']);
    if(this.allStoredData?.['seDeatils']){
        this.fullName = this.allStoredData?.['seDeatils']?.['firstName'] + " " +this.allStoredData?.['seDeatils']?.['middleName'] + " "+ this.allStoredData?.['seDeatils']?.['lastName']
    }
    else{
     this.fullName = this.allStoredData?.['AES Deatils ']['firstName'] + " " + this.allStoredData?.['AES Deatils ']?.['middleName'] + " " + this.allStoredData?.['AES Deatils ']?.['lastName']
    }

    this.personalDetailsForm.controls['relationOf'].setValue(this.allStoredData?.['seDeatils']?.['relation'] || this.allStoredData?.['AES Deatils ']?.['relationOf']);
    this.relationOf=(this.allStoredData?.['seDeatils']?.['relation'] || this.allStoredData?.['AES Deatils ']?.['relationOf']);
    this.personalDetailsForm.controls['relationName'].setValue(this.allStoredData?.['seDeatils']?.['relationName'] || this.allStoredData?.['AES Deatils ']?.['relation']);
    this.soName=(this.allStoredData?.['seDeatils']?.['relationName'] || this.allStoredData?.['AES Deatils ']?.['relation']);
    this.personalDetailsForm.controls['dateOfBirth'].setValue(this.allStoredData?.['seDeatils']?.['birthDate'] || this.allStoredData?.['AES Deatils ']?.['birthDate']);
    this.personalDetailsForm.controls['landLineNumber'].setValue(this.allStoredData?.['seDeatils']?.['landlineNo'] || this.allStoredData?.['AES Deatils ']?.['landlineNo']);
    this.personalDetailsForm.controls['mobileNumber'].setValue(this.allStoredData?.['seDeatils']?.['mobileNo']||this.allStoredData?.['AES Deatils ']?.['mobileNo']);
    this.personalDetailsForm.controls['emailId'].setValue(this.allStoredData?.['seDeatils']?.['emailId'] || this.allStoredData?.['AES Deatils ']?.['emailId']);
    this.personalDetailsForm.controls['alternateEmailId'].setValue(this.allStoredData?.['seDeatils']?.['altEmailId'] || this.allStoredData?.['AES Deatils ']?.['altEmailId']);
    this.personalDetailsForm.controls['aadharNumber'].setValue(this.allStoredData?.['seDeatils']?.['aadharNumber'] || this.allStoredData?.['AES Deatils ']?.['aadharNumber']);
    this.personalDetailsForm.controls['pancard'].setValue(this.allStoredData?.['seDeatils']?.['panNumber'] || this.allStoredData?.['AES Deatils ']?.['panNumber']);
    // if (this.registrationType == "SE") {
    //   this.personalDetailsForm.get(['eadharCard'])?.setValue({
    //     docFileName: this.allStoredData?.Documents['Aadhar']['fileName'],
    //     docContentType: this.allStoredData?.Documents['Aadhar']['docType'],
    //     docUUID: this.allStoredData?.Documents['Aadhar']['docUuid'],
    //     docName: this.allStoredData?.Documents['Aadhar']['docName']
    //   })
    // } else {
    //   this.personalDetailsForm.get(['eadharCard'])?.setValue({
    //     docFileName: this.allStoredData?.Documents['eadhaar']['fileName'],
    //     docContentType: this.allStoredData?.Documents['eadhaar']['docType'],
    //     docUUID: this.allStoredData?.Documents['eadhaar']['docUuid'],
    //     docName: this.allStoredData?.Documents['eadhaar']['docName']
    //   })
    // }
    // this.personalDetailsForm.get(['panCardFile'])?.patchValue({
    //   docFileName: this.allStoredData?.Documents['PanCard']['fileName'],
    //   docContentType: this.allStoredData?.Documents['PanCard']['docType'],
    //   docUUID: this.allStoredData?.Documents['PanCard']['docUuid'],
    //   docName: this.allStoredData?.Documents['PanCard']['docName']
    // })
    this.addressDetailsForm.get(['residentialAddress', 'address1'])?.setValue(this.allStoredData?.['residentialAddress']['address1']);
    this.addressDetailsForm.get(['residentialAddress', 'address2'])?.setValue(this.allStoredData?.['residentialAddress']['address2']);
    this.addressDetailsForm.get(['residentialAddress', 'state'])?.setValue(this.allStoredData?.['residentialAddress']['state']);
    this.addressDetailsForm.get(['residentialAddress', 'city'])?.setValue(this.allStoredData?.['residentialAddress']['city']);
    this.addressDetailsForm.get(['residentialAddress', 'pinCode'])?.setValue(this.allStoredData?.['residentialAddress']['pin']);
    this.address=(this.allStoredData?.['residentialAddress']['address1']+", "+this.allStoredData?.['residentialAddress']['address2']+", "+this.allStoredData?.['residentialAddress']['city']+", "+this.allStoredData?.['residentialAddress']['state']+", ("+this.allStoredData?.['residentialAddress']['pin']+")");

    this.addressDetailsForm.get(['officialAddress', 'address1'])?.setValue(this.allStoredData?.['officialAddress']['address1']);
    this.addressDetailsForm.get(['officialAddress', 'address2'])?.setValue(this.allStoredData?.['officialAddress']['address2']);
    this.addressDetailsForm.get(['officialAddress', 'state'])?.setValue(this.allStoredData?.['officialAddress']['state']);
    this.addressDetailsForm.get(['officialAddress', 'city'])?.setValue(this.allStoredData?.['officialAddress']['city']);
    this.addressDetailsForm.get(['officialAddress', 'pinCode'])?.setValue(this.allStoredData?.['officialAddress']['pin']);
    if (this.allStoredData?.['residentialAddress']['address1'] == this.allStoredData?.['officialAddress']['address1'] && this.allStoredData?.['residentialAddress']['address2'] == this.allStoredData?.['officialAddress']['address2'] &&
      this.allStoredData?.['residentialAddress']['state'] == this.allStoredData?.['officialAddress']['state'] && this.allStoredData?.['residentialAddress']['city'] == this.allStoredData?.['officialAddress']['city'] && this.allStoredData?.['residentialAddress']['pin'] == this.allStoredData?.['officialAddress']['pin']) {
      this.addressDetailsForm.get(['isSameAddress'])?.setValue(true);
      this.addressDetailsForm.get('officialAddress')?.disable();
    } else {
      this.addressDetailsForm.get(['isSameAddress'])?.setValue(false);
      this.addressDetailsForm.get('officialAddress')?.enable();
    }
    // this.professionalDetailsForm.controls['earlierRegister'].setValue(this.allStoredData?.['seDeatils']?.['earlierRegister'] || this.allStoredData?.['AES Deatils ']?.['isRegisteredWithMcd']);
    if(this.registrationType=="SE"){
      this.professionalDetailsForm.controls['debarredOrgnisation'].setValue(this.allStoredData?.['seDeatils']?.['dedebarredOrgnisation']);
    }else{
       this.professionalDetailsForm.controls['debarredOrgnisation'].setValue(this.allStoredData?.['AES Deatils ']?.['debarredOrganisation']);
    }
   this.professionalDetailsForm.controls['shortProfileRemarks'].setValue(this.allStoredData?.['seDeatils']?.['shortProfileRemark'] || this.allStoredData?.['AES Deatils ']?.['shortProfileRemark']);
     this.professionalDetailsForm.controls['debarredOrgnisation'].setValue((this.allStoredData?.['seDeatils']?.['dedebarredOrgnisation']) || (this.allStoredData?.['AES Deatils ']?.['debarredOrganisation']));
    if ((this.allStoredData?.['seDeatils']?.['dedebarredOrgnisation'] == "yes") || this.allStoredData?.['AES Deatils ']?.['debarredOrganisation']=="yes") {
     // this.isDebar=true;
      this.professionalDetailsForm.get(['debarLetter'])?.patchValue({
        docFileName: this.allStoredData?.Documents['DebarLetter']['fileName'],
        docContentType: this.allStoredData?.Documents['DebarLetter']['docType'],
        docUUID: this.allStoredData?.Documents['DebarLetter']['docUuid'],
        docName: this.allStoredData?.Documents['DebarLetter']['docName'],
      })
    }
    if ((this.allStoredData?.['seDeatils']?.['earlierRegister'] == "yes") || this.allStoredData?.['AES Deatils ']?.['isRegisteredWithMcd']=='yes') {
      this.mcdRegistered=true;
      this.professionalDetailsForm.get(['registrationCertificate'])?.patchValue({
        docFileName: this.allStoredData?.Documents['RegistrationCertificate']['fileName'],
        docContentType: this.allStoredData?.Documents['RegistrationCertificate']['docType'],
        docUUID: this.allStoredData?.Documents['RegistrationCertificate']['docUuid'],
        docName: this.allStoredData?.Documents['RegistrationCertificate']['docName'],
      })
    }
    // if (this.allStoredData?.Documents['MTech']) {
    //   this.professionalDetailsForm.get(['masterDegree'])?.patchValue({
    //     docFileName: this.allStoredData?.Documents['MTech']['fileName'],
    //     docContentType: this.allStoredData?.Documents['MTech']['docType'],
    //     docUUID: this.allStoredData?.Documents['MTech']['docUuid'],
    //     docName: this.allStoredData?.Documents['MTech']['docName'],
    //   })
    // }
    // if (this.allStoredData?.Documents['PhdDegree']) {
    //   this.professionalDetailsForm.get(['phd'])?.patchValue({
    //     docFileName: this.allStoredData?.Documents['PhdDegree']['fileName'],
    //     docContentType: this.allStoredData?.Documents['PhdDegree']['docType'],
    //     docUUID: this.allStoredData?.Documents['PhdDegree']['docUuid'],
    //     docName: this.allStoredData?.Documents['PhdDegree']['docName'],
    //   })
    // }
    // this.professionalDetailsForm.get(['highSchoolCertificate'])?.patchValue({
    //   docFileName: this.allStoredData?.Documents['HighSchoolDegree']['fileName'],
    //   docContentType: this.allStoredData?.Documents['HighSchoolDegree']['docType'],
    //   docUUID: this.allStoredData?.Documents['HighSchoolDegree']['docUuid'],
    //   docName: this.allStoredData?.Documents['HighSchoolDegree']['docName'],
    // })
    // this.professionalDetailsForm.get(['photograph'])?.patchValue({
    //   docFileName: this.allStoredData?.Documents['Photograph']['fileName'],
    //   docContentType: this.allStoredData?.Documents['Photograph']['docType'],
    //   docUUID: this.allStoredData?.Documents['Photograph']['docUuid'],
    //   docName: this.allStoredData?.Documents['Photograph']['docName'],
    // })
    // this.professionalDetailsForm.get(['experienceCertificate'])?.patchValue({
    //   docFileName: this.allStoredData?.Documents['Experience']['fileName'],
    //   docContentType: this.allStoredData?.Documents['Experience']['docType'],
    //   docUUID: this.allStoredData?.Documents['Experience']['docUuid'],
    //   docName: this.allStoredData?.Documents['Experience']['docName'],
    // })
    // this.professionalDetailsForm.get(['diplomaCertificate'])?.patchValue({
    //   docFileName: this.allStoredData?.Documents['diploma']['fileName'],
    //   docContentType: this.allStoredData?.Documents['diploma']['docType'],
    //   docUUID: this.allStoredData?.Documents['diploma']['docUuid'],
    //   docName: this.allStoredData?.Documents['diploma']['docName'],
    // })
  
    // this.professionalDetailsForm.get(['idProof'])?.patchValue({
    //   docFileName: this.allStoredData?.Documents['photoIdProof']['fileName'],
    //   docContentType: this.allStoredData?.Documents['photoIdProof']['docType'],
    //   docUUID: this.allStoredData?.Documents['photoIdProof']['docUuid'],
    //   docName: this.allStoredData?.Documents['photoIdProof']['docName'],
    // })
    // this.professionalDetailsForm.get(['undertaking'])?.patchValue({
    //   docFileName: this.allStoredData?.Documents['Undertaking']['fileName'],
    //   docContentType: this.allStoredData?.Documents['Undertaking']['docType'],
    //   docUUID: this.allStoredData?.Documents['Undertaking']['docUuid'],
    //   docName: this.allStoredData?.Documents['Undertaking']['docName'],
    // })
    // this.professionalDetailsForm.get(['degreeCertificate'])?.patchValue({
    //   docFileName: this.allStoredData?.Documents['BTech']['fileName'],
    //   docContentType: this.allStoredData?.Documents['BTech']['docType'],
    //   docUUID: this.allStoredData?.Documents['BTech']['docUuid'],
    //   docName: this.allStoredData?.Documents['BTech']['docName'],
    // })
    // if(this.allStoredData?.['Documents']?.['councilOfArchitectCertificate']){
    //   this.professionalDetailsForm.get(['councilOfArchitectCertificate'])?.patchValue({
    //     docFileName: this.allStoredData?.Documents['councilOfArchitectCertificate']['fileName'],
    //     docContentType: this.allStoredData?.Documents['councilOfArchitectCertificate']['docType'],
    //     docUUID: this.allStoredData?.Documents['councilOfArchitectCertificate']['docUuid'],
    //     docName: this.allStoredData?.Documents['councilOfArchitectCertificate']['docName'],
    //   })
    if(this.registrationType !="SE"){
       this.professionalDetailsForm.controls['councilArchitectRegistration'].setValue(this.allStoredData?.['AES Deatils ']?.['councilArchRegNo']);
      this.professionalDetailsForm.controls['validToMonth'].setValue(this.allStoredData?.['AES Deatils ']?.['validMonth']);
      this.professionalDetailsForm.controls['validToYear'].setValue((this.allStoredData?.['AES Deatils ']['validYear']));
    }

    // }
    this.passwordDetailsForm.controls['securityQuestion'].setValue(this.allStoredData?.['securityQuestion']?.['securityQuestion']);
    this.passwordDetailsForm.controls['securityAnswer'].setValue(this.allStoredData?.['seDeatils']?.['securityAnswers']);
    this.passwordDetailsForm.get('securityAnswer')?.enable();
     //this.passwordDetailsForm.controls['choosePassword'].setValue(this.allStoredData?.['seDeatils']?.['password']);
    // this.passwordDetailsForm.controls['confirmPassword'].setValue(this.allStoredData?.['seDeatils']?.['password']);
  }
  isDebarCertificate : boolean=false
  editDebar(){
     this.isDebarCertificate = true;
  }
  isRegistration: boolean = false;
  editRegistrationCertificate(){
    this.isRegistration = true;
  }
  isExperience : boolean = false;
  editExperience(){
    this.isExperience = true;
  }
  isDiploma : boolean = false;
  editDiploma(){
    this.isDiploma = true;
  }
  @ViewChild(EUndertakingRenewalComponent) pdfRenewalContentComponent!: EUndertakingRenewalComponent;
  showPdfContent = false;
  downloadEUdertaking() {
    this.showPdfContent = true; // Show the component
    setTimeout(() => {
      this.pdfRenewalContentComponent.convetToPDF();
      this.showPdfContent = false;
    }, 100);
  }
  async compressPdf(file: File): Promise<File> {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);

    // Perform basic optimizations
    pdfDoc.setTitle('Compressed PDF');

    const pdfBytes = await pdfDoc.save({ useObjectStreams: false });
    return new File([pdfBytes], file.name, { type: 'application/pdf' });
  }
  @ViewChild(IndemnityBondComponent) pdfContentComponent!: IndemnityBondComponent;
  showBondPdfContent = false;
  downloadINDEMNITYBOND(){
    this.showBondPdfContent = true; // Show the component
    setTimeout(() => {
      this.pdfContentComponent.convertToPDF();
      this.showBondPdfContent = false;
    }, 100);
  }

  onInputChangeCA(event: any): void {
    const inputValue = event.target.value.toUpperCase();
    const value = event.data.toUpperCase();
    this.professionalDetailsForm.get('councilArchitectRegistration')?.setValue(inputValue);
    const councilArchitect = this.professionalDetailsForm.get('councilArchitectRegistration')?.value;
    if((councilArchitect.length==1) && (value!="C")){
      this.professionalDetailsForm.controls.councilArchitectRegistration.markAsTouched();
    }else if((councilArchitect.length==2) && (value!="A")){
      this.professionalDetailsForm.controls.councilArchitectRegistration.markAsTouched();
    }else if((councilArchitect.length==3 || councilArchitect.length == 8) && (value!="/")){
      this.professionalDetailsForm.controls.councilArchitectRegistration.markAsTouched();
    }else if((councilArchitect.length>3)&&(councilArchitect.length!=8)){
      const regex = "[0-9]";
      var result=value.match(regex);
      if ((result == null)) {
        this.professionalDetailsForm.controls.councilArchitectRegistration.markAsTouched();
      }
    }
    // const regex = "[0-9]";
    // var result=councilArchitect.match(regex);
    // if ((result == null) && (councilArchitect.length==13)) {
    //   this.professionalDetailsForm.controls.councilArchitectRegistration.markAsTouched();
    // }
  }

 // vishal start
  viewDocument(ev: any, name: string, uuid: string): void {
    debugger;
    // Prevent the default action
    ev.preventDefault();
  
    let contentType:string='';
    
    const extension = name;
    // const extension = name.split('.').pop()?.toLowerCase();

    switch (extension) {
        case 'pdf':
            contentType = 'application/pdf';
            break;
        case 'jpeg':
        case 'jpg':
            contentType = 'image/jpeg';
            break;
        default:
            contentType = 'application/octet-stream'; // Default fallback type if unknown
            break;
    }

    // Request object to fetch the file details
    const request = {
        "docContentType": contentType,
        "docName": name,
        "docByteStream": "",
        "docFileName": name,
        "docUUID": uuid,
        "docId": null
    };
 
    // Call the service to get the file data using UUID
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API response: ", res);
  
      // Extract the base64 byte stream from the response
      const byteStream = res?.data?.docByteStream;
  
      if (byteStream) {
        // Convert the base64 byte stream into a Blob object
        debugger;
        let fileBlob = new Blob;
        if(contentType === "application/pdf"){
          
          fileBlob = new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'application/pdf' });
        }
        else if(contentType === "image/jpeg" ){
          fileBlob =new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'image/jpeg' });
        } else if(contentType === "image/jpg" ){
          fileBlob =new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'image/jpg' });
        }

  
        // Create a URL for the Blob
        const fileUrl = URL.createObjectURL(fileBlob);
  
        // Open the PDF in a new tab
        window.open(fileUrl, '_blank');
      } else {
        // Handle the case where no data was received
        console.error("No file data received or the file could not be found.");
      }
    }, (err) => {
      // Handle any errors that may occur during the API request
      console.error("Error fetching the PanCard document: ", err);
    });
  }
  // vishal end
  


}

