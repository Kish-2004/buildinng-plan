import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { SARALJSON } from 'src/app/CONSTANTS/cosntant';

@Component({
  selector: 'app-owner-common',
  templateUrl: './owner-common.component.html',
  styleUrls: ['./owner-common.component.scss']
})
export class OwnerCommonComponent {
  selectedIndex: number = 0;
  archiectDetailsForm!: FormGroup;
  loginId: any;
  maxDob: Date;
  minDob: Date;
  apiConstant = API_PATH;
  architectureDetailsModel!: FormGroup;
  ALLDATASTORE: any = SARALJSON;
  docFileCount: number = 0;
  userIdProf: any;
  salutation: any = ['Mr.', 'Ms.', 'Miss.', 'M/S.', 'Mrs.'];
  OWNER_TYPES: any = {
    "individualOwner": false,
    "privateCompony": false,
    "partnership": false,
    "otherOwner": false,
  };
  runtimeVariables: { [key: number]: any } = {};
  runtimeVariablesPvt: { [key: number]: any } = {};
  runtimeVariablesPartner: { [key: number]: any } = {};
  runtimeVariablesOther: { [key: number]: any } = {};
  alertMessage: any;
  formType: any;
  spinerLoader: boolean = false;
  count: number = 0;
  // Store document previews
  docPreviews: { [key: string]: string } = {};

  constructor(
    private fb: FormBuilder,
    private service: McdService,
    private router: Router,
    private route: ActivatedRoute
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
    this.route.params.subscribe(params => {
      this.formType = params['formType'];
    });
  }

  ngOnInit() {
    this.buildArchitectDetailsForm();
    this.buildArchitectureDetailsModel();
    this.getArchitectList();
  }

  getArchitectList() {
    this.spinerLoader = true;
    this.service.getServe(API_PATH.propertyOwner.getArchitect).subscribe((res: any) => {
      if (res) {
        this.spinerLoader = false;
        this.clubbedProfiles = res.data;
        this.filteredArchitect = this.clubbedProfiles.slice();
      }
    }, (error) => {
      this.spinerLoader = true;
    });
  }

  newIndivisualOwnerNew() {
    return this.fb.group({
      ownerType: ['individualOwner'],
      photoId: ["photoId"],
      ownerName: ['', [Validators.required, Validators.maxLength(200)]],
      address: ['', [Validators.required, Validators.maxLength(500)]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: [null],
      mobileNum: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      salutation: ['', [Validators.required]],
      emailId: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      }),
      propertyOwnership: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docUUID: [''],
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      })])
    });
  }

  newPvtCompany(): FormGroup {
    return this.fb.group({
      ownerType: ["Private Owner"],
      salutation: ['', [Validators.required, Validators.maxLength(200)]],
      ownerName: ['', [Validators.required, Validators.maxLength(200)]],
      companyName: ['', [Validators.required, Validators.maxLength(200)]],
      salutation1: ['', [Validators.required, Validators.maxLength(300)]],
      directorName: ['', [Validators.required, Validators.maxLength(200)]],
      signatureAuthorityName: ['', [Validators.required, Validators.maxLength(3000)]],
      address: ['', [Validators.required, Validators.maxLength(500)]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: [null],
      mobileNum: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      emailId: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      directorsFileId: "directorsFileId",
      directorsFileName: "directorsFileName",
      signatureAuthorityFileId: "signatureAuthorityFileId",
      signatureAuthorityFileName: "signatureAuthorityFileName",
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      })]),
      propertyOwnership: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docUUID: [''],
      }),
      signatoryFile: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      })
    });
  }

  newPartnershipProperty(data: any): FormGroup {
    return this.fb.group({
      ownerType: [data],
      ownerName: ['', [Validators.required, Validators.maxLength(200)]],
      address: ['', [Validators.required, Validators.maxLength(500)]],
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      landLineNum: [null],
      mobileNum: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      emailId: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      alternateEmailId: ['', [Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      photoUploadDetails: this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      }),
      propertyOwnership: this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docUUID: [''],
      }),
      photoProoffileDoc: this.fb.array([this.fb.group({
        type: ['', [Validators.required]],
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docUUID: ['', [Validators.required]],
      })])
    });
  }

  submitArchitectureDetailsModel() {
    if (Object.keys(this.architectureDetailsModel.value).length === 0) {
      alert("Please check any checkbox");
      return;
    }
    this.ALLDATASTORE.architectureDetailsModel = this.architectureDetailsModel.value;

    if (!this.ALLDATASTORE.architectureDetailsModel["individualOwner"]) {
      console.log("individualOwner not present");
      this.ALLDATASTORE.architectureDetailsModel["individualOwner"] = [];
    }
    if (!this.ALLDATASTORE.architectureDetailsModel["privateCompony"]) {
      console.log("privateCompony not present");
      this.ALLDATASTORE.architectureDetailsModel["privateCompony"] = [];
    }
    if (!this.ALLDATASTORE.architectureDetailsModel["partnership"]) {
      console.log("partnership not present");
      this.ALLDATASTORE.architectureDetailsModel["partnership"] = [];
    }
    if (!this.ALLDATASTORE.architectureDetailsModel["otherOwner"]) {
      console.log("otherOwner not present");
      this.ALLDATASTORE.architectureDetailsModel["otherOwner"] = [];
    }
    if (this.architectureDetailsModel.invalid) {
      console.log("this.architectureDetailsModel.value",this.architectureDetailsModel.value);
      alert("Please fill all required fields correctly");
      return;
    }
    this.selectedIndex += 1;
  }

  buildArchitectDetailsForm() {
    this.archiectDetailsForm = this.fb.group({
      architectNo: ['', [Validators.required]],
      nameArchitect: ['', [Validators.required]],
      COARegistrationNo: ['', [Validators.required]],
      mobileNumberArchitect: [''],
      landLineNo: [''],
      emailIdArchitect: ['', [Validators.required]],
      alternateEmail: [''],
      address: [''],
      regValidMonth: [''],
      regValidYear: [''],
      validation: ['', [Validators.required]]
    });
  }

  clubbedProfiles: any = [];
  filteredArchitect: any;
  archLicenseNo: any;
  architectDetail(licenceNo: any) {
    let requestData: any = '?licenceNo=' + licenceNo.value[0];
    this.archLicenseNo = licenceNo.value[0];
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data;
        console.log("res.data[0]", res.data);
        this.archiectDetailsForm.patchValue({
          nameArchitect: (data.firstName + ((data.middleName) ? " " + data.middleName + " " : " ") + data.lastName),
          COARegistrationNo: licenceNo.value[0],
          mobileNumberArchitect: Number(data.mobileNo) || 0,
          landLineNo: Number(data.landlineNo) || "NA",
          emailIdArchitect: data.email || "NA",
          alternateEmail: data.alternateEmail || "NA",
          address: data.address || "NA",
          validation: (data.validMonth + "/" + data.validYear) || "NA",
          regValidMonth: data.validMonth || "NA",
          regValidYear: data.validYear || "NA",
        });
      }
    });
  }

  previousStep() {
    this.selectedIndex -= 1;
  }

  archiectDetailSubmit() {
    if (this.archiectDetailsForm.invalid) {
      return;
    } else {
      this.saveOwnerDetailsForm();
    }
  }

  setLicenseAndOwnerLoginId() {
    if (this.ALLDATASTORE.architectureDetailsModel["individualOwner"].length > 0) {
      this.architectureDetailsModel.value.individualOwner[0]['ownerCheck'] = 'P';
      this.architectureDetailsModel.value.individualOwner.map((item: any) => {
        item['created_by'] = this.loginId;
        item['updated_by'] = this.archLicenseNo;
      });
    } else if (this.ALLDATASTORE.architectureDetailsModel["partnership"].length > 0) {
      this.architectureDetailsModel.value.partnership[0]['ownerCheck'] = 'P';
      this.architectureDetailsModel.value.partnership.map((item: any) => {
        item['created_by'] = this.loginId;
        item['updated_by'] = this.archLicenseNo;
      });
    } else if (this.ALLDATASTORE.architectureDetailsModel["privateCompony"].length > 0) {
      this.architectureDetailsModel.value.privateCompony[0]['ownerCheck'] = 'P';
      this.architectureDetailsModel.value.privateCompony.map((item: any) => {
        item['created_by'] = this.loginId;
        item['updated_by'] = this.archLicenseNo;
      });
    } else if (this.ALLDATASTORE.architectureDetailsModel["otherOwner"].length > 0) {
      this.architectureDetailsModel.value.otherOwner[0]['ownerCheck'] = 'P';
      this.architectureDetailsModel.value.otherOwner.map((item: any) => {
        item['created_by'] = this.loginId;
        item['updated_by'] = this.archLicenseNo;
      });
    }
  }

  saveOwnerDetailsForm() {
    let obj = {};
    let individualOwner = [];
    this.setLicenseAndOwnerLoginId();
    if (this.ALLDATASTORE.architectureDetailsModel["individualOwner"].length > 0) {
      individualOwner = this.architectureDetailsModel.value.individualOwner;
      obj = {
        individualOwner: individualOwner
      };
    } else if (this.ALLDATASTORE.architectureDetailsModel["privateCompony"].length > 0) {
      obj = {
        privateCompany: this.architectureDetailsModel.value.privateCompony
      };
    } else if (this.ALLDATASTORE.architectureDetailsModel["partnership"].length > 0) {
      obj = {
        partnership: this.architectureDetailsModel.value.partnership
      };
    } else if (this.ALLDATASTORE.architectureDetailsModel["otherOwner"].length > 0) {
      obj = {
        otherOwner: this.architectureDetailsModel.value.otherOwner
      };
    }
    console.log("save individual owner details", individualOwner);
    this.service.postService(this.apiConstant.propertyOwner.saveOwnerFormRequest, obj).subscribe((res: any) => {
      console.log("res-------------------------------------->", res);
      this.router.navigate(['main/owner-registration/dashboard/common-dashboard']);
    });
  }

  buildArchitectureDetailsModel() {
    this.architectureDetailsModel = this.fb.group({
      // individualOwner: this.fb.array([this.newIndivisualOwnerNew()]),
      // privateCompany: this.fb.array([this.newPvtCompany()]),
      // partnership: this.fb.array([this.newPartnershipProperty('partnership')]),
      // otherOwner: this.fb.array([this.newPartnershipProperty('otherOwner')])
    });
  }

  toggleOwners(ownerType: string) {
    this.docFileCount = 0;
    this.userIdProf = this.generateUserIdProf();
    this.OWNER_TYPES[ownerType] = !this.OWNER_TYPES[ownerType];
    if (!this.OWNER_TYPES[ownerType]) {
      this.architectureDetailsModel.removeControl(ownerType);
      return;
    }
    if (ownerType === 'individualOwner') {
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newIndivisualOwnerNew()]));
      console.log("arch detail model-------------------->", this.architectureDetailsModel);
      this.viewRegisteredUser(this.loginId);
    } else if (ownerType === 'privateCompony') {
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPvtCompany()]));
    } else if (ownerType === 'partnership') {
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPartnershipProperty(ownerType)]));
    } else {
      this.architectureDetailsModel.addControl(ownerType, this.fb.array([this.newPartnershipProperty(ownerType)]));
    }
    return;
  }

  allStoredData: any;
  viewRegisteredUser(loginId: any) {
    let url = '?loginId=' + loginId;
    this.service.viewOwnerRegisterData(url).subscribe((res: any) => {
      console.log("viewRegisteredUser", res);
      setTimeout(() => {
        this.spinerLoader = false;
      }, 1000);
      this.allStoredData = res['data'];
      this.setOwnerDetail(this.allStoredData?.cmnOwnwerPersonalDetails, 0, this.allStoredData?.officialAddress);
    });
  }

  get individualOwner(): FormArray {
    return this.architectureDetailsModel.get('individualOwner') as FormArray;
  }

  setOwnerDetail(data: any, index: any, address: any) {
    console.log("individual owner", this.architectureDetailsModel.controls['individualOwner']);
    const individualOwnerGroup = this.individualOwner.at(index) as FormGroup;
    individualOwnerGroup.get('ownerName')?.setValue(data['firstName'] + " " + data['middleName'] + " " + data['lastName']);
    individualOwnerGroup.get('salutation')?.setValue(data['salution']);
    individualOwnerGroup.get('address')?.setValue(address['address1'] + " " + address['address2']);
    individualOwnerGroup.get('pinCode')?.setValue(address['pin']);
    individualOwnerGroup.get('landLineNum')?.setValue(data['landlineNumber']);
    individualOwnerGroup.get('mobileNum')?.setValue(data['mobileNumber']);
    individualOwnerGroup.get('emailId')?.setValue(data['emailId']);
    individualOwnerGroup.get('alternateEmailId')?.setValue(data['alternateEmailId']);
  }

  removeArrList(arrList: string, parentIndex: number) {
    ((this.architectureDetailsModel?.get([arrList])) as FormArray).removeAt(parentIndex);
  }

  getArchitectureDetailsForm(arrList: string) {
    return (this.architectureDetailsModel?.get([arrList])) as FormArray;
  }

  addArrList(arrList: string) {
    this.docFileCount = 0;
    this.userIdProf = this.generateUserIdProf();
    this.count++;
    if (arrList == "partnership") {
      ((this.architectureDetailsModel?.get([arrList])) as FormArray).push(this.newPartnershipProperty(arrList));
      return;
    }
    if (arrList == 'privateCompony') {
      ((this.architectureDetailsModel?.get([arrList])) as FormArray).push(this.newPvtCompany());
      return;
    }
    if (arrList == 'individualOwner') {
      ((this.architectureDetailsModel?.get([arrList])) as FormArray).push(this.newIndivisualOwnerNew());
      return;
    }
    ((this.architectureDetailsModel?.get([arrList])) as FormArray).push(this.newPartnershipProperty(arrList));
    return;
  }

  generateUserIdProf(): any {
    return [
      { key: 'Aadhar Card', value: 'adhaar', isDisabled: false },
      { key: 'Voter ID Card', value: 'voter', isDisabled: false },
      { key: 'Passport', value: 'passport', isDisabled: false },
      { key: 'Driving Licence', value: 'dl', isDisabled: false },
    ];
  }

  public disabledDropdownItems: string[] = [];
  getPhotoProoffileDoc(parentIndex: number, arrList: string) {
    return ((this.architectureDetailsModel?.get([arrList])) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray;
  }

  isDisabledOwner: boolean = false;
  getIDProfArray(event: any, parentIndex: any, childIndex: any) {
    this.disabledOption(parentIndex);
  }

  disabledOption(parentIndex: any) {
    let disabledOptArray: any = [];
    const idProof = this.architectureDetailsModel.getRawValue().individualOwner[parentIndex].photoProoffileDoc;
    idProof.filter((item: any) => {
      disabledOptArray.push(item.type);
      return item;
    });
    const variableName = parentIndex;
    this.runtimeVariables[variableName] = disabledOptArray;
    console.log(JSON.stringify(this.runtimeVariables));
  }

  checkFileType(event: any, extensions = ['pdf', 'PDF', 'jpeg', 'jpg', 'png']) {
    var fileData = event.target.files[0];
    if (!fileData) return false;
    var ext = fileData.name.split('.').slice(-1)[0];
    if (!extensions.includes(ext)) {
      alert('File type is incorrect. Allowed types: pdf, jpeg, jpg, png');
      return false;
    }
    if (fileData.size > 15728640) {
      alert('File Size must be below 15MB.');
      return false;
    }
    return true;
  }

  uploadPhoto(event: any, arrList: string, parentIndex: number, att: string) {
    if (!this.checkFileType(event)) {
      event.target.value = "";
      (this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get([att])?.patchValue({
        "docFileName": "",
        "docContentType": "",
        "docByteStream": "",
        "docName": ''
      });
      this.docPreviews[`${arrList}_${parentIndex}_${att}`] = '';
      return;
    }
    var fileData = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (event: any) => {
      this.docPreviews[`${arrList}_${parentIndex}_${att}`] = event.target.result;
      let jsonData = {
        docName: fileData.name.split(".")[0],
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
      };
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        console.log("responseData======", res);
        (this.architectureDetailsModel.get([arrList]) as FormArray)?.at(parentIndex).get([att])?.patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          "docName": res.data.docName,
        });
        console.log("form", this.architectureDetailsModel.getRawValue());
      }, (error: any) => {
        console.error("your file is not upload:", error);
      });
    };
  }

  deletePhoto(arrList: string, parentIndex: number, att: string) {
    (this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get([att])?.patchValue({
      "docFileName": "",
      "docContentType": "",
      "docByteStream": "",
      "docName": "",
      "docUUID": ""
    });
    this.docPreviews[`${arrList}_${parentIndex}_${att}`] = '';
  }

  uploadFilePics(event: any, parentIndex: number, childIndex: number, arrList: string) {
    if (!this.checkFileType(event)) {
      event.target.value = "";
      ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
        "docFileName": "",
        "docContentType": "",
        "docByteStream": "",
        "docName": ""
      });
      this.docPreviews[`${arrList}_${parentIndex}_photoProoffileDoc_${childIndex}`] = '';
      return;
    }
    var fileData = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (event: any) => {
      this.docPreviews[`${arrList}_${parentIndex}_photoProoffileDoc_${childIndex}`] = event.target.result;
      let jsonData = {
        docName: fileData.name.split(".")[0],
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
        docByteStream: event.target.result.split(',')[1],
      };
      this.service.postService(this.apiConstant.reviseSanction.reviseDownloadData, jsonData).subscribe((res: any) => {
        ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
          "docFileName": res.data.docFileName,
          "docContentType": res.data.docContentType,
          "docUUID": res.data.docUUID,
          docName: res.data.docName,
        });
      });
      console.log("in onload function", (this.architectureDetailsModel.value));
    };
  }

  deleteFilePics(parentIndex: number, childIndex: number, arrList: string) {
    ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
      "docFileName": "",
      "docContentType": "",
      "docByteStream": "",
      "docName": "",
      "docUUID": ""
    });
    this.docPreviews[`${arrList}_${parentIndex}_photoProoffileDoc_${childIndex}`] = '';
  }

  addPhotoProoffileDoc(parentIndex: number, childIndex: number, arrList: string) {
    if (this.docFileCount < 3) {
      this.alertMessage = "";
      if (arrList == "individualOwner") {
        this.disabledOption(parentIndex);
      } else if (arrList == "privateCompony") {
        this.disabledOptionPrivate(parentIndex);
      } else if (arrList == "partnership") {
        this.disabledOptionPartner(parentIndex);
      }
      this.docFileCount++;
      (((this.architectureDetailsModel?.get([arrList])) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray).push(
        this.fb.group({
          type: ['', [Validators.required]],
          file: ['file', [Validators.required]],
          docName: ['', [Validators.required]],
          docContentType: ['', [Validators.required]],
          docFileName: ['', [Validators.required]],
          docByteStream: ['', []],
          docUUID: ['']
        })
      );
    } else {
      this.alertMessage = "You can not add more than 4 options";
    }
  }

  removePhotoProoffileDoc(parentIndex: number, childIndex: number, arrList: string, event?: any) {
    this.docFileCount--;
    (((this.architectureDetailsModel?.get([arrList])) as FormArray)
      .at(parentIndex).get(['photoProoffileDoc']) as FormArray).removeAt(childIndex);
    if (arrList == "individualOwner") {
      this.disabledOption(parentIndex);
    } else if (arrList == "privateCompony") {
      this.disabledOptionPrivate(parentIndex);
    } else if (arrList == "partnership") {
      this.disabledOptionPartner(parentIndex);
    } else if (arrList == "otherOwner") {
      this.disabledOptionOther(parentIndex);
    }
    if (this.docFileCount < 3) {
      this.alertMessage = "";
    }
  }

  disabledOptionOther(parentIndex: any) {
    let disabledOptArray: any = [];
    const idProof = this.architectureDetailsModel.getRawValue().otherOwner[parentIndex].photoProoffileDoc;
    idProof.filter((item: any) => {
      disabledOptArray.push(item.type);
      return item;
    });
    const variableName = parentIndex;
    this.runtimeVariablesOther[variableName] = disabledOptArray;
    console.log(JSON.stringify(this.runtimeVariablesOther));
  }

  getIDProfArrayPrivate(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionPrivate(parentIndex);
  }

  getIDProfArrayPartnership(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionPartner(parentIndex);
  }

  getIDProfArrayOther(event: any, parentIndex: any, childIndex: any) {
    this.disabledOptionOther(parentIndex);
  }

  disabledOptionPrivate(parentIndex: any) {
    let disabledOptArray: any = [];
    const idProof = this.architectureDetailsModel.getRawValue().privateCompony[parentIndex].photoProoffileDoc;
    idProof.filter((item: any) => {
      disabledOptArray.push(item.type);
      return item;
    });
    const variableName = parentIndex;
    this.runtimeVariablesPvt[variableName] = disabledOptArray;
    console.log(JSON.stringify(this.runtimeVariablesPvt));
  }

  disabledOptionPartner(parentIndex: any) {
    let disabledOptArray: any = [];
    const idProof = this.architectureDetailsModel.getRawValue().partnership[parentIndex].photoProoffileDoc;
    idProof.filter((item: any) => {
      disabledOptArray.push(item.type);
      return item;
    });
    const variableName = parentIndex;
    this.runtimeVariablesPartner[variableName] = disabledOptArray;
    console.log(JSON.stringify(this.runtimeVariablesPartner));
  }

  //<!-- Change -- Aman -- Start -->
  viewDocument(arrList: string, parentIndex: number, att: string): void {
    const formArray = this.architectureDetailsModel?.get(arrList) as FormArray;
    const parentGroup = formArray?.at(parentIndex) as FormGroup;
    const control = parentGroup?.get(att) as FormGroup;

    const docUUID = control.get('docUUID')?.value;
    const docContentType = control.get('docContentType')?.value;
    const docFileName = control.get('docFileName')?.value;

    let contentType = 'application/octet-stream';
    switch (docContentType.toLowerCase()) {
      case 'pdf':
        contentType = 'application/pdf';
        break;
      case 'jpeg':
      case 'jpg':
        contentType = 'image/jpeg';
        break;
      case 'png':
        contentType = 'image/png';
        break;
    }

    const request = {
      docContentType: contentType,
      docName: docFileName.split('.')[0],
      docFileName,
      docUUID,
      docId: null
    };

    this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe(
      (res: any) => {
        const byteStream = res?.data?.docByteStream;

        const byteCharacters = atob(byteStream);
        const byteArray = new Uint8Array([...byteCharacters].map(char => char.charCodeAt(0)));

        const fileBlob = new Blob([byteArray], { type: contentType });
        const fileUrl = URL.createObjectURL(fileBlob);
        window.open(fileUrl, '_blank');

        setTimeout(() => URL.revokeObjectURL(fileUrl), 10000);
      },
      (err) => {
        console.error('Error fetching the document: ', err);
        alert('Failed to load document preview.');
      }
    );
  }
  // <!-- Change -- Aman -- End -->

    //<!-- Change -- Aman -- Start -->
    viewDocumentUpdated(parentIndex: number, childIndex: number, arrList: string): void {
  const formArray = this.architectureDetailsModel?.get(arrList) as FormArray;
  const parentGroup = formArray?.at(parentIndex) as FormGroup;
  const nestedArray = parentGroup?.get('photoProoffileDoc') as FormArray;
  const control = nestedArray?.at(childIndex) as FormGroup;

  const docUUID = control.get('docUUID')?.value;
  const docContentType = control.get('docContentType')?.value;
  const docFileName = control.get('docFileName')?.value;

  let contentType = 'application/octet-stream';
  switch (docContentType?.toLowerCase()) {
    case 'pdf':
      contentType = 'application/pdf';
      break;
    case 'jpeg':
    case 'jpg':
      contentType = 'image/jpeg';
      break;
    case 'png':
      contentType = 'image/png';
      break;
  }

  const request = {
    docContentType: contentType,
    docName: docFileName?.split('.')[0],
    docFileName,
    docUUID,
    docId: null
  };

  this.service.getIValue(API_PATH.downloadFromUUID, request).subscribe(
    (res: any) => {
      const byteStream = res?.data?.docByteStream;

      const byteCharacters = atob(byteStream);
      const byteArray = new Uint8Array([...byteCharacters].map(char => char.charCodeAt(0)));

      const fileBlob = new Blob([byteArray], { type: contentType });
      const fileUrl = URL.createObjectURL(fileBlob);
      window.open(fileUrl, '_blank');

      setTimeout(() => URL.revokeObjectURL(fileUrl), 10000);
    },
    (err) => {
      console.error('Error fetching the document: ', err);
      alert('Failed to load document preview.');
    }
  );
}

  // <!-- Change -- Aman -- End -->
}