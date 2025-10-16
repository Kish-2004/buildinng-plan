import { Component, Input } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-page-one',
  templateUrl: './page-one.component.html',
  styleUrls: [
    './page-one.component.scss',
    '../../../shared-styles/saral-form-one.scss',
    '../../../shared-styles/release.scss',
  ],
})
export class PageOneComponent {
  riskTypeParent: any
  remarkValue = '';
  plinthObservationView: boolean = false
  isDeemdScheduler: any
  REJECT_REASON = [
    { 'check': '1', 'reason': " The complete application form as per amended UBBL duly signed by the applicant and the professionals has not been submitted online " },
    { 'check': '2', 'reason': " The name of the a) Owners b) Address of plot c) Area of plot. Differ in building plan/portal/ownership documents." },
    { 'check': '3', 'reason': " The labor cess from dully filled with the prescribed rates is not attached." },
    { 'check': '4', 'reason': " The Complete chain of ownership documents have not been submitted." },
    { 'check': '5', 'reason': " The ownership documents are not signed with the remark verified from original by the architect and applicant." },
    { 'check': '6', 'reason': " The document showing the size of plot prior to 08-02-2007 in case of regularized unauthorized colonies is not given." },
    { 'check': '7', 'reason': " The document showing the size of plot prior to 08-02-2007 in case of Special Area colonies is not given." },
    { 'check': '8', 'reason': " The document showing the size of plot prior to 08-02-2007 in case of Village Abadi colonies is not given." },
    { 'check': '9', 'reason': " The approved part layout plan / development plan / regularization plan with verification of location of plot and road width by the architect and applicant not attached." },
    { 'check': '10', 'reason': "  The plot/property is amalgamated in contravention of provisions of approved layout plan/development plan/ regularization plan/ applicable regulations of MPD-2021." },
    { 'check': '11', 'reason': "  The plot/property is sub-divided as permitted under notification dated 17.01.2011 but the sub-division has not been incorporated by TP department." },
    { 'check': '12', 'reason': "  The existing road width verified by the architect is less than the approved layout plan and the scope of widening has not been proposed" },
    { 'check': '13', 'reason': "  In case of addition/alteration, the exiting structure is not in conformity with the provisions as per UBBL-2016/MPD." },
    { 'check': '14', 'reason': "  The existing excess structure without sanction of building plan and falling outside the proposal has not been demolished." },
    { 'check': '15', 'reason': "  The proposal is in gross violation of development control norms given in MPD/UBBL and relevant guidelines/policies issued from time to time." },
    { 'check': '16', 'reason': "  The correct status of notification of road is not maintained." },
    { 'check': '17', 'reason': "  The adequate parking space as per MPD /office order issued in this reference." },
    { 'check': '18', 'reason': "  NOC agency has rejected the case/proposal, therefore building plan is being rejected by MCD." },
    { 'check': '19', 'reason': "  Multiple request ids are created by a single user, then the invalid id is being rejected" },
    { 'check': '20', 'reason': "  Other Reason:" },
  ];
  reasons: any = []
  finalList: any = []
  rejectedForm !: FormGroup;
  REJECT = false;
  SUBMIT = false;
  LOADING = true;
  obj: any = {};
  REQ_GEN_ID: any;
  REQ_ID: any;
  USER = JSON.parse(localStorage.getItem('userData') || '{}');
  buttonsObj: any;
  departmentForm !: FormGroup;
  submitForm !: FormGroup;
  referBackForm !: FormGroup;
  deptTable: any;
  internalDepartment: boolean = false;
  assignForm !: FormGroup;
  sanctionForm !: FormGroup;
  releaseForm !: FormGroup;
  reworkForm !: FormGroup;
  reworkRejectionForm !: FormGroup;
  rejectionForm !: FormGroup;
  approveRejectionForm !: FormGroup;
  publishRejectionForm !: FormGroup;
  approveForm !: FormGroup;
  rejectForm !: FormGroup;
  spinerLoader: boolean = false
  commonForm !: FormGroup;
  STATUS: any;
  statusString: any;
  isUserRole: boolean = false
  moduleType: string = ''
  isJEUser: boolean = false
  isDeemedSchedular: boolean = false
  reqGenIDs: any;
  updateAmountUrl:string='../updateFee';
  isCompletionUrl:boolean=false
  // ../completion-updateFee
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) { }
  COMMON_OBJ: any;
  isPlinthStatus: boolean = false;

  ngOnInit(): void {
    console.log("plinthObservationView", this.plinthObservationView)
    console.log("USERss", this.USER.role)
    if (this.USER.role.includes("22-4")
      || this.USER.role.includes("22-6")) {
      this.isUserRole = true;
    } else {
      this.isUserRole = false;
    }
    this.spinerLoader = true;
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqID;
    this.moduleType = queryParams.params.modID
    this.buildCommonForm()
    console.log("queryParams", queryParams.params.modID)
    const reqGenID = queryParams.params.reqGenID;
    this.reqGenIDs = reqGenID
    const requests = {
      "buildingPlanReqDetailGenId": reqGenID
    }


    this.service.postService(API_PATH.getStatus, requests).subscribe((res: any) => {
      this.STATUS = res.statusId;
      this.statusString = res.statusDesc;
      this.isPlinthStatus = this.statusString.includes("Plinth")
      this.isCompletionUrl = this.statusString.includes("Completion" || "completion")
      if(this.isCompletionUrl){
        this.updateAmountUrl='../completion-updateFee'
      }
      console.log("this.statusString", this.statusString.includes("Plinth"))
    })
    this.spinerLoader = false
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    console.log("localStorage", user.role)
    this.isJEUser = user.role.includes("22-3") ? true : false
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.callDept()
    }, 1000);
    this.buildSubmitForm();
    // this.buildSubmitForm();
  }

  plinthObservationViewfun(data: any) {
    // alert("jhkjasdfh")
    if (data && data?.inspectionPhotographList != null || data && data?.remark != null) {
      this.plinthObservationView = data?.inspectionDocumentUUID != null ? true : false
      if (data?.inspectionPhotographList != null) {
        if (data?.inspectionPhotographList[0].fileName == "Photo Attachment Document") {
          this.isDeemedSchedular = true

          this.isDeemdScheduler = data?.inspectionPhotographList[0]
        }
        // alert("hello")
      } else {
        this.isDeemdScheduler = false
        // alert("tata")
      }
      setTimeout(() => {
      }, 500);
    }
    console.log("plinthObservationViewfun", data)
    console.log("isDeemdScheduler", this.isDeemdScheduler)
  }
  getZoneNames(data: any) {
    console.log("riskTypeParent", data);
    //  this.riskTypeParent = data[5]
    //  this.riskType.emit(this.riskTypeParent);
    // alert()
    // this.moduleType = data[6]
    console.log("riskTypeParent--------1122", this.moduleType)
    if (data[5] != null) {
      this.riskTypeParent = data[5];
    }
    // setTimeout(() => {

    //   this.callDept()
    // }, 1000);
  }
  callDept() {
    // console.log("(this.buttonsObj && this.buttonsObj.submit && this.buttonsObj.referBack && this.buttonsObj.reject) || (this.isDeemdScheduler&&this.isDeemdScheduler.fileName == 'Photo Attachment Document')", (this.buttonsObj && this.buttonsObj.submit && this.buttonsObj.referBack && this.buttonsObj.reject) || (this.isDeemdScheduler&&this.isDeemdScheduler.fileName == 'Photo Attachment Document'))
    // console.log("(this.buttonsObj && this.buttonsObj.submit) || (this.isDeemdScheduler&&this.isDeemdScheduler?.fileName == 'Photo Attachment Document')", (this.buttonsObj && this.buttonsObj.submit) || (this.isDeemdScheduler&&this.isDeemdScheduler?.fileName == 'Photo Attachment Document'))
    // console.log("this.isDeemdScheduler?.fileName=='Photo Attachment Document'", this.isDeemdScheduler && this.isDeemdScheduler?.fileName == 'Photo Attachment Document')
    // console.log("this.buttonsObj && this.buttonsObj.submit", this.buttonsObj && this.buttonsObj.submit)
    // console.log(" this.buttonsObj.referBack ", this.buttonsObj && this.buttonsObj.referBack)
    // console.log(" this.buttonsObj.reject", this.buttonsObj && this.buttonsObj.reject)
    // console.log(" this.buttonsObj.reject", this.buttonsObj && this.buttonsObj.reject)
    // (||(this.isDeemdScheduler?.fileName=='Photo Attachment Document')
    this.COMMON_OBJ = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.moduleType
    }
    console.log("collDept", this.COMMON_OBJ.moduleTypeId)
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.moduleType
    }
    console.log("sdfgsdfgsdfg", request.moduleTypeId)
    this.service.postService(API_PATH.DeptActivity, request).subscribe((res) => {
      console.log("API_PATH.DeptActivity==================>", res);

      this.buttonsObj = res
      this.buildRejectedFormGroup();
      if (this.buttonsObj.submitToDepartment) {
        this.buildDepartmentForm()

      }
      if (this.buttonsObj && this.buttonsObj.submit && this.buttonsObj.referBack && this.buttonsObj.reject) {
        this.buildSubmitForm();
        this.buildReferBackForm();
      }
      if (this.isDeemdScheduler && this.isDeemdScheduler.fileName == 'Photo Attachment Document') {
        setTimeout(() => {

          this.buildSubmitForm();
        }, 500);

      }
      if (this.buttonsObj && this.buttonsObj.referBack) {
        this.buildReferBackForm();
      }
      if ((this.buttonsObj && this.buttonsObj.submit)) {
        this.buildSubmitForm();

      }
      if (this.buttonsObj && this.buttonsObj.assign) {
        this.buildAssignForm();
        this.buildSanctionForm();
      }
      if (this.buttonsObj && (this.buttonsObj.releasePlan||this.buttonsObj.ccReleased)) {
        this.buildReleaseForm();
      }
      if (this.buttonsObj && this.buttonsObj.rework) {
        this.buildReworkForm();
      }
      if (this.buttonsObj && this.buttonsObj.reworkRejection) {
        this.buildReworkRejection();
      }
      if (this.buttonsObj && this.buttonsObj.submitRejection) {
        this.buildRejectionForm();
      }
      if (this.buttonsObj && this.buttonsObj.approveRejection) {
        this.buildApproveRejectionForm()
      }
      if (this.buttonsObj && this.buttonsObj.publish) {
        this.buildPublishRejectionForm();
      }
      if (this.buttonsObj && this.buttonsObj.approve) {
        this.buildApproveForm();
      }
      if (this.buttonsObj && this.buttonsObj.reject && this.buttonsObj.dashboardName == 'Internal') {
        this.buildRejectForm()
      }

    })
    this.service.postService(API_PATH.getInternalDept, request).subscribe((res) => {
      console.log("API_PATH.getInternalDept==================>", res);
      this.deptTable = res;
    })
  }

  buildCommonForm() {
    this.commonForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      buttonActivity: ['', [Validators.required]],
      remark: ["", [Validators.required]],

    })
  }

  buildRejectForm() {
    this.rejectForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "Reject",
      internalDeptObservation: ["", [Validators.required]],
      releasePlanDocumentDetails: this.fb.array([
        this.fb.group({
          docName: ["",],
          docContentType: [".pdf"],
          docFileName: ["",],
          docByteStream: ["",],
        })
      ], [Validators.maxLength(2)])
    })
  }
  buildReworkForm() {
    this.reworkForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "Rework",
      remark: ["", [Validators.required]],

    })
  }
  buildReleaseForm() {
    this.releaseForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "Plan Release",
      remark: ["", [Validators.required]],
      releasePlanDocumentDetails: this.fb.array([
        this.addFiles()
      ])
    })
  }
  buildApproveForm() {
    this.approveForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "Approve",
      remark: ["", [Validators.required]],
      releasePlanDocumentDetails: this.fb.array([
        this.fb.group({
          docName: ["",],
          docContentType: [".pdf"],
          docFileName: ["",],
          docByteStream: ["",],
        })
      ])
    })
  }
  buildReworkRejection() {
    this.reworkRejectionForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "Rework Rejection",
      remark: ["", [Validators.required]]
    })
  }
  buildRejectionForm() {
    this.rejectionForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "SUBMIT REJECTION",
      remark: ["", [Validators.required]]
    })
  }
  buildApproveRejectionForm() {
    this.approveRejectionForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "APPROVE REJECTION",
      remark: ["", [Validators.required]]
    })
  }
  buildPublishRejectionForm() {
    this.publishRejectionForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "PUBLISH REJECTION",
      remark: ["", [Validators.required]]

    })
  }
  buildDepartmentForm() {
    this.departmentForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      remark: '',

      internalDeptList: this.fb.array([
        this.fb.group({
          "internalDeptName": "Law",
          observation: ['', [Validators.required]],
          selectedByMcdDept: ['', [Validators.required]],
          docFileName: ['', [Validators.required]],
          docUUID: ['', [Validators.required]],
          
        }),
        this.fb.group({
          "internalDeptName": "Town Planning",
          observation: ['', [Validators.required]],
          selectedByMcdDept: ['', [Validators.required]],
          docFileName: ['', [Validators.required]],
          docUUID: ['', [Validators.required]],
        }),

      ]),
    })
    console.log("this.departmentFormthis.departmentForm", this.departmentForm.value);

  }
  buildRejectedFormGroup() {
    this.rejectedForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "remark": "",
      "buttonActivity": "SUBMIT REJECTION",
      "correctionRequiredInDrawingFile": "",
      "roleName": " ",
      rejectIdList: this.fb.array([]),
      otherRejectionRemark: this.fb.control('')
    });
    if (this.buttonsObj.rejectionreasonList) {
      this.rejectedForm.get(['rejectIdList'])?.setValidators([Validators.minLength(1), Validators.required]);
      this.rejectedForm.get(['rejectIdList'])?.updateValueAndValidity()
      console.log("this.buttonsObj.rejectionreasonList", this.buttonsObj.rejectionreasonList)
    }
  }
  buildSubmitForm() {
    this.submitForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.moduleType,
      "buttonActivity": "SUBMIT",
      remark: ["", [Validators.required, Validators.maxLength(1000)]],
      documentsVerified: ["", [Validators.required]],
      demoTest: 'testing'
    });

    if (this.buttonsObj?.dashboardName != 'Department' || this.buttonsObj?.reviwedDepartmentPdf) {

      this.submitForm.patchValue({
        documentsVerified: "yes"
      })
    }
  }

  buildReferBackForm() {
    this.referBackForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "REFER BACK",
      remark: ['', [Validators.required]],
      correctionRequiredInDrawingFile: [''],
      documentRequired: [''],
      otherReason: ['']
    })
  }
  buildAssignForm() {
    this.assignForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "ASSIGN",
      roleName: ["", [Validators.required]],
      remark: ["", [Validators.required]]
    })
  }
  buildSanctionForm() {
    this.sanctionForm = this.fb.group({
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "moduleTypeId": this.moduleType,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "buttonActivity": "SANCTION",
      remark: ["", [Validators.required]],

    })
  }


  submitCommonForm(buttonActivity: string) {
    this.commonForm.patchValue({
      buttonActivity: buttonActivity,
      remark: this.remarkValue
    })
    if (this.reworkForm.invalid) {
      alert("Please add remark")
      return
    }

  }

  submitRework() {
    this.reworkForm.patchValue({
      remark: this.remarkValue
    })
    if (this.reworkForm.value.remark.length <= 0) {
      alert("Please enter remark")
      return
    } else {
      this.spinerLoader = true
      console.log("this.reworkForm.value", this.reworkForm.value)
      this.service.postService(API_PATH.workFlowCaf2, this.reworkForm.value).subscribe((res) => {
        console.log("result in postService---------->", res);
        this.spinerLoader = false
        this.router.navigate(['../success'], {
          relativeTo: this.activatedRoute
        })
      })
    }
  }
  submitSubmission() {
    console.log(this.statusString)
    if (this.statusString.includes("Plinth")) {
      this.submitForm.patchValue({ documentsVerified: 'yes' });
      console.log(this.submitForm.value)
    } else {
      if (this.submitForm.value.documentsVerified == "") {
        alert("Review departmental PDF check is mendetory")
        return
      }
    }
    if (this.submitForm.value.remark.length <= 0) {
      alert("Please enter remark")
      return
    }
    else {
      this.spinerLoader = true
      console.log("-------------------------", this.submitForm.value);
      this.service.postService(API_PATH.workFlowCaf2, this.submitForm.value).subscribe((res: any) => {
        console.log("submitSubmission=>>>>>>", res);
        this.spinerLoader = false
        this.router.navigate(['../success'], { relativeTo: this.activatedRoute })

      })
    }
  }
  handleRejection() {
    if (this.buttonsObj.showRejectReason) {
      this.REJECT = true;
      return
    }
    this.submitRejection()
  }
  uploadOtherDocs(event: any, index: number) {
    var control: any;
    if (this.releaseForm) {
      control = (this.releaseForm.get(['releasePlanDocumentDetails']) as FormArray).at(index);
    } else {

      control = (this.approveForm.get(['releasePlanDocumentDetails']) as FormArray).at(index);
    }
    if (!this.checkFileType(event)) {
      control.patchValue({
        docFileName: "",
        docByteStream: "",
      })
      event.target.value = ""
      return
    }
    let file = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      control.patchValue({
        docByteStream: base64,
        docFileName: file.name,
      });
    };

  }
  addFiles() {
    return this.fb.group({
      docName: ["", [Validators.required]],
      docContentType: [".pdf"],
      docFileName: ["", [Validators.required]],
      docByteStream: ["", [Validators.required]],
    })
  }
  get releasePlanDocumentDetailsDocument(): FormArray {
    if (this.releaseForm) {
      return this.releaseForm.get('releasePlanDocumentDetails') as FormArray

    }
    return this.approveForm.get('releasePlanDocumentDetails') as FormArray

  }

  submitRelease() {
    this.releaseForm.patchValue({
      remark: this.remarkValue
    })
    if (this.remarkValue.length <= 0) {
      alert("Please enter remark")
      return
    } else {
      this.spinerLoader = true
      console.log(this.releaseForm.value);

      this.service.postService(API_PATH.workFlowCaf2, this.releaseForm.value).subscribe((res) => {
        console.log("result in submitRelease---------->", res);
        this.spinerLoader = false
        this.router.navigate(['../success'], {
          relativeTo: this.activatedRoute
        })
      })
    }

  }
  submitApprove() {

    this.approveForm.patchValue({
      remark: this.remarkValue
    })
    if (this.remarkValue.length <= 0) {
      alert("Please enter remark")
      return
    }
    else if (this.approveForm.invalid) {
      return
    }

    console.log(this.remarkValue);
    this.spinerLoader = true
    this.service.postService(API_PATH.workFlowCaf2, this.approveForm.value).subscribe((res) => {
      console.log("result in submitApprove---------->", res);
      this.spinerLoader = false
      this.router.navigate(['../success'], {
        relativeTo: this.activatedRoute
      })
    })
  }

  submitReferBack() {
    this.SUBMIT = true;
    this.referBackForm.patchValue({
      remark: this.remarkValue
    })
    if (this.remarkValue.length <= 0) {
      alert("Please enter Remark ")
      return
    }
    // if (this.referBackForm.invalid) {
    //   alert("please check any checkbox")
    //   return
    // }
    // if (!this.referBackForm.value.correctionRequiredInDrawingFile &&
    //   !this.referBackForm.value.OtherReason && !this.referBackForm.value.documentRequired) {
    //   alert("please check reason checkbox")
    //   return
    // }

    if (!this.referBackForm.value.correctionRequiredInDrawingFile &&
      !this.referBackForm.value.otherReason && !this.referBackForm.value.documentRequired) {
      alert("please check reason checkbox")
      return
    }

    console.log(this.referBackForm.value);
    this.spinerLoader = true

    this.service.postService(API_PATH.workFlowCaf2, this.referBackForm.value).subscribe((res) => {
      console.log("result in submitReferBack---------->", res);
      this.spinerLoader = false
      this.router.navigate(['../success'], {
        relativeTo: this.activatedRoute
      })
    })
  }
  submitInternalRejection() {
    this.rejectForm.patchValue({
      internalDeptObservation: this.remarkValue
    })
    this.rejectForm.patchValue({
      releasePlanDocumentDetails: this.approveForm.get(['releasePlanDocumentDetails'])?.value
    })
    if (this.remarkValue.length <= 0) {
      alert("Please enter remark")
      return
    }
    if (this.rejectForm.invalid) return
    console.log("this.rejectForm.value", this.rejectForm.value);
    this.spinerLoader = true
    this.service.postService(API_PATH.workFlowCaf2, this.rejectForm.value).subscribe((res) => {
      console.log("result in submitInternalRejection---------->", res);
      this.spinerLoader = false
      this.router.navigate(['../success'], {
        relativeTo: this.activatedRoute,
      })
    })
  }

  handleCheck(event: any, index: number) {
    const formArray: FormArray = this.rejectedForm.get(['rejectIdList']) as FormArray;

    if (event.target.checked) {
      formArray.push(new FormControl(index));
    }
    else {
      let i: number = 0;

      formArray.controls.forEach((ctrl: any) => {
        if (ctrl.value == index) {
          formArray.removeAt(i);
          return;
        }

        i++;
      });
    }
    this.finalList = formArray.value;

    if (this.finalList.includes(20)) {
      this.rejectedForm.get(['otherRejectionRemark'])?.setValidators([Validators.required, Validators.maxLength(3000)]);
    } else {
      this.rejectedForm.get(['otherRejectionRemark'])?.reset();
      this.rejectedForm.get(['otherRejectionRemark'])?.clearValidators();
    }
    this.rejectedForm.get(['otherRejectionRemark'])?.updateValueAndValidity()
  }
  cancelRejection() {
    this.REJECT = false
  }
  checkFileType(event: any) {
    var fileData = event.target.files[0];

    if (!fileData) return false;
    if (fileData.type !== 'application/pdf') {
      alert("Incorrect file type.");
      return false;
    }
    if (fileData.size > 15728640) {
      alert("Please check the size your file under of 15MB");
      return false;
    }
    return true;
  }

  mcdSelect(event: any, index: number, type:any) {
    console.log(event.value)
    const control = (this.departmentForm.get(['internalDeptList']) as FormArray).at(index)
    if (event.value == 'N') {

      control.reset();
      control.patchValue({
        selectedByMcdDept: event.value,
        internalDeptName: type,
        observation: '',
        docFileName: '',
        docUUID: '',
      })

      control.get(['observation'])?.clearValidators()
      control.get(['observation'])?.updateValueAndValidity();

      control.get(['docFileName'])?.clearValidators()
      control.get(['docFileName'])?.updateValueAndValidity();

      control.get(['docUUID'])?.clearValidators()
      control.get(['docUUID'])?.updateValueAndValidity();
    }

    if (event.value == 'Y') {
      control.reset();
      control.patchValue({
        selectedByMcdDept: event.value,
        internalDeptName: type,
        observation: '',
        docFileName: '',
        docUUID: '',
      })

      control.get(['observation'])?.addValidators([Validators.required])
      control.get(['observation'])?.updateValueAndValidity();

      control.get(['docFileName'])?.addValidators([Validators.required])
      control.get(['docFileName'])?.updateValueAndValidity();

      control.get(['docUUID'])?.addValidators([Validators.required])
      control.get(['docUUID'])?.updateValueAndValidity();
    }
  }

  submitRejection() {
    let otherReasonReplace = this.rejectedForm.value.rejectIdList.indexOf(20)
    // console.log("..........--------",otherReasonReplace)
    if (otherReasonReplace !== -1) {
      this.rejectedForm.value.rejectIdList[otherReasonReplace] = 9999
    }

    this.rejectedForm.patchValue({
      remark: this.remarkValue
    })
    // if(this.remarkValue.length<=0){
    //   alert("Please enter Remarks")
    //   return
    // }

    console.log(this.rejectedForm.value);
    this.spinerLoader = true
    this.service.postService(API_PATH.workFlowCaf2, this.rejectedForm.value).subscribe((res: any) => {
      console.log("submitRejection=>>>>>>", res);
      this.spinerLoader = false
      this.router.navigate(['../success'], { relativeTo: this.activatedRoute })

    })
  }
  uploadAttechedFileDwg(
    event: any,
    index: number,
    inputName: any
  ) {
    if (!this.checkFileType(event)) {
      event.target.value = '';
      (this.departmentForm.get(['internalDeptList']) as FormArray)
        ?.at(index)
        .patchValue({
          docByteStream: '',
          docFileName: ''
        });
      return;
    }
    let file = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {
      this.convertByteStreamToUUID(file, event, index, file.name.split('.')[0], inputName);
      // var base64 = event.target.result.split(',')[1];
      // (this.departmentForm.get(['internalDeptList']) as FormArray)
      //   ?.at(index)
      //   .patchValue({
      //     docByteStream: base64,
      //     docFileName: file.name,
      //   });
    };
  }



  convertByteStreamToUUID(fileData: any, event: any, index: any, docType: any, inputName: any) {
    let jsonData = {
      docName: "",
      docFileName: fileData.name,
      docContentType: fileData.name.split(".")[1],
      docByteStream: event.target.result.split(',')[1],
      buildingPlanReqDetailGenId: this.reqGenIDs
    }
    const formArray = this.departmentForm.get('internalDeptList') as FormArray;
    this.service.postService(API_PATH.Plinth.byteStreamToUuid, jsonData).subscribe(
      (res: any) => {
        console.log("responseData======", res);        
        formArray.at(index).patchValue({
          "docFileName": res.docFileName,
          "docContentType": res.docContentType,
          "docUUID": res.docUUID,
          "doctype": docType
        });
        console.log("testDAteDocStreem", this.departmentForm.value)
      },
      (error) => {
        console.error("API error:", error);
      }
    );
  }
  fileDownload(i: number, formNames: any, data: any) {

    if (data == 'otherPlan') {
      console.log("other file", formNames.value['otherPlan'][i])
      var a = document.createElement('a');
      a.href = `data:application/${'PDF'};base64,` + formNames.value['otherPlan'][i].docByteStream;
      a.download = `${data}`;
      a.click();
    }
    else {
      console.log(formNames)
      var a = document.createElement('a');
      a.href = formNames.value[data];
      a.download = `${data}`;
      a.click();
    }
  }
  // removemoreOtherDocument(data: any) {
  //   this.otherFilesCounter -= 1;
  //   this.otherPlan.removeAt(data);
  // }
  submitToDepartment() {
    // this.departmentForm.patchValue({
    //   remark: this.remarkValue
    // }) 
    // if (this.departmentForm.value.remark.length <= 0) {
    //   alert("Please enter remark")
    // }
    console.log(this.departmentForm.value);



    console.log(this.departmentForm.value, this.departmentForm.valid);

    // if (this.departmentForm.invalid) return;
    if (this.departmentForm.invalid) {
      alert("Please fill required fields")
      return
    };
    this.spinerLoader = true
    this.service.postService(API_PATH.submitToDepartment, this.departmentForm.value).subscribe((res: any) => {
      if (res == true) {
        this.spinerLoader = false
        this.router.navigate(['../success'], { relativeTo: this.activatedRoute })
        // console.log("success")
      }

    })
  }
  submtiSanction() {
    this.sanctionForm.patchValue({
      remark: this.remarkValue
    })
    if (this.sanctionForm.invalid) {
      alert("Please enter Remarks")
      return
    }
    console.log(this.sanctionForm.value);
    this.spinerLoader = true
    this.service.postService(API_PATH.workFlowCaf2, this.sanctionForm.value).subscribe((res) => {
      console.log("result in submtiSanction---------->", res);
      this.spinerLoader = false
      this.router.navigate(['../success'], {
        relativeTo: this.activatedRoute
      })
    })

  }
  submitAssignErrorMsg: boolean = false;
  submitAssign() {
    this.assignForm.patchValue({
      remark: this.remarkValue
    })
    // console.log("-------------------", this.assignForm.value);
    console.log("-------------------", this.assignForm.value.roleName);
    if (this.remarkValue.length <= 0) {
      alert("Please enter remark")
    } else if (this.assignForm.value.roleName == "") {
      alert("Please select assignee")
    } else {
      this.spinerLoader = true
      console.log(this.assignForm.value);
      this.service.postService(API_PATH.workFlowCaf2, this.assignForm.value).subscribe((res) => {
        console.log("result in submitAssign---------->", res);
        this.spinerLoader = false
        this.router.navigate(['../success'], {
          relativeTo: this.activatedRoute
        })
      })
    }
    // if (this.assignForm.invalid) {
    //   // return
    //   this.submitAssignErrorMsg = true;
    //   return
    // }

  }

  submitReworkRejection() {
    this.reworkRejectionForm.patchValue({
      remark: this.remarkValue
    })
    if (this.reworkRejectionForm.invalid) {
      alert("Please enter remark")
      return
    }
    console.log(this.reworkRejectionForm.value);
    this.spinerLoader = true
    this.service.postService(API_PATH.workFlowCaf2, this.reworkRejectionForm.value).subscribe((res: any) => {
      console.log("res", res);
      this.spinerLoader = false
      this.router.navigate(['../success'], { relativeTo: this.activatedRoute })

    })
  }
  submitRejectionForm() {
    // alert()
    this.rejectionForm.patchValue({
      remark: this.remarkValue
    })
    if (this.remarkValue.length <= 0) {
      alert("Please enter remark")
      return
    }
    console.log(this.rejectionForm.value);
    this.spinerLoader = true
    this.service.postService(API_PATH.workFlowCaf2, this.rejectionForm.value).subscribe((res: any) => {
      console.log("res", res);
      this.spinerLoader = false

      this.router.navigate(['../success'], { relativeTo: this.activatedRoute })
    })
  }
  submitApproveRejection() {
    this.approveRejectionForm.patchValue({
      remark: this.remarkValue
    })
    if (this.approveRejectionForm.invalid) {
      alert("Please enter remark")
      return
    }
    this.spinerLoader = true
    console.log(this.approveRejectionForm.value);
    this.service.postService(API_PATH.workFlowCaf2, this.approveRejectionForm.value).subscribe((res: any) => {
      console.log("res", res);
      this.spinerLoader = true
      this.router.navigate(['../success'], { relativeTo: this.activatedRoute })
    })
  }
  submitPublishRejection() {
    this.publishRejectionForm.patchValue({
      remark: this.remarkValue
    })
    if (this.publishRejectionForm.invalid) {
      return
    }
    console.log(this.publishRejectionForm.value);
    this.spinerLoader = true
    this.service.postService(API_PATH.workFlowCaf2, this.publishRejectionForm.value).subscribe((res: any) => {
      console.log("res", res);
      this.spinerLoader = false
      this.router.navigate(['../success'], { relativeTo: this.activatedRoute })
    })
  }

  handelRemarkChange(event: any) {
    this.remarkValue = event.target.value;

  }
}
