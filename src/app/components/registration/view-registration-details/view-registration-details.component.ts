import { Component, Output, EventEmitter } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { RegistrationService } from '../registration.service';
import { MatDialog } from '@angular/material/dialog';
import { DsLetterPopupComponent } from '../ds-letter-popup/ds-letter-popup.component';

@Component({
  selector: 'app-view-registration-details',
  templateUrl: './view-registration-details.component.html',
  styleUrls: ['./view-registration-details.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class ViewRegistrationDetailsComponent {
  @Output() getRegistrationStatus: EventEmitter<any> = new EventEmitter();
  spinerLoader: boolean = false;
  loginId: any;
  allStoredData: any;
  showHeaderAndFooter: boolean = false;
  registrationType: any;
  seRegConfirmDocumentForm!: FormGroup;
  fileSizeValidate: boolean = false;
  fileTypeValidate: boolean = false;
  fileNotFound: boolean = false;
  apiConstant = API_PATH;
  workflowDate: any;
  isDisable: boolean = false;
  seRegConfirmDocument: any = [];
  dataSource: any;
  isUserValid: boolean = true;
  isRenewal: boolean = false;
  user = JSON.parse(localStorage.getItem('userData') || "{}");
  isReferBack: boolean = false;
  aadharFileNotFound: boolean = false
  panCardFileNotFound: boolean = false
  graduationFileNotFound: boolean = false
  highschoolFileNotFound: boolean = false
  photographFileNotFound: boolean = false
  experienceFileNotFound: boolean = false
  photoFileNotFound: boolean = false
  undertakingFileNotFound: boolean = false
  diplomaFileNotFound: boolean = false
  councilOfArchitectFileNotFound: boolean = false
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
  validMonth: any;
  downloadButtonTitle: any
  indenminityBondFileNotFound: boolean = false;
  structuralCertDetailsFileNotFound: boolean = false;
  annualStructuralStabilityCertificate: boolean = false;
  renewalEundertakingFileNotFound: boolean = false;
  renewalDs: boolean = false;
  genID: any;

  //Change -- Aman - Start
  viewHistory: boolean = true;
  //Change -- Aman - End
  constructor(private mcdService: McdService, private dialogRef: MatDialog,
    private activatedRoute: ActivatedRoute, private router: Router,
    private fb: FormBuilder, private service: McdService, private registrationService: RegistrationService) {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    let userData: any = localStorage?.getItem('userData');
    // console.log(userData);
    this.loginId = JSON.parse(userData)?.mcdApplicationUser?.biometricId || queryParams.params.user;
    this.isRenewal = (JSON.parse(userData)?.mcdApplicationUser?.isActive == 'R') ? true : false;
    //console.log("loginId",JSON.parse(userData).mcdApplicationUser.biometricId);
    //console.log("Router",this.router.url.includes('user-registration'));
    if (this.router.url.includes('user-registration')) {
      this.showHeaderAndFooter = true
    }
    else {
      this.showHeaderAndFooter = false;
    }
    this.activatedRoute.params.subscribe(params => {
      this.registrationType = params['userType'];
    });


  }

  ngOnInit() {
    //this.loginId = 'se/0823';
    this.viewRegisteredUser(this.loginId)
    this.buildSEDocumentForm();
    this.downloadButtonTitle = (this.registrationType == "SE") ? "Download SE Letter" : ((this.registrationType == "Supervisor") ? "Download Supervisor Letter" : (this.registrationType == "Engineer") ? "Download Engineer Letter" : "Download Architect Letter")



  }


  //API CALL TO SHOW THE Registered User Data
  viewRegisteredUser(loginId: any) {
    this.spinerLoader = true;
    let url = this.registrationType == "SE" ? "?loginId=" + loginId : "?loginID=" + loginId;
    if (this.registrationType == "SE") {
      this.mcdService.viewRegisterUserData(url)
        .subscribe(
          (res: any) => {
            console.log("viewRegisteredUser", res);
            // this.spinerLoader = false;
            setTimeout(() => {
              this.spinerLoader = false;
            }, 1000);
            this.allStoredData = res['data'];
            this.isRenewal = (this.allStoredData['is_active'] == 'R') ? true : false;
            if ((this.allStoredData.seDeatils.obpSeRegistrationStatusId == '143')) {
              this.isDisable = true;
            }

            //Change -- Aman - Start
            if (this.allStoredData.seDeatils.obpSeRegistrationStatusId == null) {
              this.viewHistory = false;
            }
            //Change -- Aman - End
            if (this.allStoredData.seDeatils.obpSeRegistrationStatusId == '11' || this.allStoredData.seDeatils.obpSeRegistrationStatusId == '18') {
              this.renewalDs = true;
              this.getByteStreamByLetter(this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId);
              this.genID = this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId
            }
            this.workFlowHistorySE(this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId);
            this.getPaymentDetails(this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId);
            this.getRegistrationStatus.emit(this.allStoredData.seDeatils.obpSeRegistrationStatusId);
            console.log("allStoredData", this.allStoredData);
            this.buildSEDocumentForm();
            this.seRegConfirmDocForm();
          }
        )
    } else {
      this.mcdService.viewRegisterUserAesData(url)
        .subscribe(
          (res: any) => {
            console.log("viewRegisteredUser", res);
            setTimeout(() => {
              this.spinerLoader = false;
            }, 1000);
            this.allStoredData = res['data'];
            this.validMonth = this.months[this.allStoredData?.['AES Deatils ']?.['validMonth'] - 1]
            if (this.allStoredData?.['AES Deatils '].obpRegistrationStatusId == '129' || this.allStoredData?.['AES Deatils '].obpRegistrationStatusId == '114' || this.allStoredData?.['AES Deatils '].obpRegistrationStatusId == '103') {
              this.isDisable = true;
            }


            //Change -- Aman - Start
            if (this.allStoredData?.['AES Deatils ']?.['obpRegistrationStatusId'] == null) {
              this.viewHistory = false;
            }
            //Change -- Aman - End
            if (this.allStoredData?.['AES Deatils ']?.['obpRegistrationStatusId'] == '11' || this.allStoredData?.['AES Deatils ']?.['obpRegistrationStatusId'] == '18') {
              this.renewalDs = true;
              this.getByteStreamByLetter(this.allStoredData?.['AES Deatils ']['registrationGenId']);
              this.genID = this.allStoredData?.['AES Deatils ']['registrationGenId']
            }
            this.getRegistrationStatus.emit(this.allStoredData?.['AES Deatils ']['obpRegistrationStatusId']);
            this.workFlowHistorySE(this.allStoredData?.['AES Deatils ']['registrationGenId']);
            this.getPaymentDetails(this.allStoredData?.['AES Deatils ']['registrationGenId']);
            this.getRegistrationStatus.emit(this.allStoredData?.['AES Deatils ']?.obpRegistrationStatusId);
            console.log("allStoredData", this.allStoredData);
            this.buildSEDocumentForm();
            this.seRegConfirmDocForm();
          }
        )
    }
  }

  fileName: any;
  docByteStream: any;
  storeLetter: any = '';
  SHOW_DIGITAL_LETTER = false;
  getByteStreamByLetter(genId: any) {
    this.service.getServe(API_PATH.downloadLetter + genId).subscribe((res: any) => {
      this.fileName = res?.docName;
      this.docByteStream = res?.docByteStream;
      this.storeLetter = res
      this.SHOW_DIGITAL_LETTER = true;
      console.log("storeLetter", this.storeLetter)
    })
  }

  downloadFileDocUUIDPdf(name: string, uuid: string, contentType: string) {
    const request = {

      "docContentType": "",
      "docName": "",
      "docByteStream": "",
      "docFileName": "",
      "docUUID": uuid,
      "docId": null

    }
    // alert("")
    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");

      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream
      a.download = `${name}.${contentType}`
      a.click();
    })
  }

  //Aman - Start
  viewDocument(ev: any, uuid: string, contentType: string) {
    ev.preventDefault();
    const request = {
      docContentType: contentType,
      docName: "",
      docByteStream: "",
      docFileName: "",
      docUUID: uuid,
      docId: null
    };

    this.mcdService.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID (view)", res);
      if (res?.data?.docByteStream) {
        // Create a Blob from the base64 string
        const byteCharacters = atob(res.data.docByteStream);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: `application/${contentType}` });

        // Create a URL and open in new tab
        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl, '_blank');

        // Optional: revoke object URL after some time
        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
      } else {
        console.error('Document byte stream not found');
      }
    }, error => {
      console.error('Error fetching document', error);
    });
  }
//Aman -- End 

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
  buildSEDocumentForm() {
    this.seRegConfirmDocumentForm = this.fb.group({})
  }
  seRegConfirmDocForm() {
    if (this.registrationType == "SE") {
      if ((this.allStoredData['Documents']?.['Aadhar']?.['remarks'] == 'M')) {
        // this.seRegConfirmDocumentForm.addControl('aadharNumber', new FormControl('', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^[0-9]+$/)]));
        this.seRegConfirmDocumentForm.addControl('eadharCard', this.documentForm());
      } else {
        // this.seRegConfirmDocumentForm.removeControl('aadharNumber');
        this.seRegConfirmDocumentForm.removeControl('eadharCard');
      }
    } else {
      if ((this.allStoredData['Documents']?.['eadhaar']?.['remarks'] == 'M')) {
        // this.seRegConfirmDocumentForm.addControl('aadharNumber', new FormControl('', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^[0-9]+$/)]));
        this.seRegConfirmDocumentForm.addControl('eadharCard', this.documentForm());
      } else {
        // this.seRegConfirmDocumentForm.removeControl('aadharNumber');
        this.seRegConfirmDocumentForm.removeControl('eadharCard');
      }
      if ((this.allStoredData['Documents']?.['eadharCard'])) {
        if (this.allStoredData['Documents']?.['eadharCard']?.['remarks'] == 'M') {
          // this.seRegConfirmDocumentForm.addControl('aadharNumber', new FormControl('', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^[0-9]+$/)]));
          this.seRegConfirmDocumentForm.addControl('eadharCard', this.documentForm());
        }
        else {
          // this.seRegConfirmDocumentForm.removeControl('aadharNumber');
          this.seRegConfirmDocumentForm.removeControl('eadharCard');
        }
      }
    }
    if (this.allStoredData['Documents']?.['PanCard']?.['remarks'] == 'M') {
      // this.seRegConfirmDocumentForm.addControl('pancard', new FormControl('', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^[0-9]+$/)]));
      this.seRegConfirmDocumentForm.addControl('panCardFile', this.documentForm());
    } else {
      // this.seRegConfirmDocumentForm.removeControl('pancard');
      this.seRegConfirmDocumentForm.removeControl('panCardFile');
    }
    if (this.allStoredData['Documents']?.['panCardFile']) {
      if (this.allStoredData['Documents']?.['panCardFile']?.['remarks'] == 'M') {
        // this.seRegConfirmDocumentForm.addControl('pancard', new FormControl('', [Validators.required, Validators.minLength(12), Validators.maxLength(12), Validators.pattern(/^[0-9]+$/)]));
        this.seRegConfirmDocumentForm.addControl('panCardFile', this.documentForm());
      }
      else {
        // this.seRegConfirmDocumentForm.removeControl('pancard');
        this.seRegConfirmDocumentForm.removeControl('panCardFile');
      }
    }
    if (this.allStoredData['Documents']?.['BTech']?.['remarks'] == 'M') {
      this.seRegConfirmDocumentForm.addControl('degreeCertificate', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('degreeCertificate');
    }
    if (this.allStoredData['Documents']?.['MTech']?.['remarks'] == 'M') {
      this.seRegConfirmDocumentForm.addControl('masterDegree', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('masterDegree');
    }
    // if (this.allStoredData['Documents']?.['photoIdProof']?.['remarks']=='M') {
    //   this.seRegConfirmDocumentForm.addControl('idProof', this.documentForm());
    // } else {
    //   this.seRegConfirmDocumentForm.removeControl('idProof');
    // }
    if (this.allStoredData['Documents']?.['Experience']?.['remarks'] == 'M') {
      this.seRegConfirmDocumentForm.addControl('experienceCertificate', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('experienceCertificate');
    }
    if (this.allStoredData['Documents']?.['HighSchoolDegree']?.['remarks'] == 'M') {
      this.seRegConfirmDocumentForm.addControl('highSchoolCertificate', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('highSchoolCertificate');
    }
    if (this.allStoredData['Documents']?.['Photograph']?.['remarks'] == 'M') {
      this.seRegConfirmDocumentForm.addControl('photograph', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('photograph');
    }
    if (this.allStoredData['Documents']?.['Undertaking']?.['remarks'] == 'M') {
      this.seRegConfirmDocumentForm.addControl('undertaking', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('undertaking');
    }
    if (this.isRenewal) {
      if (this.allStoredData['Documents']?.['structuralStabilityCertificateDetails']?.['remarks'] == 'M') {
        this.seRegConfirmDocumentForm.addControl('structuralStabilityCertificateDetails', this.documentForm());
      } else {
        this.seRegConfirmDocumentForm.removeControl('structuralStabilityCertificateDetails');
      }
      if (this.allStoredData['Documents']?.['indenminityBond']?.['remarks'] == 'M') {
        this.seRegConfirmDocumentForm.addControl('indenminityBond', this.documentForm());
      } else {
        this.seRegConfirmDocumentForm.removeControl('indenminityBond');
      }
      if (this.allStoredData['Documents']?.['annualStructuralStabilityCertificate']?.['remarks'] == 'M') {
        this.seRegConfirmDocumentForm.addControl('annualStructuralStabilityCertificate', this.documentForm());
      } else {
        this.seRegConfirmDocumentForm.removeControl('annualStructuralStabilityCertificate');
      }
      // if (this.allStoredData['Documents']?.['annualStructuralStabilityCertificate']?.['remarks']=='M') {
      //   this.seRegConfirmDocumentForm.addControl('annualStructuralStabilityCertificate', this.documentForm());
      // } else {
      //   this.seRegConfirmDocumentForm.removeControl('annualStructuralStabilityCertificate');
      // }
      if (this.allStoredData['Documents']?.['renewalEUndertaking']?.['remarks'] == 'M') {
        this.seRegConfirmDocumentForm.addControl('renewalEUndertaking', this.documentForm());
      } else {
        this.seRegConfirmDocumentForm.removeControl('renewalEUndertaking');
      }
    }
    if (this.allStoredData['Documents']?.['PhdDegree']?.remarks == 'M') {
      this.seRegConfirmDocumentForm.addControl('PhdDegree', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('PhdDegree');
    }
    if (this.allStoredData['Documents']?.['diploma']?.remarks == 'M') {
      this.seRegConfirmDocumentForm.addControl('diploma', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('diploma');
    }
    if (this.allStoredData?.['Documents']?.['councilOfArchitectCertificate']?.remarks == 'M') {
      this.seRegConfirmDocumentForm.addControl('councilOfArchitectCertificate', this.documentForm());
    } else {
      this.seRegConfirmDocumentForm.removeControl('councilOfArchitectCertificate');
    }
  }
  // CHECK AADHAR EXIST
  checkAadharExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckAadharNumber?aadharNumber=876565456724
    const aAdharNumber = this.seRegConfirmDocumentForm.get('aadharNumber')?.value;
    console.log("Hello", aAdharNumber);
    if (aAdharNumber.length === 12) {
      const linkref = "?aadharNumber=";
      const apiUrl = `${API_PATH.Registration.verifyAadharNumber}${linkref}`;
      this.service.getDataService(apiUrl, aAdharNumber).subscribe((res: any) => {
        console.log("responseData======", res);
        if (res.message.includes("TRUE")) {
          this.seRegConfirmDocumentForm.get('aadharNumber')?.setErrors({ 'AadharExist': true });
        } else {
          this.seRegConfirmDocumentForm.get('aadharNumber')?.setErrors(null);
        }
      });
    }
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
        docUUID: '',
        doctype: ''
      })
      if (formControlNames == "panCardFile") {
        this.panCardFileNotFound = true
      }
      else if (formControlNames == "eadharCard") {
        this.aadharFileNotFound = true
      } else if (formControlNames == "degreeCertificate") {
        this.graduationFileNotFound = true
      } else if (formControlNames == "highSchoolCertificate") {
        this.highschoolFileNotFound = true
      } else if (formControlNames == "photograph") {
        this.photographFileNotFound = true
      } else if (formControlNames == "experienceCertificate") {
        this.experienceFileNotFound = true
      } else if (formControlNames == "idProof") {
        this.photoFileNotFound = true
      } else if (formControlNames == "undertaking") {
        this.undertakingFileNotFound = true
      } else if (formControlNames == "diplomaCertificate") {
        this.diplomaFileNotFound = true;
      } else if (formControlNames == "councilOfArchitectCertificate") {
        this.councilOfArchitectFileNotFound = true;
      }
      else if (formControlNames == "indenminityBond") {
        this.indenminityBondFileNotFound = true
      } else if (formControlNames == "structuralStabilityCertificateDetails") {
        this.structuralCertDetailsFileNotFound = true
      }
      else if (formControlNames == "annualStructuralStabilityCertificate") {
        this.structuralCertDetailsFileNotFound = true
      }
      else if (formControlNames == "renewalEUndertaking") {
        this.renewalEundertakingFileNotFound = true
      }
      return;

    }
    // Checking File Extension is only PDF
    //let extensions = ['pdf', 'PDF'];
    //  let extensions = ['pdf', 'PDF','gif','jpg','jpeg','png'];
    // var ext = fileData.name.split('.').slice(-1)[0];
    let extensions = ['pdf', 'gif', 'jpg', 'jpeg', 'png'];
    let photoExt = ['gif', 'jpg', 'jpeg', 'png'];
    var ext = fileData.name.split('.').pop().toLowerCase();
    if ((fileName == "Photograph") && !(photoExt.includes(ext))) {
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
  documentForm() {
    return (this.registrationType == "Engineer" || this.registrationType == "Supervisor" || this.registrationType == "Architect") ? (this.fb.group({
      docName: ['', [Validators.required]],
      docContentType: ['', [Validators.required]],
      docFileName: ['', [Validators.required]],
      docByteStream: [''],
      docUUID: [''],
      doctype: ['']
    }))
      : (this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: [''],
        docUUID: ['']
      }))
  }
  onInputChange(event: any): void {
    const inputValue = event.target.value.toUpperCase();
    this.seRegConfirmDocumentForm.get('pancard')?.setValue(inputValue);
  }
  // CHECK PAN-CARD EXIST
  checkpanExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckpanNumber?panNumber=BEIPK3418P 
    const panNumber = this.seRegConfirmDocumentForm.get('pancard')?.value;
    if (panNumber.length === 10) {
      const linkref = "?panNumber=";
      const apiUrl = `${API_PATH.Registration.verifyPanNumber}${linkref}`;
      this.service.getDataService(apiUrl, panNumber).subscribe((res: any) => {
        console.log("responseData======", res);
        if (res.message.includes("TRUE")) {
          this.seRegConfirmDocumentForm.get('pancard')?.setErrors({ 'panExists': true });
        } else {
          this.seRegConfirmDocumentForm.get('pancard')?.setErrors(null);
        }
      });
    }
  }

  onReSubmit() {
    if (this.seRegConfirmDocumentForm.invalid) {
      this.fileNotFound = true;
      return
    } else {
      this.seRegConfDocument();
      let parms = (this.registrationType == "SE") ? {
        "structuralEngineerRegistrationGenId": this.allStoredData.seDeatils?.structuralEngineerRegistrationGenId,
        "seRegUserLoginId": this.allStoredData.seDeatils?.loginId,
        "regUserType": this.allStoredData.seDeatils?.professionalCategory,
        "deptLoginId": this.allStoredData.seDeatils?.loginId,
        "seRegConfirmDocument": this.seRegConfirmDocument
      } : {
        "registrationGenId": this.allStoredData?.['AES Deatils ']?.['registrationGenId'],
        "regUserLoginId": this.allStoredData?.['AES Deatils ']?.['loginId'],
        "regUserType": this.allStoredData?.['AES Deatils ']?.['registrationType'],
        "deptLoginId": this.allStoredData?.['AES Deatils ']?.['loginId'],
        "regConfirmDocument": this.seRegConfirmDocument
      }
      //localhost:8001/se/workflow/registration/seRegReferBack  this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
      let apiUrl = (this.registrationType == "SE") ? "se/workflow/registration/seRegReferBack" : "workflow/registration/regReferBack";
      this.registrationService.postSERegReferBack(apiUrl, parms).subscribe((res: any) => {
        if (res.flag == "Record Saved Successfully") {
          this.workflowRegSave();
        }
      })
    }
  }

  seRegConfDocument() {
    if ((this.allStoredData['Documents']?.['Aadhar']) || (this.allStoredData['Documents']?.['eadhaar'])) {
      if ((this.allStoredData['Documents']?.['Aadhar']?.['remarks'] == 'M') || (this.allStoredData['Documents']?.['eadhaar']?.['remarks'] == 'M')) {
        this.seRegConfirmDocument.push({
          "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
          "deptConfirmation": this.allStoredData.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
          "docType": this.seRegConfirmDocumentForm.value.eadharCard['doctype'],
          "fileDocGenId": this.allStoredData.Documents?.Aadhar?.fileDocGenId || this.allStoredData.Documents?.eadhaar?.fileDocGenId,
          "docVersion": this.allStoredData.Documents?.Aadhar?.docVersion || this.allStoredData.Documents?.eadhaar?.docVersion,
          "docUUID": this.seRegConfirmDocumentForm.value.eadharCard['docUUID'],
          "fileName": this.seRegConfirmDocumentForm.value.eadharCard['docFileName'],
          "docName": this.seRegConfirmDocumentForm.value.eadharCard['docName']
        });
      }
    }
    if (this.allStoredData['Documents']['PanCard']) {
      if (this.allStoredData['Documents']['PanCard']['remarks'] == 'M') {
        this.seRegConfirmDocument.push({
          "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
          "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
          "docType": this.seRegConfirmDocumentForm.value.panCardFile['doctype'],
          "fileDocGenId": this.allStoredData.Documents?.PanCard.fileDocGenId,
          "docVersion": this.allStoredData.Documents?.PanCard.docVersion,
          "docUUID": this.seRegConfirmDocumentForm.value.panCardFile['docUUID'],
          "fileName": this.seRegConfirmDocumentForm.value.panCardFile['docFileName'],
          "docName": this.seRegConfirmDocumentForm.value.panCardFile['docName']
        });
      }
    }
    if (this.allStoredData['Documents']['panCardFile']) {
      if (this.allStoredData['Documents']['panCardFile']['remarks'] == 'M') {
        this.seRegConfirmDocument.push({
          "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
          "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
          "docType": this.seRegConfirmDocumentForm.value.panCardFile['doctype'],
          "fileDocGenId": this.allStoredData.Documents?.PanCard.fileDocGenId,
          "docVersion": this.allStoredData.Documents?.PanCard.docVersion,
          "docUUID": this.seRegConfirmDocumentForm.value.panCardFile['docUUID'],
          "fileName": this.seRegConfirmDocumentForm.value.panCardFile['docFileName'],
          "docName": this.seRegConfirmDocumentForm.value.panCardFile['docName']
        });
      }
    }
    if (this.allStoredData['Documents']?.['BTech']?.['remarks'] == 'M') {
      this.seRegConfirmDocument.push({
        "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
        "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
        "docType": this.seRegConfirmDocumentForm.value.degreeCertificate['doctype'],
        "fileDocGenId": this.allStoredData.Documents?.BTech.fileDocGenId,
        "docVersion": this.allStoredData.Documents?.BTech.docVersion,
        "docUUID": this.seRegConfirmDocumentForm.value.degreeCertificate['docUUID'],
        "fileName": this.seRegConfirmDocumentForm.value.degreeCertificate['docFileName'],
        "docName": this.seRegConfirmDocumentForm.value.degreeCertificate['docName']
      });
    }
    // if (this.allStoredData['Documents']['photoIdProof']['remarks']=='M') {
    //   this.seRegConfirmDocument.push({
    //     "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId ||this.allStoredData?.['AES Deatils ']?.registrationGenId,
    //     "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
    //     "docType": this.seRegConfirmDocumentForm.value.idProof['doctype'],
    //     "fileDocGenId": this.allStoredData.Documents?.photoIdProof.fileDocGenId,
    //     "docVersion": this.allStoredData.Documents?.photoIdProof.docVersion,
    //     "docUUID": this.seRegConfirmDocumentForm.value.idProof['docUUID'],
    //     "fileName": this.seRegConfirmDocumentForm.value.idProof['docFileName'],
    //     "docName": this.seRegConfirmDocumentForm.value.idProof['docName']
    //     });
    // } 
    if (this.allStoredData['Documents']['Experience']) {
      if (this.allStoredData['Documents']['Experience']['remarks'] == 'M') {
        this.seRegConfirmDocument.push({
          "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
          "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
          "docType": this.seRegConfirmDocumentForm.value.experienceCertificate['doctype'],
          "fileDocGenId": this.allStoredData.Documents?.Experience.fileDocGenId,
          "docVersion": this.allStoredData.Documents?.Experience.docVersion,
          "docUUID": this.seRegConfirmDocumentForm.value.experienceCertificate['docUUID'],
          "fileName": this.seRegConfirmDocumentForm.value.experienceCertificate['docFileName'],
          "docName": this.seRegConfirmDocumentForm.value.experienceCertificate['docName']
        });
      }
    }
    if (this.allStoredData['Documents']['HighSchoolDegree']['remarks'] == 'M') {
      this.seRegConfirmDocument.push({
        "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
        "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
        "docType": this.seRegConfirmDocumentForm.value.highSchoolCertificate['doctype'],
        "fileDocGenId": this.allStoredData.Documents?.HighSchoolDegree.fileDocGenId,
        "docVersion": this.allStoredData.Documents?.HighSchoolDegree.docVersion,
        "docUUID": this.seRegConfirmDocumentForm.value.highSchoolCertificate['docUUID'],
        "fileName": this.seRegConfirmDocumentForm.value.highSchoolCertificate['docFileName'],
        "docName": this.seRegConfirmDocumentForm.value.highSchoolCertificate['docName']
      });
    }
    if (this.allStoredData['Documents']['Photograph']['remarks'] == 'M') {
      this.seRegConfirmDocument.push({
        "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
        "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
        "docType": this.seRegConfirmDocumentForm.value.photograph['doctype'],
        "fileDocGenId": this.allStoredData.Documents?.Photograph.fileDocGenId,
        "docVersion": this.allStoredData.Documents?.Photograph.docVersion,
        "docUUID": this.seRegConfirmDocumentForm.value.photograph['docUUID'],
        "fileName": this.seRegConfirmDocumentForm.value.photograph['docFileName'],
        "docName": this.seRegConfirmDocumentForm.value.photograph['docName']
      });
    }
    if (!this.isRenewal) {
      if ((this.allStoredData['Documents']?.['eadharCard'])) {
        if ((this.allStoredData['Documents']?.['eadharCard']?.['remarks'] == 'M')) {
          this.seRegConfirmDocument.push({
            "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
            "deptConfirmation": this.allStoredData.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
            "docType": this.seRegConfirmDocumentForm.value.eadharCard['doctype'],
            "fileDocGenId": this.allStoredData.Documents?.Aadhar?.fileDocGenId || this.allStoredData.Documents?.eadhaar?.fileDocGenId,
            "docVersion": this.allStoredData.Documents?.Aadhar?.docVersion || this.allStoredData.Documents?.eadhaar?.docVersion,
            "docUUID": this.seRegConfirmDocumentForm.value.eadharCard['docUUID'],
            "fileName": this.seRegConfirmDocumentForm.value.eadharCard['docFileName'],
            "docName": this.seRegConfirmDocumentForm.value.eadharCard['docName']
          });
        }
      }
      if (this.allStoredData['Documents']['Undertaking']['remarks'] == 'M') {
        this.seRegConfirmDocument.push({
          "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
          "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
          "docType": this.seRegConfirmDocumentForm.value.undertaking['doctype'],
          "fileDocGenId": this.allStoredData.Documents?.Undertaking.fileDocGenId,
          "docVersion": this.allStoredData.Documents?.Undertaking.docVersion,
          "docUUID": this.seRegConfirmDocumentForm.value.undertaking['docUUID'],
          "fileName": this.seRegConfirmDocumentForm.value.undertaking['docFileName'],
          "docName": this.seRegConfirmDocumentForm.value.undertaking['docName']
        });
      }
    }
    if (this.isRenewal) {
      if (this.allStoredData['Documents']['annualStructuralStabilityCertificate']) {
        if (this.allStoredData['Documents']['annualStructuralStabilityCertificate']['remarks'] == 'M') {
          this.seRegConfirmDocument.push({
            "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
            "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
            "docType": this.seRegConfirmDocumentForm.value.annualStructuralStabilityCertificate['doctype'],
            "fileDocGenId": this.allStoredData.Documents?.annualStructuralStabilityCertificate.fileDocGenId,
            "docVersion": this.allStoredData.Documents?.annualStructuralStabilityCertificate.docVersion,
            "docUUID": this.seRegConfirmDocumentForm.value.annualStructuralStabilityCertificate['docUUID'],
            "fileName": this.seRegConfirmDocumentForm.value.annualStructuralStabilityCertificate['docFileName'],
            "docName": this.seRegConfirmDocumentForm.value.annualStructuralStabilityCertificate['docName']
          });
        }
      }
      if (this.allStoredData['Documents']['renewalEUndertaking']['remarks'] == 'M') {
        this.seRegConfirmDocument.push({
          "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
          "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
          "docType": this.seRegConfirmDocumentForm.value.renewalEUndertaking['doctype'],
          "fileDocGenId": this.allStoredData.Documents?.renewalEUndertaking.fileDocGenId,
          "docVersion": this.allStoredData.Documents?.renewalEUndertaking.docVersion,
          "docUUID": this.seRegConfirmDocumentForm.value.renewalEUndertaking['docUUID'],
          "fileName": this.seRegConfirmDocumentForm.value.renewalEUndertaking['docFileName'],
          "docName": this.seRegConfirmDocumentForm.value.renewalEUndertaking['docName']
        });
      }
      if (this.allStoredData['Documents']['structuralStabilityCertificateDetails']) {
        if (this.allStoredData['Documents']['structuralStabilityCertificateDetails']['remarks'] == 'M') {
          this.seRegConfirmDocument.push({
            "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
            "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
            "docType": this.seRegConfirmDocumentForm.value.structuralStabilityCertificateDetails['doctype'],
            "fileDocGenId": this.allStoredData.Documents?.structuralStabilityCertificateDetails.fileDocGenId,
            "docVersion": this.allStoredData.Documents?.structuralStabilityCertificateDetails.docVersion,
            "docUUID": this.seRegConfirmDocumentForm.value.structuralStabilityCertificateDetails['docUUID'],
            "fileName": this.seRegConfirmDocumentForm.value.structuralStabilityCertificateDetails['docFileName'],
            "docName": this.seRegConfirmDocumentForm.value.structuralStabilityCertificateDetails['docName']
          });
        }
      }
      if (this.allStoredData['Documents']['indenminityBond']['remarks'] == 'M') {
        this.seRegConfirmDocument.push({
          "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
          "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
          "docType": this.seRegConfirmDocumentForm.value.indenminityBond['doctype'],
          "fileDocGenId": this.allStoredData.Documents?.indenminityBond.fileDocGenId,
          "docVersion": this.allStoredData.Documents?.indenminityBond.docVersion,
          "docUUID": this.seRegConfirmDocumentForm.value.indenminityBond['docUUID'],
          "fileName": this.seRegConfirmDocumentForm.value.indenminityBond['docFileName'],
          "docName": this.seRegConfirmDocumentForm.value.indenminityBond['docName']
        });
      }
    }
    if (this.allStoredData['Documents']['PhdDegree']?.remarks == 'M') {
      this.seRegConfirmDocument.push({
        "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
        "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
        "docType": this.seRegConfirmDocumentForm.value.PhdDegree['doctype'],
        "fileDocGenId": this.allStoredData.Documents?.PhdDegree.fileDocGenId,
        "docVersion": this.allStoredData.Documents?.PhdDegree.docVersion,
        "docUUID": this.seRegConfirmDocumentForm.value.PhdDegree['docUUID'],
        "fileName": this.seRegConfirmDocumentForm.value.PhdDegree['docFileName'],
        "docName": this.seRegConfirmDocumentForm.value.PhdDegree['docName']
      });
    }
    if (this.allStoredData['Documents']['diploma']?.remarks == 'M') {
      this.seRegConfirmDocument.push({
        "structEngGenId": this.allStoredData['AES Deatils ']?.registrationGenId,
        "deptConfirmation": this.allStoredData?.['AES Deatils ']?.professionalCategory,
        "docType": this.seRegConfirmDocumentForm.value.diploma['doctype'],
        "fileDocGenId": this.allStoredData.Documents?.diploma.fileDocGenId,
        "docVersion": this.allStoredData.Documents?.diploma.docVersion,
        "docUUID": this.seRegConfirmDocumentForm.value.diploma['docUUID'],
        "fileName": this.seRegConfirmDocumentForm.value.diploma['docFileName'],
        "docName": this.seRegConfirmDocumentForm.value.diploma['docName']
      });
    }
    if (this.allStoredData['Documents']['MTech']?.remarks == 'M') {
      this.seRegConfirmDocument.push({
        "structEngGenId": this.allStoredData?.seDeatils?.structuralEngineerRegistrationGenId || this.allStoredData?.['AES Deatils ']?.registrationGenId,
        "deptConfirmation": this.allStoredData?.seDeatils?.professionalCategory || this.allStoredData?.['AES Deatils ']?.professionalCategory,
        "docType": this.seRegConfirmDocumentForm.value.masterDegree['doctype'],
        "fileDocGenId": this.allStoredData.Documents?.MTech.fileDocGenId,
        "docVersion": this.allStoredData.Documents?.MTech.docVersion,
        "docUUID": this.seRegConfirmDocumentForm.value.masterDegree['docUUID'],
        "fileName": this.seRegConfirmDocumentForm.value.masterDegree['docFileName'],
        "docName": this.seRegConfirmDocumentForm.value.masterDegree['docName']
      });
    }
    if (this.allStoredData['Documents']['councilOfArchitectCertificate']?.remarks == 'M') {
      this.seRegConfirmDocument.push({
        "structEngGenId": this.allStoredData?.['AES Deatils ']?.registrationGenId,
        "deptConfirmation": this.allStoredData?.['AES Deatils ']?.professionalCategory,
        "docType": this.seRegConfirmDocumentForm.value.councilOfArchitectCertificate['doctype'],
        "fileDocGenId": this.allStoredData.Documents?.councilOfArchitectCertificate.fileDocGenId,
        "docVersion": this.allStoredData.Documents?.councilOfArchitectCertificate.docVersion,
        "docUUID": this.seRegConfirmDocumentForm.value.councilOfArchitectCertificate['docUUID'],
        "fileName": this.seRegConfirmDocumentForm.value.councilOfArchitectCertificate['docFileName'],
        "docName": this.seRegConfirmDocumentForm.value.councilOfArchitectCertificate['docName']
      });
    }
  }

  workflowRegSave() {
    if (!(this.registrationType == "SE")) {
      let params = {
        "registrationGenId": this.allStoredData?.['AES Deatils ']['registrationGenId'],
        "deptLoginId": this.user?.['mcdApplicationUser']?.['loginId'],
        "regUserName": this.allStoredData?.['AES Deatils ']['registrationType'],
        "regUserLoginId": this.allStoredData?.['AES Deatils ']['loginId'],
        "buttonActivity": "SUBMIT",
        "regType": (!this.isRenewal) ? "FRESH" : "RENEWAL",
        "remark": ""
      }
      let apiUrl = "workflow/registration/save";
      this.registrationService.postSERegReferBack(apiUrl, params).subscribe((res: any) => {
        if (res.flag == "300" || res.flag == "Record Saved Successfully") {
          this.ngOnInit();
        }
      })
    }
    else {
      let parms =
      // {
      //   "seRegistrationGenId" : this.allStoredData.seDeatils?.structuralEngineerRegistrationGenId,
      //   "regUserName" : this.allStoredData.seDeatils?.professionalCategory,
      //   "regType" :(this.allStoredData.seDeatils.requestType=='F')?'FRESH':"",
      //   "seRegUserLoginId" : this.allStoredData.seDeatils?.loginId
      // }
      {
        "seRegistrationGenId": this.allStoredData.seDeatils?.structuralEngineerRegistrationGenId,
        "deptLoginId": this.allStoredData.seDeatils?.loginId,
        "regUserName": this.allStoredData.seDeatils?.professionalCategory,
        "seRegUserLoginId": this.allStoredData.seDeatils?.loginId,
        "buttonActivity": "SUBMIT",
        "regType": !this.isRenewal ? 'FRESH' : "RENEWAL",
        "remark": "submitting by SE after reuploading docs of referback"
      }
      //POST:http://localhost:8001/se/workflow/registration/save
      let apiUrl = "se/workflow/registration/save";
      this.registrationService.postSERegReferBack(apiUrl, parms).subscribe((res: any) => {
        if (res.flag == "300") {
          this.ngOnInit();
        }
      })
    }
  }

  workFlowHistorySE(registrationGenId: any) {
    let parms = (this.registrationType == "SE") ? { getSERegistrationGenId: registrationGenId } : { "getRegistrationGenId": registrationGenId }
    this.spinerLoader = true;
    let url = (this.registrationType == "SE") ? API_PATH.Registration.workFlowHistorySE : API_PATH.Registration.workFlowHistoryAES;
    this.mcdService.postService(url, parms).subscribe((res: any) => {
      console.log("**************", res);
      this.workflowDate = res;
      this.spinerLoader = false;
    });
  }
  workFlowExtend: boolean = false;
  workFlowExtendable() {
    console.log("event", event)
    this.workFlowExtend = !this.workFlowExtend;
  }
  // http://localhost:8091/payment/se/registration/getPaymentDetailBySeGenId?structEngGenId=10031
  getPaymentDetails(structEngGenId: any) {
    this.spinerLoader = true;

    let Json = (this.registrationType == "SE") ? { "structEngGenId": structEngGenId } : { "aesRegGenId": structEngGenId }
    let url = (this.registrationType == "SE") ? API_PATH.Registration.paymentDetails : API_PATH.Registration.paymentASEDetails
    this.mcdService.getService(url, Json).subscribe((res: any) => {
      console.log("**************", res);
      if (res.data) {
        res['data'].map((item: any) => {
          if (item['transactionDtm'] != null) {
            let date = item['transactionDtm'].split('T')

            item['recPayConDtm'] = date[0]
          }
          // else {

          // }

        })
        this.dataSource = res['data'];
        this.spinerLoader = false;
      }
    });
  }
  onRenewal() {
    if (this.registrationType == "SE") {
      this.router.navigate(['main/dashboard/se-registration-dashboard/SE/renewal']);
    } else if (this.registrationType == "Engineer") {
      this.router.navigate(['main/dashboard/engineer-registration-dashboard/Engineer/renewal']);
    } else if (this.registrationType == "Supervisor") {
      this.router.navigate(['main/dashboard/supervisor-registration-dashboard/Supervisor/renewal']);
    } else if (this.registrationType == "Architect") {
      this.router.navigate(['main/dashboard/architecture-registration-dashboard/Architect/renewal']);
    }

  }

  openDSLetterPopup() {
    if (this.dialogRef) {
      let confirmDialog: any = this.dialogRef.open(DsLetterPopupComponent, {
        width: "40%",
        disableClose: true,
        data: {
          id: "view-status",
          title: "Warning",
          genId: this.genID
        }
      });
      confirmDialog.afterClosed().subscribe((result: any) => {
        console.log(result);
      });
    } else {
      console.error("this.dialog is undefined");
    }
  }

}
