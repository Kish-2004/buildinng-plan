import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/auth.service';
import { CustomValidator } from 'src/app/form/formValidators';
import { DatePipe } from '@angular/common'
import { Observable } from 'rxjs/internal/Observable';
import { debounceTime, distinctUntilChanged, endWith, map, startWith } from 'rxjs';
import { RegistrationJSON } from 'src/app/CONSTANTS/registrationForm-JSON';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { McdService } from 'src/app/services/mcd.service';
import { MatSelectChange } from '@angular/material/select';
import { EUndertakingComponent } from './e-undertaking/e-undertaking.component';
import { PDFDocument } from 'pdf-lib';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss', '../../shared-styles/saral-form-one.scss']
})
export class RegistrationComponent {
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
  years : any = [];
  maxDob: Date;
  minDob: Date;
  aadharFileNotFound: boolean = false
  panCardFileNotFound: boolean = false
  graduationFileNotFound: boolean = false
  highschoolFileNotFound: boolean = false
  photographFileNotFound: boolean = false
  experienceFileNotFound: boolean = false
  photoFileNotFound: boolean = false
  undertakingFileNotFound: boolean = false
  diplomaFileNotFound: boolean = false
  councilOfArchitectFileNotFound: boolean =false

  salutation: any = ['Mr.', 'Ms.', 'Miss.', 'M/S.', 'Mrs.','Dr.'];
  fullName:any="";
  age:any;
  soName:any;
  address:any;
  relationOf:any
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
  relationList: any = [
    { id: 1, value: 'Son Of' },
    { id: 2, value: 'Wife' },
    { id: 3, value: 'Daughter Of' },
  ];

  response: any

  filteredOptions!: string[];
  spinerLoader: boolean = false;
  apiConstant = API_PATH;
  userType: string = ''
  mcdRegistered!: boolean;
  isDebar!: boolean;
  registrationType:any;
  userDetails:any;
  masterDegreeFileNotFound: boolean = false;
  constructor(private router: Router,
    private authService: AuthService,
    public datepipe: DatePipe,
    private service: McdService,
    private fb: FormBuilder,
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
        this.registrationType=params['userType'];
      });
      console.log("type ===="+this.registrationType)
      let currentYear=new Date().getFullYear();
      for (let i = currentYear; i <= (currentYear+19); i++) {
        this.years.push(i);
      }
      const today = new Date();
      this.maxDob = new Date(
        today.getFullYear() - 20,
        today.getMonth(),
        today.getDate()
      );
      this.minDob = new Date(
        today.getFullYear() - 70,
        today.getMonth(),
        today.getDate()
      );

  }


  filterOptions(value: string): void {
    this.filteredOptions = this.statesList.filter(option =>
      option.toLowerCase().includes(value.toLowerCase())
    );
  }


  ngOnInit() {
    this.buildPersonalDetailsForm()
    this.buildAddressDetailsForm()
    this.buildProfessionalDetailsForm();
    this.buildPasswordDetailsForm()

    this.getYearFunction();
    // console.log(this.yearArr)
    this.personalDetails = false;
    this.addressDetails = false;
    this.professionalDetailsss = false;
    this.passwordDetails = false;
    this.userType = "SE"
    this.passwordDetailsForm.get(['securityAnswer'])?.disable();
    document.body.addEventListener('click', (event) => {

    });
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
      salutation: ['', [Validators.required]],
      firstName: this.fb.control("", this.valiReq()),
      middleName: ['', [Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]],
      lastName: this.fb.control("", this.valiReq()),
      relationOf: ['', [Validators.required]],
      relationName: this.fb.control("", this.valiReq()),
      nationality: ['Indian', [Validators.required]],
      //nationality: [{ value: 'Indian', disabled: true }, [Validators.required]],
      dateOfBirth: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      // landlineNumber: ['', [Validators.pattern("^(1\s|1|)?((\(\d{3}\))|\d{3})(\-|\s)?(\d{3})(\-|\s)?(\d{4})$")]],
      landLineNumber: ['', Validators.pattern("^((\\+91-?)|0)?[0-9]{15}$")],
      mobileNumber: ['', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      emailId: ['', [Validators.required, Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email,Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      aadharNumber: ['', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^[0-9]+$/)]],
      eadharCard: this.documentForm(),
      pancard: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10),Validators.pattern("[A-Z]{5}[0-9]{4}[A-Z]{1}")]],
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

  buildProfessionalDetailsForm() {
    console.log("this.registrationType--------------------------->",this.registrationType)
    this.professionalDetailsForm = (this.registrationType=="Supervisor")?(this.fb.group({
      degreeCertificate:this.fb.group({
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
      diplomaCertificate: this.documentFormDiploma(),
      // seniorSecondarySchoolCertificate: this.documentForm(),
      photograph: this.documentForm(),
      experienceCertificate: this.documentForm(),
      // idProof: this.documentForm(),
      undertaking: this.documentForm(),
      isRegisteredWithMcd: new FormControl('no', [Validators.required,]),
      // registeredWithMcdCertificate: this.documentForm(),
      shortProfileRemarks: new FormControl('', [Validators.required, Validators.maxLength(5000),]),
      isDebarred: ['no', [Validators.required]],

    })):(this.registrationType=="Engineer")? (this.fb.group({
      degreeCertificate:this.documentFormDegree(),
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
      experienceCertificate: this.documentForm(),
      // idProof: this.documentForm(),
      undertaking: this.documentForm(),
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
      // idProof: this.documentForm(),
      undertaking: this.documentForm(),
     // shortProfileRemarks:[''],
     shortProfileAbout:[''],
      isRegisteredWithMcd: new FormControl('no', [Validators.required]),
      // registeredWithMcdCertificate: this.documentForm(),
     // shortProfileRemarks: new FormControl(''),
     //shortProfileRemarks:[''],
      isDebarred: ['no', [Validators.required]],
      councilArchitectRegistration: ['',[Validators.required,Validators.minLength(11), Validators.maxLength(30)]],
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
      // idProof: this.documentForm(),
      undertaking: this.documentForm(),
      earlierRegister: new FormControl('no', [Validators.required,]),
     // registrationCertificate: this.documentForm(),
      shortProfileRemarks: new FormControl('', [Validators.required, Validators.maxLength(5000),]),
      debarredOrgnisation: ['no', [Validators.required]]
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
      if(this.registrationType=="Engineer" || this.registrationType=="Supervisor" || this.registrationType=="Architect"){
        this.professionalDetailsForm.addControl('registeredWithMcdCertificate', this.documentForm());
        this.mcdRegistered = true;
      }else{
        this.professionalDetailsForm.addControl('registrationCertificate', this.documentForm());
        this.mcdRegistered = true;
      }
    }
    else {
      if(this.registrationType=="Engineer" || this.registrationType=="Supervisor" || this.registrationType=="Architect"){
        this.professionalDetailsForm.removeControl('registeredWithMcdCertificate');
        this.mcdRegistered = false;
      }else{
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
    // console.log("personalDetailsForm", this.personalDetailsForm);
    this.personalDetailsForm.value.dateOfBirth = this.datepipe.transform(this.personalDetailsForm.get(['dateOfBirth'])?.value, 'dd-MM-yyyy')
    if (this.personalDetailsForm.invalid || (this.personalDetailsForm.controls['aadharNumber'].value.toString().length!=12)) {
      if (this.personalDetailsForm.controls['aadharNumber'].value.toString().length != 12) {
        this.personalDetailsForm?.controls?.aadharNumber?.setErrors({'incorrect': true});
      } 
      this.aadharFileNotFound = true;
      this.panCardFileNotFound = true;
      return
    } else {
      this.aadharFileNotFound = false;
      this.panCardFileNotFound = false;
      this.fullName=(this.personalDetailsForm.controls.firstName?.value+((this.personalDetailsForm.controls.middleName?.value)?(" "+this.personalDetailsForm.controls.middleName?.value):" ")+this.personalDetailsForm.controls.lastName?.value);
      this.relationOf=(this.personalDetailsForm.controls.relationOf?.value)
      let timeDiff = Math.abs(Date.now() - this.personalDetailsForm.controls.dateOfBirth.value);
      let age = Math.floor((timeDiff / (1000 * 3600 * 24))/365.25);
      this.age=age;
      this.soName=this.personalDetailsForm.controls.relationName.value;
      this.allData.personalDetails = this.personalDetailsForm.value
      console.log("allData.personalDetails", this.allData);
      this.nextStep()
    }
  }
  addressDetailsSubmit() {
    if (this.addressDetailsForm.invalid || (this.addressDetailsForm.get(['residentialAddress','pinCode'])?.value.toString().length!=6) || (this.addressDetailsForm.get(['officialAddress','pinCode'])?.value.toString().length!=6)) {
      if(this.addressDetailsForm.get(['residentialAddress','pinCode'])?.value.toString().length!=6){
        this.addressDetailsForm.get(['residentialAddress','pinCode'])?.setErrors({'incorrect': true});
      }
      if(this.addressDetailsForm.get(['officialAddress','pinCode'])?.value.toString().length!=6){
        this.addressDetailsForm.get(['officialAddress','pinCode'])?.setErrors({'incorrect': true});
      }
      return
    } else {
      this.address=this.addressDetailsForm.get(['residentialAddress', 'address1'])?.value+" , "+this.addressDetailsForm.get(['residentialAddress', 'address2'])?.value+" , "+
      this.addressDetailsForm.get(['residentialAddress', 'city'])?.value+" , "+this.addressDetailsForm.get(['residentialAddress', 'state'])?.value+" ("+this.addressDetailsForm.get(['residentialAddress', 'pinCode'])?.value+")";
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
    console.log("ProfessionalDetailsForm", this.professionalDetailsForm);  
    if (this.professionalDetailsForm.invalid) {
      this.graduationFileNotFound = true;
      this.highschoolFileNotFound = true;
      this.photographFileNotFound = true;
      this.experienceFileNotFound = true;
      this.masterDegreeFileNotFound = true;
      this.photoFileNotFound = true;
      this.undertakingFileNotFound = true;
      this.diplomaFileNotFound=true;
      this.councilOfArchitectFileNotFound=true;
      return
    } else {
      this.graduationFileNotFound = false;
      this.highschoolFileNotFound = false;
      this.photographFileNotFound = false;
      this.experienceFileNotFound = false;
      this.photoFileNotFound = false;
      this.undertakingFileNotFound = false;
      this.diplomaFileNotFound=false;
      this.masterDegreeFileNotFound = false;
      this.councilOfArchitectFileNotFound=false;
        this.allData.professionalDetails = this.professionalDetailsForm.value
        console.log("allData.professionalDetails", this.allData)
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
  passwordDetailsFormSubmit() {
    // console.log("this.passwordDetailsForm.value;", this.passwordDetailsForm.value)

    if (this.passwordDetailsForm.invalid) {
      return
    } else {
      this.allData.registrationtype = ((this.registrationType=="Engineer")?'Engineer':(this.registrationType=="Supervisor")?"Supervisor":(this.registrationType=="Architect")?"Architect":"Structural Engineer");
      // Below professionalDetails is hardcode only for SE, In other(AES) it will a Input field
      this.allData.professionalDetails['professionalDetails'] = ((this.registrationType=="Engineer")?'E':(this.registrationType=="Supervisor")?'S':(this.registrationType=="Architect")?'A':'SE');
      this.allData.passwordDetails = this.passwordDetailsForm.value
      console.log("allData.professionalDetails", this.allData)
      this.submitRegistrationForm(this.allData);
    }

  }



  submitRegistrationForm(finalData: any) {
    console.log("finalData", finalData);
    this.spinerLoader = true;
    let APIPath =(this.registrationType=='SE'?this.apiConstant.Registration.submitRegisterForm:(this.registrationType=="Engineer")?this.apiConstant.Registration.submitEngineerRegisterForm:(this.registrationType=="Supervisor")?this.apiConstant.Registration.submitSupervisiorRegisterForm:(this.registrationType=="Architect")?this.apiConstant.Registration.submitArchitectRegisterForm:"");
    this.service.postService(APIPath, finalData)
      .subscribe(
        (res: any) => {
          console.log('successfull--res', res);
           this.response = (this.registrationType=="SE")?res.data.SE_registration:res.data["Detail save for Login Purpose in mcdApplicationUser Table : "];
           this.userDetails = res.data;
          // console.log("this.response=====", this.response);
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

  openRequest(loginId: any) {
    // loginId=(this.registrationType=="SE")?loginId:this.userDetails.GenID;
    const base_url = window.location.href.replace(/\/login$/, '/');
    console.log("base_url",base_url);
    const URL = `${base_url}/view?user=${loginId}`;  
    console.log("URL=====",URL);  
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
  documentFormDiploma() {
    return (this.registrationType=="Supervisor")?(this.fb.group({
     docName: ['', [Validators.required]],
     docContentType: ['', [Validators.required]],
     docFileName: ['', [Validators.required]],
     docByteStream: [''],
     docUUID: [''],
     doctype: ['']
   }))
   :(this.fb.group({
     docName: ['', [Validators.required]],
     docContentType: ['', [Validators.required]],
     docFileName: ['', [Validators.required]],
     docByteStream: [''],
     docUUID: ['']
   }))
 }
 documentFormDegree(){
  return (this.registrationType=="SE" || this.registrationType == 'Engineer')?(this.fb.group({
    docName: ['', [Validators.required]],
    docContentType: ['', [Validators.required]],
    docFileName: ['', [Validators.required]],
    docByteStream: [''],
    docUUID: [''],
    doctype: ['']
  }))
  :(this.fb.group({
    docName: ['', [Validators.required]],
    docContentType: ['', [Validators.required]],
    docFileName: ['', [Validators.required]],
    docByteStream: [''],
    docUUID: ['']
  }))
 }
  documentForm() {
     return (this.registrationType=="Engineer" || this.registrationType=="Supervisor" || this.registrationType=="Architect")?(this.fb.group({
      docName: ['', [Validators.required]],
      docContentType: ['', [Validators.required]],
      docFileName: ['', [Validators.required]],
      docByteStream: [''],
      docUUID: [''],
      doctype: ['']
    }))
    :(this.fb.group({
      docName: ['', [Validators.required]],
      docContentType: ['', [Validators.required]],
      docFileName: ['', [Validators.required]],
      docByteStream: [''],
      docUUID: ['']
    }))
  }
 
//<!-- Change -- Aman -- Start -->
viewDocument(ev: any, uuid: string , docContentType: string): void {
  debugger;
  // Prevent the default action
  ev.preventDefault();

  let contentType:string='';
  
  const extension = docContentType;
  // const extension = docFileName.split('.').pop()?.toLowerCase();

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
      else if(contentType === "image/jpeg"){
        fileBlob =new Blob([new Uint8Array(atob(byteStream).split("").map(c => c.charCodeAt(0)))], { type: 'image/jpeg' });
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

deleteDocument(formNames: any, formControlNames: string) {
  // Prepare the formValue object with default empty values
  const formValue: { [key: string]: string } = {
    docFileName: '',
    docContentType: '',
    docUUID: '',
    docName: ''
  };
  
  // Check if the registration type requires the 'doctype' field
  if (this.registrationType === "Engineer" || this.registrationType === "Supervisor" || this.registrationType === "Architect") {
    formValue['doctype'] = ''; // Add 'doctype' if needed for these types
  }
  
  // Patch the form control with the constructed form value
  formNames.get([formControlNames]).patchValue(formValue);

  // Reset any related flags or states (e.g., file not found flags)
  if (formControlNames === "eadharCard") {
    this.aadharFileNotFound = false;
  }
  if (formControlNames === "panCardFile") {
    this.panCardFileNotFound = false;
  }
  if (formControlNames === "degreeCertificate") {
    this.graduationFileNotFound = false;
  }
  if (formControlNames === "highSchoolCertificate") {
    this.highschoolFileNotFound = false;
  }
  if (formControlNames === "photograph") {
    this.photographFileNotFound = false;
  }
  if (formControlNames === "experienceCertificate") {
    this.experienceFileNotFound = false;
  }
  if (formControlNames === "idProof") {
    this.photoFileNotFound = false;
  }
  if (formControlNames === "undertaking") {
    this.undertakingFileNotFound = false;
  }
  if (formControlNames === "diplomaCertificate") {
    this.diplomaFileNotFound = false;
  }
  if (formControlNames === "councilOfArchitectCertificate") {
    this.councilOfArchitectFileNotFound = false;
  }

}
// <!-- Change -- Aman -- End -->

  compressedFile: any
  async uploadFile(event: any, formNames: any, formControlNames: any, fileName: any) {
    //this.fileTypeValidate = false; 
    this.fileSizeValidate = false;
    var fileData = event.target.files[0];
    if (!fileData) {
      this.fileNotFound = true;
      formNames.controls[formControlNames].setValue((this.registrationType=="SE")?{
        docName: '',
      docContentType: '',
      docFileName: '',
      docByteStream: '',
      docUUID: ''
      }:{
        docName: '',
        docContentType: '',
        docFileName: '',
        docByteStream: '',
        docUUID: '',
        doctype:''
      })
      if (formControlNames == "panCardFile") {
        this.panCardFileNotFound = true
      } 
      else if (formControlNames == "eadharCard") {
        this.aadharFileNotFound = true
      } else if (formControlNames=="degreeCertificate"){
        this.graduationFileNotFound=true
      }else if (formControlNames=="highSchoolCertificate"){
        this.highschoolFileNotFound=true
      } else if (formControlNames=="photograph"){
        this.photographFileNotFound=true
      } else if (formControlNames=="experienceCertificate"){
        this.experienceFileNotFound=true
      } else if (formControlNames=="idProof"){
        this.photoFileNotFound=true
      } else if (formControlNames=="undertaking"){
        this.undertakingFileNotFound=true
      }else if(formControlNames == "diplomaCertificate"){
        this.diplomaFileNotFound=true;
      }else if(formControlNames == "councilOfArchitectCertificate"){
        this.councilOfArchitectFileNotFound=true;
      }

      console.log('anc=='+formNames.controls['pancard'].value)
      // formNames.get([formControlNames]).reset();
      // let abc=formNames.get([formControlNames]).value();
      // console.log(formNames.get([formControlNames]))
      // this.fileNotFound = formNames.status=="INVALID"?true:false;
      // console.log('file not present');
      return;
    }
    // Checking File Extension is only PDF
    //let extensions = ['pdf', 'PDF'];
    //  let extensions = ['pdf', 'PDF','gif','jpg','jpeg','png'];
    // var ext = fileData.name.split('.').slice(-1)[0];
    let extensions = ['pdf', 'gif', 'jpg', 'jpeg', 'png'];
    let photoExt = ['gif', 'jpg', 'jpeg', 'png'];
    var ext = fileData.name.split('.').pop().toLowerCase();
    if((fileName=="Photograph")&&!(photoExt.includes(ext))){
      alert("The file type your're trying to upload is not allowed")
      event.target.value = '';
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
    if(formControlNames=="undertaking"){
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
       (this.registrationType=="Engineer" || this.registrationType=="Supervisor" || this.registrationType=="Architect")?({
        docFileName: fileData.name.split('.')[0],
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        docName: fileName,
        doctype: fileName
      }):({
        docFileName: fileData.name.split('.')[0],
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
        docName: fileName
      })

       //console.log("jsonData", jsonData);
       let apiUrl=(this.registrationType=="Engineer" || this.registrationType=="Supervisor" || this.registrationType=="Architect")?this.apiConstant.Registration.converToUuidReg:this.apiConstant.Plinth.byteStreamToUuid;
      this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
       // console.log("responseData======", res);
        setTimeout(() => {
          (this.registrationType=="Engineer" || this.registrationType=="Supervisor" || this.registrationType=="Architect")?(formNames.get([formControlNames]).patchValue({
            docFileName: res.docFileName,
            docContentType: res.docContentType,
            docUUID: res.docUUID,
            docName: res.docName,
            doctype: res.docName
           })):(formNames.get([formControlNames]).patchValue({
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
      const mobileNumber = "" + this.personalDetailsForm.get('mobileNumber')?.value;
      if (mobileNumber.length === 10) {
       if (this.registrationType=='SE') {
        const linkref = "?mobileNo=";
          debugger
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
      else{
         let regType=(this.registrationType=="Engineer")?'E':((this.registrationType=="Supervisor")?'S':'A');
         let request="?mobileNo="+mobileNumber+"&professionalCategory="+regType
         this.service.getDataService(API_PATH.Registration.mobileCheckAES, request).subscribe((res: any) => {
          if (res.message.includes("TRUE")) {
            this.personalDetailsForm.get('mobileNumber')?.setErrors({ 'mobileExists': true });
          } else {
            this.personalDetailsForm.get('mobileNumber')?.setErrors(null);
          }
        });
      }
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
        if (this.registrationType=='SE') {
        console.log("pan check==="+result);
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
      } else{
        let regType=(this.registrationType=="Engineer")?'E':((this.registrationType=="Supervisor")?'S':'A');
        let request="?panNumber="+panNumber+"&professionalCategory="+regType
        this.service.getDataService(API_PATH.Registration.panNumberCheckAES, request).subscribe((res: any) => {
         if (res.message.includes("TRUE")) {
           this.personalDetailsForm.get('pancard')?.setErrors({ 'panExists': true });
         } else {
           this.personalDetailsForm.get('pancard')?.setErrors(null);
         }
       });
     }
      }
    }
  }
  // CHECK AADHAR EXIST
  checkAadharExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckAadharNumber?aadharNumber=876565456724
    const aAdharNumber = ""+this.personalDetailsForm.get('aadharNumber')?.value;
    console.log("Hello", aAdharNumber);
    if (aAdharNumber.length === 12) {
      if (this.registrationType=='SE') {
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
    } else{
      let regType=(this.registrationType=="Engineer")?'E':((this.registrationType=="Supervisor")?'S':'A');
      let request="?aadharNumber="+aAdharNumber+"&professionalCategory="+regType
      this.service.getDataService(API_PATH.Registration.aadharCheckAES, request).subscribe((res: any) => {
       if (res.message.includes("TRUE")) {
         this.personalDetailsForm.get('aadharNumber')?.setErrors({ 'AadharExist': true });
       } else {
         this.personalDetailsForm.get('aadharNumber')?.setErrors(null);
       }
     });
   }
    }
  }


  redirect(page: string) {
    let route = '';
    let userType = ''
    console.log("this.router.url", this.router.url.endsWith((this.registrationType=="SE")?"/SE":(this.registrationType=="Engineer")?"/Engineer": (this.registrationType=="Supervisor")?"/Supervisor":(this.registrationType=="Architect")?"/Architect":""));
    if (this.router.url.endsWith((this.registrationType=="SE")?"/SE":(this.registrationType=="Engineer")?"/Engineer": (this.registrationType=="Supervisor")?"/Supervisor":(this.registrationType=="Architect")?"/Architect":"")) {
      userType = (this.registrationType=="SE")?"SE":(this.registrationType=="Engineer")?"Engineer": (this.registrationType=="Supervisor")?"Supervisor":(this.registrationType=="Architect")?"Architect":"";
      route = 'user-registration/'+userType+'/' + page;
    }
    console.log("ROUTE", route);
    this.router.navigate([route], {
      state: {
        loginId: this.response.loginId,
        userType: userType,
        requestId: (this.registrationType=="SE")?this.response.structuralEngineerRegistrationGenId:this.userDetails.GenID
      }
    })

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
  @ViewChild(EUndertakingComponent) pdfContentComponent!: EUndertakingComponent;
  showPdfContent = false;
  downloadEUdertaking() {
    this.showPdfContent = true; // Show the component
    setTimeout(() => {
      this.pdfContentComponent.convetToPDF();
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




}
