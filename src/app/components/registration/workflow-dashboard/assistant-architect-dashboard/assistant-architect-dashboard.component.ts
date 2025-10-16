import { Component, Output, EventEmitter } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { RegistrationService } from '../../registration.service';

@Component({
  selector: 'app-assistant-architect-dashboard',
  templateUrl: './assistant-architect-dashboard.component.html',
  styleUrls: ['./assistant-architect-dashboard.component.scss', '../../../../shared-styles/saral-form-one.scss']
})
export class AssistantArchitectDashboardComponent {
  @Output() getRegistrationStatus: EventEmitter<any> = new EventEmitter();
  fileType = [
    { value: 'V', viewValue: 'Verified' },
    { value: 'M', viewValue: 'Modification Required' },
  ];
  spinerLoader: boolean = false;
  loginId: any;
  allStoredData: any;
  showHeaderAndFooter: boolean = false;
  SEDocumentForm!: FormGroup;
  seRegConfirmDocument: any = [];
  workflowDate: any;
  deptActivityData:any;
  dataSource:any;
  isRenewal:boolean=false;
  isSEUser:boolean=false;
  user = JSON.parse(localStorage.getItem('userData') || "{}");
  isRegistrationType:any;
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
  verifyMandatory: boolean = true;
  showVerificationByEadhar: boolean = true;
  showVerificationByUndertaking: boolean = true;
  showVerificationByPanCard: boolean = true;
  showVerificationByPhotoGraph: boolean = true;
  showVerificationByExperience: boolean = true;
  showVerificationByBTECh: boolean = true;
  showVerificationBySchool: boolean = true;
  showVerificationByCouncilArchitect: boolean = true;
  idenMinityBond: boolean = true;
  annualStructuralStabilityCertificate: boolean = true;
  structuralStabilityCertificateDetails: boolean = true;
  showDiplomaType: boolean =true;
  constructor(private mcdService: McdService,
    private activatedRoute: ActivatedRoute, private router: Router,
    private fb: FormBuilder,
    private registrationService:RegistrationService) {
    // this.isRenewal = (this.user?.mcdApplicationUser?.isActive=='R')?true:false;
    console.log("genId====", this.loginId);
    let userData: any = localStorage?.getItem('userData');
    // console.log(userData);



  }
disabledButton:boolean = false;
  ngOnInit() {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.loginId = queryParams.params.loginId;
    // if(this.user.role.includes('22-97')||this.user.role.includes('22-96')||this.user.role.includes('22-95')||this.user.role.includes('22-94')||this.user.role.includes('22-93')){
    //   this.viewAESRegisteredUser(this.loginId);
    // }else{
    //   this.viewRegisteredUser(this.loginId);
    //if()
    // }
    if(this.loginId.startsWith("CA") || this.loginId.startsWith("e") || !this.loginId.startsWith("se")){
      this.viewAESRegisteredUser(this.loginId);
    }else{
      this.viewRegisteredUser(this.loginId);
    }
    this.buildSEDocumentForm();
    this.modifyDropDownData()
    this.disabledButton = this.mcdService.disableButton 
  }
  
  modifyDropDownData(){

    // vishal start
    if(this.user.role.includes('22-17') || this.user.role.includes('22-18') || this.user.role.includes('22-19') || this.user.role.includes('22-95') || this.user.role.includes('22-93') || this.user.role.includes('22-96')){
     this.fileType = [
      { value: 'V', viewValue: '--Select--' },
      { value: 'M', viewValue: 'Modification Required' },
    ];
// vishal end 
    this.SEDocumentForm.get('aadharDocumentType')?.setValue('V');
    this.SEDocumentForm.get('panCardDocumentType')?.setValue('V')
    this.SEDocumentForm.get('experienceDocumentType')?.setValue('V');
    this.SEDocumentForm.get('undertakingDocumentType')?.setValue('V');
    this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.setValue('V');
    this.SEDocumentForm.get('photographDocumentType')?.setValue('V');
    this.verifyMandatory = false
     this.SEDocumentForm.get('diplomaType')?.setValue('V');
     this.SEDocumentForm.get('bTechDocumentType')?.setValue('V');
     this.SEDocumentForm.get('councilOfArchitectDocumentType')?.setValue('V');
     this.SEDocumentForm.get('indeminityDocumentType')?.setValue('V');
     this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.setValue('V');
     this.SEDocumentForm.get('structuralStabilityDocumentType')?.setValue('V');
     this.SEDocumentForm.get('debarLetterDocumentType')?.setValue('V');
     if(this.isRenewal){
     this.SEDocumentForm.get('renewalaadharDocumentType')?.setValue('V');
    this.SEDocumentForm.get('renewalpanCardDocumentType')?.setValue('V')
    this.SEDocumentForm.get('renewalundertakingDocumentType')?.setValue('V')
     }
    // this.SEDocumentForm.get('photographDocumentType')?.setValue('V');
    }
  }
  modifyDropDownDataOnReferBack() {
    if (this.user.role.includes('22-94') || this.user.role.includes('22-76') || this.user.role.includes('22-97')  ) {
      if (this.allStoredData?.['Documents']['diploma'] && this.loginId.startsWith('s/')) {
        // debugger
        // this.SEDocumentForm.addControl('bTechDocumentType', [Validators.required]);
        if(this.allStoredData?.['Documents']['diploma']){
          if(this.allStoredData?.['Documents']['diploma'].remarks == 'V'){
        this.showDiplomaType = false;
        this.SEDocumentForm.get('diplomaType')?.setValue('V');
          }
        }
        this.SEDocumentForm.get('diplomaType')?.setValidators(Validators.required)
        this.SEDocumentForm.get('diplomaType')?.updateValueAndValidity();
      }
      if (this.allStoredData?.['Documents']['BTech']) {
        if (this.allStoredData?.['Documents']['BTech'].remarks == 'V') {
          this.showVerificationByBTECh = false
          this.SEDocumentForm.get('bTechDocumentType')?.setValue('V');
        }


      }
      if (this.allStoredData?.['Documents']['HighSchoolDegree'].remarks == 'V') {
        this.showVerificationBySchool = false
        this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.setValue('V');
      }
      if (this.allStoredData?.['Documents']['Experience']) {
        if(this.allStoredData?.['Documents']['Experience'].remarks == 'V'){
        this.showVerificationByExperience = false
        this.SEDocumentForm.get('experienceDocumentType')?.setValue('V');
        }



      }
      if (this.allStoredData?.['Documents']['Photograph'].remarks == 'V') {
        this.showVerificationByPhotoGraph = false
        this.SEDocumentForm.get('photographDocumentType')?.setValue('V');
      }
      if (this.allStoredData?.['Documents']['panCardFile']) {
        if(this.allStoredData?.['Documents']['panCardFile'].remarks == 'V'){
        this.showVerificationByPanCard = false
         this.SEDocumentForm.get('renewalpanCardDocumentType:')?.setValue('V')
      }
      }
      if (this.allStoredData?.['Documents']['PanCard']) {
        //   this.fileType = [
        //    { value: 'M', viewValue: 'Modification Required' },
        //  ];
        if(this.allStoredData?.['Documents']['PanCard'].remarks == 'V'){
        // if(this.loginId.startsWith('CA')){
        //   this.SEDocumentForm.get('experienceDocumentType')?.setValue('');
        // }
        // else{
        //   this.SEDocumentForm.get('experienceDocumentType')?.setValue('V');
        // }
        this.showVerificationByPanCard = false
       // this.showVerificationByBTECh = false
        //this.SEDocumentForm.get('aadharDocumentType')?.setValue('V');
        this.SEDocumentForm.get('panCardDocumentType')?.setValue('V')
       // this.SEDocumentForm.get('experienceDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('undertakingDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('photographDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('bTechDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('indeminityDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('structuralStabilityDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('debarLetterDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.setValue('V');
        // this.SEDocumentForm.get('photographDocumentType')?.setValue('V');



      }
      }
      if (this.allStoredData?.['Documents']['eadharCard']) {
        if(this.allStoredData?.['Documents']['eadharCard'].remarks == 'V'){
        this.showVerificationByPanCard = false
        this.SEDocumentForm.get('renewalaadharDocumentType')?.setValue('V')
      }
      }
      if (this.allStoredData?.['Documents']['renewalEUndertaking']) {
        if(this.allStoredData?.['Documents']['renewalEUndertaking'].remarks == 'V'){
        this.showVerificationByUndertaking = false
        this.SEDocumentForm.get('renewalundertakingDocumentType')?.setValue('V');
      }

      }
      if (this.allStoredData?.['Documents']['indenminityBond']) {
        if(this.allStoredData?.['Documents']['indenminityBond'].remarks == 'V'){
        this.idenMinityBond = false

        this.SEDocumentForm.get('indeminityDocumentType')?.setValue('V');
      }

      }
      if (this.allStoredData?.['Documents']['annualStructuralStabilityCertificate']) {
        if(this.allStoredData?.['Documents']['annualStructuralStabilityCertificate'].remarks == 'V'){
        this.annualStructuralStabilityCertificate = false
        this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.setValue('V');
      }

      }
      if (this.allStoredData?.['Documents']['structuralStabilityCertificateDetails']) {
        if(this.allStoredData?.['Documents']['structuralStabilityCertificateDetails'].remarks == 'V'){
        this.structuralStabilityCertificateDetails = false
        this.SEDocumentForm.get('structuralStabilityDocumentType')?.setValue('V');
      }

      }
      if (this.allStoredData?.['Documents']['Undertaking']) {
        if(this.allStoredData?.['Documents']['Undertaking'].remarks == 'V'){
        this.showVerificationByUndertaking = false
        this.SEDocumentForm.get('undertakingDocumentType')?.setValue('V');
      }

      }
      if (this.allStoredData?.['Documents']['eadhaar']) {
      
        if(this.allStoredData?.['Documents']['eadhaar'].remarks == 'V'){
       
        this.showVerificationByEadhar = false;
        this.SEDocumentForm.get('aadharDocumentType')?.setValue('V');
      }


      }
      if (this.allStoredData?.['Documents']['Aadhar']) {
       
        if(this.allStoredData?.['Documents']['Aadhar'].remarks == 'V'){
      
        this.showVerificationByEadhar = false;
        this.SEDocumentForm.get('aadharDocumentType')?.setValue('V');
      }

      }
      if (this.allStoredData?.['Documents']['PhdDegree']) {
        if (this.allStoredData?.['Documents']['PhdDegree'].remarks == 'V') {
        }

      }
      if (this.allStoredData?.['Documents']['councilOfArchitectCertificate']) {
        if (this.allStoredData?.['Documents']['councilOfArchitectCertificate'].remarks == 'V') {
          this.showVerificationByCouncilArchitect = false
          this.SEDocumentForm.get('councilOfArchitectDocumentType')?.setValue('V');
        }

      }
      if(this.allStoredData?.['Documents']['councilOfArchitectCertificate']){
        if (this.allStoredData?.['Documents']['councilOfArchitectCertificate'].remarks == 'M') {
          this.SEDocumentForm.get('councilOfArchitectDocumentType')?.setValue('');
        }
      }
      if(this.allStoredData?.['Documents']['eadhaar']){
        if(this.allStoredData?.['Documents']['eadhaar']?.remarks  == 'M'){
        this.SEDocumentForm.get('aadharDocumentType')?.setValue('');
        }
      }
      if(this.allStoredData?.['Documents']['Aadhar']){
        if(this.allStoredData?.['Documents']['Aadhar']?.remarks  == 'M'){
        this.SEDocumentForm.get('aadharDocumentType')?.setValue('');
        }
      }
      if(this.allStoredData?.['Documents']['Pancard']?.remarks  == 'M'){
        this.SEDocumentForm.get('panCardDocumentType')?.setValue('');
      }
      if(this.allStoredData?.['Documents']['BTech']){
      if(this.allStoredData?.['Documents']['BTech']?.remarks  == 'M'){
        
        this.SEDocumentForm.get('bTechDocumentType')?.setValue('');
      }
      if(this.allStoredData?.['Documents']['diploma']){
        if(this.allStoredData?.['Documents']['diploma']?.remarks == 'M'){
        this.SEDocumentForm.get('diplomaType')?.setValue('');
        }
      }
      if (this.allStoredData?.['Documents']['HighSchoolDegree'].remarks == 'M') {
        this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.setValue('');
      }
      if (this.allStoredData?.['Documents']['Experience']) {
        if(this.allStoredData?.['Documents']['Experience']?.remarks == "M"){
        this.SEDocumentForm.get('experienceDocumentType')?.setValue('');
        }
      }
      if (this.allStoredData?.['Documents']['Photograph'].remarks == 'M'){
        this.SEDocumentForm.get('photographDocumentType')?.setValue('');
      }
      if (this.allStoredData?.['Documents']['Undertaking']) {
        if(this.allStoredData?.['Documents']['Undertaking'].remarks == 'M'){
        this.SEDocumentForm.get('undertakingDocumentType')?.setValue('');
        }
      }
      if (this.allStoredData?.['Documents']['renewalEUndertaking']) {
        if(this.allStoredData?.['Documents']['renewalEUndertaking'].remarks == 'M'){
        this.SEDocumentForm.get('undertakingDocumentType')?.setValue('');
        }
      }
      if (this.allStoredData?.['Documents']['indenminityBond']) {
        if(this.allStoredData?.['Documents']['indenminityBond'].remarks == 'M'){
        this.SEDocumentForm.get('indeminityDocumentType')?.setValue('');
        }
      }
      if (this.allStoredData?.['Documents']['annualStructuralStabilityCertificate']) {
        if(this.allStoredData?.['Documents']['annualStructuralStabilityCertificate'].remarks == 'M'){
        this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.setValue('');
        }
      }
      if (this.allStoredData?.['Documents']['structuralStabilityCertificateDetails']) {
        if(this.allStoredData?.['Documents']['structuralStabilityCertificateDetails'].remarks == 'M'){
        this.SEDocumentForm.get('structuralStabilityDocumentType')?.setValue('');
        }
      }
      if (this.allStoredData?.['Documents']['HighSchoolDegree'].remarks == 'M') {
        this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.setValue('');
      }
    }


    }
  }

  buildSEDocumentForm() {
    this.SEDocumentForm = this.fb.group({
      aadharDocumentType: [''],
      aadharDocumentRemark: [''],
      renewalaadharDocumentType: [''],
      renewalpanCardDocumentType: [''],
      panCardDocumentType: [''],
      panCardDocumentRemark: [''],
      bTechDocumentType: [''],
      bTechDocumentRemark: [''],
      mTechDocumentType:[''],
      mTechDocumentRemark:[''],
      phdDegreeDocumentType:[''],
      phdDegreeDocumentRemark:[''],
      highSchoolDegreeDocumentType: ['', [Validators.required]],
      highSchoolDegreeDocumentRemark: [''],
      photographDocumentType: ['', [Validators.required]],
      PhotographDocumentRemark: [''],
      experienceDocumentType: ['', [Validators.required]],
      experienceDocumentRemark: [''],
      // photoIdProofDocumentType: ['', [Validators.required]],
      // photoIdProofDocumentRemark: [''],
      undertakingDocumentType: ['', [Validators.required]],
      renewalundertakingDocumentType: [''],
      undertakingDocumentRemark: [''],
      indeminityDocumentType: [''],
      indeminityDocumentRemark: [''],
      annualStructuralStabilityDocumentType: [''],
      annualStructuralStabilityDocumentRemark: [''],
      structuralStabilityDocumentType: [''],
      structuralStabilityDocumentRemark: [''],
      registrationCertificateDocumentType:[''],
      registrationCertificateDocumentRemark:[''],
      debarLetterDocumentType:[''],
      debarLetterDocumentRemark:[''],
      remarks: ['', [Validators.required]],
      diplomaType:[''],
      diplomaRemark:[''],
      councilOfArchitectDocumentType:[''],
      councilOfArchitectDocumentRemark:['']
    });
  }


  //API CALL TO SHOW THE Registered User Data
  viewRegisteredUser(loginId: any) {
    let url = "?loginId=" + loginId;
    this.mcdService.viewRegisterUserData(url)
      .subscribe(
        (res: any) => {
          console.log("viewRegisteredUser", res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          this.allStoredData = res['data'];
          this.isRegistrationType=this.allStoredData?.['seDeatils']?.['professionalCategory']
          this.isSEUser=true;
          this.isRenewal = (this.allStoredData['is_active']=='R')?true:false;
          this.deptActivityButton();
          this.buildSEDocumentForm();
          this.modifyDropDownData()
          this.modifyDropDownDataOnReferBack()
          if(this.allStoredData?.['Documents']['BTech']){
            this.SEDocumentForm.get('bTechDocumentType')?.setValidators(Validators.required)
            this.SEDocumentForm.get('bTechDocumentType')?.updateValueAndValidity();
          }
          if(this.isRenewal){
            // this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.setValidators(Validators.required)
            // this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.updateValueAndValidity();
            // this.SEDocumentForm.get('structuralStabilityDocumentType')?.setValidators(Validators.required)
            // this.SEDocumentForm.get('structuralStabilityDocumentType')?.updateValueAndValidity();
            this.SEDocumentForm.get('indeminityDocumentType')?.setValidators(Validators.required)
            this.SEDocumentForm.get('indeminityDocumentType')?.updateValueAndValidity();
            this.SEDocumentForm.get('renewalaadharDocumentType')?.setValidators(Validators.required)
            this.SEDocumentForm.get('renewalpanCardDocumentType')?.setValidators(Validators.required)
            this.SEDocumentForm.get('renewalundertakingDocumentType')?.setValidators(Validators.required)
            this.SEDocumentForm.get('renewalaadharDocumentType')?.updateValueAndValidity();
            this.SEDocumentForm.get('renewalpanCardDocumentType')?.updateValueAndValidity();
            this.SEDocumentForm.get('renewalundertakingDocumentType')?.updateValueAndValidity();
          }else{
            this.SEDocumentForm.get('aadharDocumentType')?.setValidators(Validators.required)
            this.SEDocumentForm.get('panCardDocumentType')?.setValidators(Validators.required)
            this.SEDocumentForm.get('undertakingDocumentType')?.setValidators(Validators.required)
            this.SEDocumentForm.get('aadharDocumentType')?.updateValueAndValidity();
            this.SEDocumentForm.get('panCardDocumentType')?.updateValueAndValidity();
            this.SEDocumentForm.get('undertakingDocumentType')?.updateValueAndValidity();
          }
          this.isCheckDebarLetter(this.allStoredData['seDeatils']['dedebarredOrgnisation']);
          this.isCheckRegistrationCertificate(this.allStoredData['seDeatils']['earlierRegister']);
          this.getRegistrationStatus.emit(this.allStoredData.seDeatils.obpSeRegistrationStatusId);
          this.workFlowHistorySE(this.allStoredData['seDeatils']['structuralEngineerRegistrationGenId']);
          console.log("allStoredData", this.allStoredData);

        }
      )
  }

  viewAESRegisteredUser(loginId: any) {
    let url = "?loginID=" + loginId;
    this.mcdService.viewRegisterUserAesData(url).subscribe((res: any) => {
      this.spinerLoader = false;
      this.allStoredData = res['data'];
      this.isRegistrationType=this.allStoredData?.['AES Deatils ']?.['registrationType'];
      this.isRenewal = (this.allStoredData['is_active']=='R')?true:false;
      this.isSEUser=false
      this.validMonth=this.months[this.allStoredData?.['AES Deatils ']?.['validMonth']-1]
      this.deptActivityButton();
      this.workFlowHistorySE(this.allStoredData['AES Deatils ']['registrationGenId']);
      this.buildSEDocumentForm();
      this.modifyDropDownData()
      this.modifyDropDownDataOnReferBack()
      if(this.allStoredData?.['Documents']['BTech']){
       // this.SEDocumentForm.addControl('bTechDocumentType', [Validators.required]);
       debugger
       this.SEDocumentForm.get('bTechDocumentType')?.setValidators(Validators.required)
        this.SEDocumentForm.get('bTechDocumentType')?.updateValueAndValidity();
      }
      if(this.loginId.startsWith("CA")){
        // this.SEDocumentForm.addControl('bTechDocumentType', [Validators.required]);
        debugger
        this.SEDocumentForm.get('experienceDocumentType')?.clearValidators()
         this.SEDocumentForm.get('experienceDocumentType')?.updateValueAndValidity();
       }
       if(this.allStoredData?.['Documents']['councilOfArchitectCertificate'] && this.loginId.startsWith("CA")){
        this.SEDocumentForm.get('councilOfArchitectDocumentType')?.setValidators(Validators.required)
        this.SEDocumentForm.get('councilOfArchitectDocumentType')?.updateValueAndValidity();
       }
       if(this.isRenewal){
        // this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.setValidators(Validators.required)
        // this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.updateValueAndValidity();
        // this.SEDocumentForm.get('structuralStabilityDocumentType')?.setValidators(Validators.required)
        // this.SEDocumentForm.get('structuralStabilityDocumentType')?.updateValueAndValidity();
        this.SEDocumentForm.get('indeminityDocumentType')?.setValidators(Validators.required)
        this.SEDocumentForm.get('indeminityDocumentType')?.updateValueAndValidity();
        this.SEDocumentForm.get('renewalaadharDocumentType')?.setValidators(Validators.required)
        this.SEDocumentForm.get('renewalpanCardDocumentType')?.setValidators(Validators.required)
        this.SEDocumentForm.get('renewalundertakingDocumentType')?.setValidators(Validators.required)
        this.SEDocumentForm.get('renewalaadharDocumentType')?.updateValueAndValidity();
        this.SEDocumentForm.get('renewalpanCardDocumentType')?.updateValueAndValidity();
        this.SEDocumentForm.get('renewalundertakingDocumentType')?.updateValueAndValidity();
      }
      // this.isCheckDebarLetter(this.allStoredData['seDeatils']['dedebarredOrgnisation']);
      // this.isCheckRegistrationCertificate(this.allStoredData['seDeatils']['earlierRegister']);
      this.getRegistrationStatus.emit(this.allStoredData?.seDeatils?.obpSeRegistrationStatusId||this.allStoredData?.['AES Deatils ']['obpRegistrationStatusId']);
      
      console.log("all stored data----------------->",this.allStoredData)
    });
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
    this.mcdService.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");
      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream
      a.download = `${name}.${contentType}`
      a.click();
    })
  }
  isCheckDebarLetter(event: any) {
    if (this.allStoredData['Documents']['MTech']) {
      this.SEDocumentForm.addControl('mTechDocumentType', new FormControl('', Validators.required));
      this.SEDocumentForm.addControl('mTechDocumentRemark', new FormControl(''));
    } else {
      this.SEDocumentForm.removeControl('mTechDocumentType');
      this.SEDocumentForm.removeControl('mTechDocumentRemark');
    }
    if(this.allStoredData['Documents']['councilOfArchitectCertificate']){
      this.SEDocumentForm.addControl('councilOfArchitectDocumentType', new FormControl('', Validators.required));
      this.SEDocumentForm.addControl('councilOfArchitectDocumentRemark', new FormControl('', Validators.required));
    }else{
      this.SEDocumentForm.removeControl('councilOfArchitectDocumentType');
      this.SEDocumentForm.removeControl('councilOfArchitectDocumentRemark');
    }
    if (this.allStoredData['Documents']['PhdDegree']) {
     // this.SEDocumentForm.addControl('phdDegreeDocumentType', new FormControl('', Validators.required));
      //this.SEDocumentForm.addControl('phdDegreeDocumentRemark', new FormControl(''));
    } else {
      this.SEDocumentForm.removeControl('phdDegreeDocumentType');
      this.SEDocumentForm.removeControl('phdDegreeDocumentRemark');
    }
    if (event == 'yes') {
      this.SEDocumentForm.addControl('debarLetterDocumentType', new FormControl('', Validators.required));
      this.SEDocumentForm.addControl('debarLetterDocumentRemark', new FormControl(''));
    } else {
      this.SEDocumentForm.removeControl('debarLetterDocumentType');
      this.SEDocumentForm.removeControl('debarLetterDocumentRemark');
    }
  }
  isCheckRegistrationCertificate(event: any) {
    if (event == 'yes') {
      this.SEDocumentForm.addControl('registrationCertificateDocumentType', new FormControl('', Validators.required));
      this.SEDocumentForm.addControl('registrationCertificateDocumentRemark', new FormControl(''));
    } else {
      this.SEDocumentForm.removeControl('registrationCertificateDocumentType');
      this.SEDocumentForm.removeControl('registrationCertificateDocumentRemark');
    }
  }

  onApprovalSubmit(buttonActivity: any, regType: any) {
      console.log("is renewal---------------------->", this.isRenewal)
    if (this.SEDocumentForm.invalid) {
      return
    } else {
      this.setDocument();
      let APIJson = (this.isRegistrationType=="SE")?{
        "structuralEngineerRegistrationGenId": this.allStoredData?.['seDeatils']['structuralEngineerRegistrationGenId'],
        "seRegUserLoginId": this.allStoredData?.['seDeatils']['loginId'],
        "regUserType": 'SE',//this.allStoredData?.['seDeatils'][''],
        "deptLoginId": this.user.userId,
        "seRegConfirmDocument": this.seRegConfirmDocument
      }:{
          "registrationGenId": this.allStoredData?.['AES Deatils ']?.['registrationGenId'],
          "registeredUserLoginId": this.allStoredData?.['AES Deatils ']?.['loginId'],
          "regUserType": this.isRegistrationType,
          "loginId": this.user.userId,
          "regConfirmDocument":this.seRegConfirmDocument
      }
      this.spinerLoader = true;
      let url=(this.isRegistrationType=="SE")?API_PATH.Registration.SEupdateDOC:API_PATH.Registration.AESupdateDoc;
      this.mcdService.postService(url, APIJson).subscribe((res: any) => {
        console.log("**************", res);
        if (res.flag == "Record Saved Successfully") {
          this.workflowSubmitButton(buttonActivity, regType);
        }
        this.spinerLoader = false;
      });
    }
  }

  workflowSubmitButton(buttonActivity: any, regType: any) {
    let APIJson = (this.isRegistrationType=='SE')?{
      "seRegistrationGenId": this.allStoredData?.['seDeatils']['structuralEngineerRegistrationGenId'],
      "deptLoginId": this.user.userId,
      "regUserName": "SE",
      "seRegUserLoginId": this.allStoredData?.['seDeatils']['loginId'],
      "buttonActivity": buttonActivity,
      "regType": (!this.isRenewal)?"FRESH":"RENEWAL",
      "remark": this.SEDocumentForm.get('remarks')?.value
    }:{
      "registrationGenId": this.allStoredData?.['AES Deatils ']?.['registrationGenId'],                            
      "deptLoginId": this.user.userId,
      "regUserName": this.isRegistrationType,                             
       "regUserLoginId": this.allStoredData?.['AES Deatils ']?.['loginId'],                          
      "buttonActivity": buttonActivity,
      "regType": (!this.isRenewal)?"FRESH":"RENEWAL",
      "remark": this.SEDocumentForm.get('remarks')?.value
    }
    this.spinerLoader = true;
    let url=(this.isRegistrationType=="SE")?API_PATH.Registration.workflowSaveSubmitButton:API_PATH.Registration.AESStartWorkFlow;
    this.mcdService.postService(url, APIJson).subscribe((res: any) => {
      console.log("**************", res);
      if (res.flag == "300") {
        this.router.navigate(['main/mcd-admin/workflow-dashboard/success']);
      }
      this.spinerLoader = false;
    });
  }

    // "structuralEngineerRegistrationGenId": 40035,
    // "seRegUserLoginId": "se/6025",
    // "regUserType": "SE",
    // "deptLoginId": "se/6025",

  setDocumentData(){
    if(this.isRegistrationType=='SE'){
      let APIJson = {
        "deptLoginId": this.user.userId,
        "seRegUserLoginId": this.allStoredData?.['seDeatils']['loginId'],
        "structuralEngineerRegistrationGenId": this.allStoredData?.['seDeatils']['structuralEngineerRegistrationGenId'],
        "regUserType": "SE",
        "seRegConfirmDocument": this.seRegConfirmDocument
      }
      this.mcdService.postService(API_PATH.Registration.docSeRework, APIJson).subscribe((res: any) => {
        console.log("**************", res);
        if (res.flag == "300") {
         // this.router.navigate(['main/mcd-admin/workflow-dashboard/success']);
        }
        this.spinerLoader = false;
      });
    }
    else{
    let APIJson ={
      "deptLoginId": this.user.userId,
      "regUserLoginId": this.allStoredData?.['AES Deatils ']?.['loginId'],
        "registrationGenId": this.allStoredData?.['AES Deatils ']?.['registrationGenId'],
        "buttonActivity": "REWORK",
        "verifiedDocuments": false,
        "rejectionRemark": this.SEDocumentForm.get('remarks')?.value,
        "dashboardName": "Department",
        "assignTo": this.isRegistrationType+" (Temp.)",
        "remark": this.SEDocumentForm.get('remarks')?.value,
        "regUserName": this.isRegistrationType,
        "regType": (!this.isRenewal)?"FRESH":"RENEWAL",
        "regConfirmDocument":this.seRegConfirmDocument
    }
      this.mcdService.postService(API_PATH.Registration.docRework, APIJson).subscribe((res: any) => {
        console.log("**************", res);
        if (res.flag == "300") {
        // this.router.navigate(['main/mcd-admin/workflow-dashboard/success']);
        }
        this.spinerLoader = false;
      });
  }
  }
 

  // checkDropdownSelect(){
  //   if(this.allStoredData?.['Documents']['councilOfArchitectCertificate']){
  //     if(this.allStoredData?.['Documents']['councilOfArchitectCertificate']?.remarks  == 'M' &&  this.SEDocumentForm.get('councilOfArchitectDocumentType')?.value == "" ){
  //       alert('Please select any document for modification')
  //        return;
  //     }
  //   }
  //   else if(this.allStoredData?.['Documents']['eadhaar']?.remarks  == 'M' && this.SEDocumentForm.get('aadharDocumentType')?.value == "" ){
  //     alert('Please select any document for modification')
  //     return;
  //   }
  //   else if(this.allStoredData?.['Documents']['Pancard']?.remarks  == 'M' && this.SEDocumentForm.get('panCardDocumentType')?.value == "" ){
  //     alert('Please select any document for modification')
  //     return;
  //   }
  //   else if(this.allStoredData?.['Documents']['BTech']){
  //   if(this.allStoredData?.['Documents']['BTech']?.remarks  == 'M' && this.SEDocumentForm.get('bTechDocumentType')?.value == "" ){
  //     alert('Please select any document for modification')
  //     return;
      
  //   }
  //   else if (this.allStoredData?.['Documents']['HighSchoolDegree'].remarks == 'M' && this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.value == "" ) {
  //     alert('Please select any document for modification')
  //     return;
  //   }
  //   else if (this.allStoredData?.['Documents']['Experience']) {
  //     if(this.allStoredData?.['Documents']['Experience']?.remarks == "M" && this.SEDocumentForm.get('experienceDocumentType')?.value == ""){
  //       alert('Please select any document for modification')
  //       return;
  //     }
  //   }
  //   else if (this.allStoredData?.['Documents']['Photograph'].remarks == 'M' && this.SEDocumentForm.get('photographDocumentType')?.value == ""){
  //     alert('Please select any document for modification')
  //        return;
  //   }
  //   else if (this.allStoredData?.['Documents']['Undertaking'].remarks == 'M' && this.SEDocumentForm.get('undertakingDocumentType')?.value == "" ) {
  //     alert('Please select any document for modification')
  //     return;
  //   }
  //   else if(this.allStoredData?.['Documents']['diploma']){
  //     if(this.allStoredData?.['Documents']['diploma']?.remarks == 'M' && this.SEDocumentForm.get('diplomaType')?.value == ""){
  //       alert('Please select any document for modification')
  //       return;
  //     }
  //   }
  // }
  // }
  workflowReferBack(buttonActivity: any, regType: any, dashboardName: any) {
   // this.checkDropdownSelect()
    if (this.SEDocumentForm.invalid) {
      return
    }
     else {
      if(!this.isRenewal){
      this.setDocument();
      }else{
        this.setRenewalDocument()
      }
      if(buttonActivity == 'REWORK'){
      this.setDocumentData()
      }
      let APIJson = (this.isRegistrationType=='SE')?{
        "deptLoginId": this.user.userId,
        "seRegUserLoginId": this.allStoredData?.['seDeatils']['loginId'],
        "seRegistrationGenId": this.allStoredData?.['seDeatils']['structuralEngineerRegistrationGenId'],
        "buttonActivity": buttonActivity,
        "verifiedDocuments": false,
        "rejectionRemark": this.SEDocumentForm.get('remarks')?.value,
        "dashboardName": dashboardName,
        "assignTo": "Structured Engineer (Temp.)",
        "remark": this.SEDocumentForm.get('remarks')?.value,
        "regUserName": "SE",
        "regType": (!this.isRenewal)?"FRESH":"RENEWAL",
        "seRegConfirmDocument": this.seRegConfirmDocument
      }: { 
        "deptLoginId": this.user.userId,
        "regUserLoginId": this.allStoredData?.['AES Deatils ']?.['loginId'],
        "registrationGenId": this.allStoredData?.['AES Deatils ']?.['registrationGenId'],
        "buttonActivity": buttonActivity,
        "verifiedDocuments": false,
        "rejectionRemark": this.SEDocumentForm.get('remarks')?.value,
        "dashboardName": dashboardName,
        "assignTo": this.isRegistrationType+" (Temp.)",
        "remark": this.SEDocumentForm.get('remarks')?.value,
        "regUserName": this.isRegistrationType,
        "regType": (!this.isRenewal)?"FRESH":"RENEWAL",
        "regConfirmDocument":this.seRegConfirmDocument
      }
      this.spinerLoader = true;
      let url=(this.isRegistrationType=="SE")?API_PATH.Registration.workflowSaveSubmitButton:API_PATH.Registration.AESStartWorkFlow;
      this.mcdService.postService(url, APIJson).subscribe((res: any) => {
        console.log("**************", res);
        if (res.flag == "300") {
          this.router.navigate(['main/mcd-admin/workflow-dashboard/success']);
        }
        this.spinerLoader = false;
      });
    }
  }

  setRenewalDocument(){
      let document = this.allStoredData?.['Documents'];
    this.setJson(document['eadharCard']?.structEngGenId || document['eadharCard']?.aesRegGenId,document['eadharCard']?.docType,document['eadharCard']?.fileDocGenId,document['eadharCard']?.docVersion,document['eadharCard']?.docUuid,
      this.SEDocumentForm.get('renewalaadharDocumentType')?.value, this.SEDocumentForm.get('aadharDocumentRemark')?.value,document['eadharCard']?.docName);
    this.setJson(document['panCardFile']?.structEngGenId || document['panCardFile']?.aesRegGenId,document['panCardFile']?.docType,document['panCardFile']?.fileDocGenId,document['panCardFile']?.docVersion,document['panCardFile']?.docUuid,
      this.SEDocumentForm.get('renewalpanCardDocumentType')?.value, this.SEDocumentForm.get('panCardDocumentRemark')?.value,document['panCardFile']?.docName);
    this.setJson(document['BTech']?.structEngGenId||document['BTech']?.aesRegGenId, document['BTech']?.docType, document['BTech']?.fileDocGenId, document['BTech']?.docVersion, document['BTech']?.docUuid,
      this.SEDocumentForm.get('bTechDocumentType')?.value, this.SEDocumentForm.get('bTechDocumentRemark')?.value, document['BTech']?.docName);
    if (this.allStoredData['Documents']['MTech']) {
      this.setJson(document['MTech']?.structEngGenId||document['MTech']?.aesRegGenId, document['MTech']?.docType, document['MTech']?.fileDocGenId, document['MTech']?.docVersion, document['MTech']?.docUuid,
        this.SEDocumentForm.get('mTechDocumentType')?.value, this.SEDocumentForm.get('mTechDocumentRemark')?.value, document['MTech']?.docName);
    }
    if (this.allStoredData['Documents']['PhdDegree']) {
      this.setJson(document['PhdDegree']?.structEngGenId||document['PhdDegree']?.aesRegGenId, document['PhdDegree']?.docType, document['PhdDegree']?.fileDocGenId, document['PhdDegree']?.docVersion, document['PhdDegree']?.docUuid,
        this.SEDocumentForm.get('phdDegreeDocumentType')?.value, this.SEDocumentForm.get('phdDegreeDocumentRemark')?.value, document['PhdDegree']?.docName);
    }
    this.setJson(document['HighSchoolDegree']?.structEngGenId||document['HighSchoolDegree']?.aesRegGenId, document['HighSchoolDegree']?.docType, document['HighSchoolDegree']?.fileDocGenId, document['HighSchoolDegree']?.docVersion, document['HighSchoolDegree']?.docUuid,
      this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.value, this.SEDocumentForm.get('highSchoolDegreeDocumentRemark')?.value, document['HighSchoolDegree']?.docName);
    this.setJson(document['Photograph']?.structEngGenId||document['Photograph']?.aesRegGenId, document['Photograph']?.docType, document['Photograph']?.fileDocGenId, document['Photograph']?.docVersion, document['Photograph']?.docUuid,
      this.SEDocumentForm.get('photographDocumentType')?.value, this.SEDocumentForm.get('PhotographDocumentRemark')?.value, document['Photograph']?.docName);
    this.setJson(document['Experience']?.structEngGenId||document['Experience']?.aesRegGenId, document['Experience']?.docType, document['Experience']?.fileDocGenId, document['Experience']?.docVersion, document['Experience']?.docUuid,
      this.SEDocumentForm.get('experienceDocumentType')?.value, this.SEDocumentForm.get('experienceDocumentRemark')?.value, document['Experience']?.docName);
    this.setJson(document['photoIdProof']?.structEngGenId||document['photoIdProof']?.aesRegGenId, document['photoIdProof']?.docType, document['photoIdProof']?.fileDocGenId, document['photoIdProof']?.docVersion, document['photoIdProof']?.docUuid,
      this.SEDocumentForm.get('photoIdProofDocumentType')?.value, this.SEDocumentForm.get('photoIdProofDocumentRemark')?.value, document['photoIdProof']?.docName);
    if (this.allStoredData?.['seDeatils']?.['earlierRegister'] == 'yes') {
      this.setJson(document['DebarLetter']?.structEngGenId||document['DebarLetter']?.aesRegGenId, document['DebarLetter']?.docType, document['DebarLetter']?.fileDocGenId, document['DebarLetter']?.docVersion, document['DebarLetter']?.docUuid,
        this.SEDocumentForm.get('debarLetterDocumentType')?.value, this.SEDocumentForm.get('debarLetterDocumentRemark')?.value, document['DebarLetter']?.docName);
    }
    if (this.allStoredData?.['seDeatils']?.['dedebarredOrgnisation'] == 'yes') {
      this.setJson(document['RegistrationCertificate']?.structEngGenId||document['RegistrationCertificate']?.aesRegGenId, document['RegistrationCertificate']?.docType, document['RegistrationCertificate']?.fileDocGenId, document['RegistrationCertificate']?.docVersion, document['RegistrationCertificate']?.docUuid,
        this.SEDocumentForm.get('registrationCertificateDocumentType')?.value, this.SEDocumentForm.get('registrationCertificateDocumentRemark')?.value, document['RegistrationCertificate']?.docName);
    }
    if (document['diploma']){
      this.setJson(document['diploma']?.aesRegGenId, document['diploma']?.docType, document['diploma']?.fileDocGenId, document['diploma']?.docVersion, document['diploma']?.docUuid,
        this.SEDocumentForm.get('diplomaType')?.value, this.SEDocumentForm.get('diplomaRemark')?.value, document['diploma']?.docName);
    }
    if (document['councilOfArchitectCertificate']){
      this.setJson(document['councilOfArchitectCertificate']?.aesRegGenId, document['councilOfArchitectCertificate']?.docType, document['councilOfArchitectCertificate']?.fileDocGenId, document['councilOfArchitectCertificate']?.docVersion, document['councilOfArchitectCertificate']?.docUuid,
        this.SEDocumentForm.get('councilOfArchitectDocumentType')?.value, this.SEDocumentForm.get('councilOfArchitectDocumentRemark')?.value, document['councilOfArchitectCertificate']?.docName);
    }
    if (document['renewalEUndertaking']){
      this.setJson(document['renewalEUndertaking']?.structEngGenId || document['renewalEUndertaking']?.aesRegGenId, document['renewalEUndertaking']?.docType, document['renewalEUndertaking']?.fileDocGenId, document['renewalEUndertaking']?.docVersion, document['renewalEUndertaking']?.docUuid,
        this.SEDocumentForm.get('renewalundertakingDocumentType')?.value, this.SEDocumentForm.get('undertakingDocumentRemark')?.value, document['renewalEUndertaking']?.docName);
    }
    if (document['indenminityBond']){
      this.setJson(document['indenminityBond']?.aesRegGenId, document['indenminityBond']?.docType, document['indenminityBond']?.fileDocGenId, document['indenminityBond']?.docVersion, document['indenminityBond']?.docUuid,
        this.SEDocumentForm.get('indeminityDocumentType')?.value, this.SEDocumentForm.get('indeminityDocumentRemark')?.value, document['indenminityBond']?.docName);
    }
    if (document['structuralStabilityCertificateDetails']){
      this.setJson(document['structuralStabilityCertificateDetails']?.aesRegGenId, document['structuralStabilityCertificateDetails']?.docType, document['structuralStabilityCertificateDetails']?.fileDocGenId, document['structuralStabilityCertificateDetails']?.docVersion, document['structuralStabilityCertificateDetails']?.docUuid,
        this.SEDocumentForm.get('structuralStabilityDocumentType')?.value, this.SEDocumentForm.get('structuralStabilityDocumentRemark')?.value, document['structuralStabilityCertificateDetails']?.docName);
    }
    if (document['annualStructuralStabilityCertificate']){
      this.setJson(document['annualStructuralStabilityCertificate']?.aesRegGenId, document['annualStructuralStabilityCertificate']?.docType, document['annualStructuralStabilityCertificate']?.fileDocGenId, document['annualStructuralStabilityCertificate']?.docVersion, document['annualStructuralStabilityCertificate']?.docUuid,
        this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.value, this.SEDocumentForm.get('structuralStabilityDocumentRemark')?.value, document['annualStructuralStabilityCertificate']?.docName);
    }
  }

  setDocument() {
    let document = this.allStoredData?.['Documents'];
    this.setJson(document['Aadhar']?.structEngGenId || document['eadharCard']?.structEngGenId||document['eadhaar']?.aesRegGenId || document['eadharCard']?.aesRegGenId, document['Aadhar']?.docType||document['eadhaar']?.docType || document['eadharCard']?.docType, document['Aadhar']?.fileDocGenId||document['eadhaar']?.fileDocGenId || document['eadharCard']?.fileDocGenId, document['Aadhar']?.docVersion||document['eadhaar']?.docVersion || document['eadharCard']?.docVersion, document['Aadhar']?.docUuid||document['eadhaar']?.docUuid || document['eadharCard']?.docUuid,
      this.SEDocumentForm.get('aadharDocumentType')?.value, this.SEDocumentForm.get('aadharDocumentRemark')?.value, document['Aadhar']?.docName||document['eadhaar']?.docName || document['eadharCard']?.docName);
    this.setJson(document['PanCard']?.structEngGenId || document['panCardFile']?.structEngGenId || document['PanCard']?.aesRegGenId || document['panCardFile']?.aesRegGenId, document['PanCard']?.docType || document['panCardFile']?.docType, document['PanCard']?.fileDocGenId || document['panCardFile']?.fileDocGenId, document['PanCard']?.docVersion || document['panCardFile']?.docVersion, document['PanCard']?.docUuid || document['panCardFile']?.docUuid,
      this.SEDocumentForm.get('panCardDocumentType')?.value, this.SEDocumentForm.get('panCardDocumentRemark')?.value, document['PanCard']?.docName || document['panCardFile']?.docName);
    this.setJson(document['BTech']?.structEngGenId||document['BTech']?.aesRegGenId, document['BTech']?.docType, document['BTech']?.fileDocGenId, document['BTech']?.docVersion, document['BTech']?.docUuid,
      this.SEDocumentForm.get('bTechDocumentType')?.value, this.SEDocumentForm.get('bTechDocumentRemark')?.value, document['BTech']?.docName);
    if (this.allStoredData['Documents']['MTech']) {
      this.setJson(document['MTech']?.structEngGenId||document['MTech']?.aesRegGenId, document['MTech']?.docType, document['MTech']?.fileDocGenId, document['MTech']?.docVersion, document['MTech']?.docUuid,
        this.SEDocumentForm.get('mTechDocumentType')?.value, this.SEDocumentForm.get('mTechDocumentRemark')?.value, document['MTech']?.docName);
    }
    if (this.allStoredData['Documents']['PhdDegree']) {
      this.setJson(document['PhdDegree']?.structEngGenId||document['PhdDegree']?.aesRegGenId, document['PhdDegree']?.docType, document['PhdDegree']?.fileDocGenId, document['PhdDegree']?.docVersion, document['PhdDegree']?.docUuid,
        this.SEDocumentForm.get('phdDegreeDocumentType')?.value, this.SEDocumentForm.get('phdDegreeDocumentRemark')?.value, document['PhdDegree']?.docName);
    }
    this.setJson(document['HighSchoolDegree']?.structEngGenId||document['HighSchoolDegree']?.aesRegGenId, document['HighSchoolDegree']?.docType, document['HighSchoolDegree']?.fileDocGenId, document['HighSchoolDegree']?.docVersion, document['HighSchoolDegree']?.docUuid,
      this.SEDocumentForm.get('highSchoolDegreeDocumentType')?.value, this.SEDocumentForm.get('highSchoolDegreeDocumentRemark')?.value, document['HighSchoolDegree']?.docName);
    this.setJson(document['Photograph']?.structEngGenId||document['Photograph']?.aesRegGenId, document['Photograph']?.docType, document['Photograph']?.fileDocGenId, document['Photograph']?.docVersion, document['Photograph']?.docUuid,
      this.SEDocumentForm.get('photographDocumentType')?.value, this.SEDocumentForm.get('PhotographDocumentRemark')?.value, document['Photograph']?.docName);
    this.setJson(document['Experience']?.structEngGenId||document['Experience']?.aesRegGenId, document['Experience']?.docType, document['Experience']?.fileDocGenId, document['Experience']?.docVersion, document['Experience']?.docUuid,
      this.SEDocumentForm.get('experienceDocumentType')?.value, this.SEDocumentForm.get('experienceDocumentRemark')?.value, document['Experience']?.docName);
    this.setJson(document['photoIdProof']?.structEngGenId||document['photoIdProof']?.aesRegGenId, document['photoIdProof']?.docType, document['photoIdProof']?.fileDocGenId, document['photoIdProof']?.docVersion, document['photoIdProof']?.docUuid,
      this.SEDocumentForm.get('photoIdProofDocumentType')?.value, this.SEDocumentForm.get('photoIdProofDocumentRemark')?.value, document['photoIdProof']?.docName);
    this.setJson(document['Undertaking']?.structEngGenId||document['Undertaking']?.aesRegGenId, document['Undertaking']?.docType, document['Undertaking']?.fileDocGenId, document['Undertaking']?.docVersion, document['Undertaking']?.docUuid,
      this.SEDocumentForm.get('undertakingDocumentType')?.value, this.SEDocumentForm.get('undertakingDocumentRemark')?.value, document['Undertaking']?.docName);
    if (this.allStoredData?.['seDeatils']?.['earlierRegister'] == 'yes') {
      this.setJson(document['DebarLetter']?.structEngGenId||document['DebarLetter']?.aesRegGenId, document['DebarLetter']?.docType, document['DebarLetter']?.fileDocGenId, document['DebarLetter']?.docVersion, document['DebarLetter']?.docUuid,
        this.SEDocumentForm.get('debarLetterDocumentType')?.value, this.SEDocumentForm.get('debarLetterDocumentRemark')?.value, document['DebarLetter']?.docName);
    }
    if (this.allStoredData?.['seDeatils']?.['dedebarredOrgnisation'] == 'yes') {
      this.setJson(document['RegistrationCertificate']?.structEngGenId||document['RegistrationCertificate']?.aesRegGenId, document['RegistrationCertificate']?.docType, document['RegistrationCertificate']?.fileDocGenId, document['RegistrationCertificate']?.docVersion, document['RegistrationCertificate']?.docUuid,
        this.SEDocumentForm.get('registrationCertificateDocumentType')?.value, this.SEDocumentForm.get('registrationCertificateDocumentRemark')?.value, document['RegistrationCertificate']?.docName);
    }
    if (document['diploma']){
      this.setJson(document['diploma']?.aesRegGenId, document['diploma']?.docType, document['diploma']?.fileDocGenId, document['diploma']?.docVersion, document['diploma']?.docUuid,
        this.SEDocumentForm.get('diplomaType')?.value, this.SEDocumentForm.get('diplomaRemark')?.value, document['diploma']?.docName);
    }
    if (document['councilOfArchitectCertificate']){
      this.setJson(document['councilOfArchitectCertificate']?.aesRegGenId, document['councilOfArchitectCertificate']?.docType, document['councilOfArchitectCertificate']?.fileDocGenId, document['councilOfArchitectCertificate']?.docVersion, document['councilOfArchitectCertificate']?.docUuid,
        this.SEDocumentForm.get('councilOfArchitectDocumentType')?.value, this.SEDocumentForm.get('councilOfArchitectDocumentRemark')?.value, document['councilOfArchitectCertificate']?.docName);
    }
    if (document['renewalEUndertaking']){
      this.setJson(document['renewalEUndertaking']?.aesRegGenId, document['renewalEUndertaking']?.docType, document['renewalEUndertaking']?.fileDocGenId, document['renewalEUndertaking']?.docVersion, document['renewalEUndertaking']?.docUuid,
        this.SEDocumentForm.get('undertakingDocumentType')?.value, this.SEDocumentForm.get('councilOfArchitectDocumentRemark')?.value, document['renewalEUndertaking']?.docName);
    }
    if (document['indenminityBond']){
      this.setJson(document['indenminityBond']?.aesRegGenId, document['indenminityBond']?.docType, document['indenminityBond']?.fileDocGenId, document['indenminityBond']?.docVersion, document['indenminityBond']?.docUuid,
        this.SEDocumentForm.get('indeminityDocumentType')?.value, this.SEDocumentForm.get('indeminityDocumentRemark')?.value, document['indenminityBond']?.docName);
    }
    if (document['structuralStabilityCertificateDetails']){
      this.setJson(document['structuralStabilityCertificateDetails']?.aesRegGenId, document['structuralStabilityCertificateDetails']?.docType, document['structuralStabilityCertificateDetails']?.fileDocGenId, document['structuralStabilityCertificateDetails']?.docVersion, document['structuralStabilityCertificateDetails']?.docUuid,
        this.SEDocumentForm.get('structuralStabilityDocumentType')?.value, this.SEDocumentForm.get('structuralStabilityDocumentRemark')?.value, document['structuralStabilityCertificateDetails']?.docName);
    }
    if (document['annualStructuralStabilityCertificate']){
      this.setJson(document['annualStructuralStabilityCertificate']?.aesRegGenId, document['annualStructuralStabilityCertificate']?.docType, document['annualStructuralStabilityCertificate']?.fileDocGenId, document['annualStructuralStabilityCertificate']?.docVersion, document['annualStructuralStabilityCertificate']?.docUuid,
        this.SEDocumentForm.get('annualStructuralStabilityDocumentType')?.value, this.SEDocumentForm.get('structuralStabilityDocumentRemark')?.value, document['annualStructuralStabilityCertificate']?.docName);
    }
  }

  setJson(structEngGenId: any, docType: any, fileDocGenId: any, docVersion: any, docUuid: any, fileDocStatus: any, rejectionRemarks: any, docName: any) {
    if(this.isRegistrationType=='SE'){
      this.seRegConfirmDocument.push({
        "structEngGenId": structEngGenId,
        "docType": docType,
        "fileDocGenId": fileDocGenId,
        "docVersion": docVersion,
        "docUuid": docUuid,
        "fileDocStatus": fileDocStatus,
        "rejectionRemarks": rejectionRemarks,
        "docName": docName
      });
    }else{
      this.seRegConfirmDocument.push({
        "regGenId": structEngGenId,
        "docType": docType,
        "fileDocGenId": fileDocGenId,
        "docVersion": docVersion,
        "docUUID": docUuid,
        "fileDocStatus": fileDocStatus,
        "rejectionRemarks": rejectionRemarks,
        "docName": docName
      })
    }
  }
  workFlowHistorySE(registrationGenId: any) {
    //if(this.user.role.includes('22-97')||this.user.role.includes('22-96')||this.user.role.includes('22-95')||this.user.role.includes('22-94')||this.user.role.includes('22-93')){
      if(this.loginId.startsWith("CA") || this.loginId.startsWith("e") || !this.loginId.startsWith("se")){  
        this.getPaymentDetails(registrationGenId);
      let parms = {
        getRegistrationGenId: registrationGenId
      }
      this.spinerLoader = true;
      this.mcdService.postService(API_PATH.Registration.workFlowHistoryAES, parms).subscribe((res: any) => {
        console.log("**************", res);
        this.workflowDate = res;
        this.spinerLoader = false;
      });
    } else {
      this.getPaymentDetails(registrationGenId);
      let parms = {
        getSERegistrationGenId: registrationGenId
      }
      this.spinerLoader = true;
      this.mcdService.postService(API_PATH.Registration.workFlowHistorySE, parms).subscribe((res: any) => {
        console.log("**************", res);
        this.workflowDate = res;
        this.spinerLoader = false;
      });
    }
  }
  workFlowExtend: boolean = false;
  workFlowExtendable() {
    console.log("event", event)
    this.workFlowExtend = !this.workFlowExtend;
  }
  // POST:http://localhost:8001/se/workflow/reg/view/deptActivity
  deptActivityButton(){
   // if(this.user.role.includes('22-97')||this.user.role.includes('22-96')||this.user.role.includes('22-95')||this.user.role.includes('22-94')||this.user.role.includes('22-93')){
    if(this.loginId.startsWith("CA") || this.loginId.startsWith("e") || !this.loginId.startsWith("se")){
      let params = {
        "deptLoginId": this.user.mcdApplicationUser.loginId,
        "regUserLoginId": this.allStoredData['AES Deatils ']['loginId'],
        "registrationGenId": this.allStoredData['AES Deatils ']['registrationGenId'],
        "regUserName": this.allStoredData['AES Deatils ']['registrationType'],
        "regType": "FRESH"
      }
      let apiUrl = "workflow/reg/view/deptActivity";
      this.registrationService.postSERegReferBack(apiUrl, params).subscribe((res: any) => {
        if (res) {
          this.deptActivityData = res;
        }
      })
    } 
    
    else {
      let parms = {
        "deptLoginId": this.user.mcdApplicationUser.loginId,
        "seRegUserLoginId": this.allStoredData['seDeatils']['loginId'],
        "seRegistrationGenId": this.allStoredData['seDeatils']['structuralEngineerRegistrationGenId'],
        "regUserName": this.allStoredData['seDeatils']['professionalCategory'],
        "regType": (!this.isRenewal) ? "FRESH" : "RENEWAL"
      }
      let apiUrl = "se/workflow/reg/view/deptActivity";
      this.registrationService.postSERegReferBack(apiUrl, parms).subscribe((res: any) => {
        if (res) {
          this.deptActivityData = res;
        }
      })
    }
  }
  getPaymentDetails(structEngGenId:any){
    this.spinerLoader = true;
    let Json = {}
    let url:any
    if(this.isRegistrationType == 'SE'){
     Json={
      "structEngGenId":structEngGenId
    }
    url = API_PATH.Registration.paymentDetails
  }
  else{
    Json={
      "aesRegGenId":structEngGenId
    }
    url = API_PATH.Registration.paymentASEDetails
  }
  
    this.mcdService.getService(url, Json).subscribe((res: any) => {
      console.log("**************", res);
      this.dataSource = res['data'];
      this.spinerLoader = false;
    });
  }
  isDocument:boolean=true;
  onChangeDocument(){
     if((this.SEDocumentForm.value['aadharDocumentType']=='M')||(this.SEDocumentForm.value['panCardDocumentType']=='M')||(this.SEDocumentForm.value['bTechDocumentType']=='M')||
     (this.SEDocumentForm.value['mTechDocumentType']=='M')||(this.SEDocumentForm.value['phdDegreeDocumentType']=='M')||(this.SEDocumentForm.value['highSchoolDegreeDocumentType']=='M')||
     (this.SEDocumentForm.value['photographDocumentType']=='M')||(this.SEDocumentForm.value['experienceDocumentType']=='M')||(this.SEDocumentForm.value['photoIdProofDocumentType']=='M')||
     (this.SEDocumentForm.value['undertakingDocumentType']=='M')||(this.SEDocumentForm.value['registrationCertificateDocumentType']=='M')||(this.SEDocumentForm.value['debarLetterDocumentType']=='M') || (this.SEDocumentForm.value['indeminityDocumentType']=='M') || 
     (this.SEDocumentForm.value['annualStructuralStabilityDocumentType']=='M') || (this.SEDocumentForm.value['structuralStabilityDocumentType']=='M') ||  (this.SEDocumentForm.value['councilOfArchitectDocumentType']=='M' ) || (this.SEDocumentForm.value['renewalaadharDocumentType']=='M')||(this.SEDocumentForm.value['renewalpanCardDocumentType']=='M')||(this.SEDocumentForm.value['renewalundertakingDocumentType']=='M')){
      this.isDocument=false;
     }else{
      this.isDocument=true;
     }
  }
  isReferBackDocument:boolean= true;
  onChangeReferBackDocument(){
    if((this.SEDocumentForm.value['aadharDocumentType']=='V') && (this.SEDocumentForm.value['panCardDocumentType']=='V')&&(this.SEDocumentForm.value['bTechDocumentType']=='V')&&
    (this.SEDocumentForm.value['mTechDocumentType']=='V')&&(this.SEDocumentForm.value['phdDegreeDocumentType']=='V')&&(this.SEDocumentForm.value['highSchoolDegreeDocumentType']=='V')&&
    (this.SEDocumentForm.value['photographDocumentType']=='V') && (this.SEDocumentForm.value['experienceDocumentType']=='V')&&(this.SEDocumentForm.value['photoIdProofDocumentType']=='V')&&
    (this.SEDocumentForm.value['undertakingDocumentType']=='V') && (this.SEDocumentForm.value['registrationCertificateDocumentType']=='V')&&(this.SEDocumentForm.value['debarLetterDocumentType']=='V')){
     this.isReferBackDocument=false;
    }else{
     this.isReferBackDocument=true;
    }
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
  this.mcdService.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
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
// <!-- Change -- Aman -- End -->

 ngOnDestroy(){
  this.mcdService.disableButton = false
 }
}
