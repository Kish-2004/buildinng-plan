import { Component, ChangeDetectorRef } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomValidator } from 'src/app/form/formValidators';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { MatDialog } from '@angular/material/dialog';
import { Location } from '@angular/common'
import { CancelChallanComponent } from '../../../common-components/cancel-challan/cancel-challan.component';
import { imgData } from '../../../../CONSTANTS/paymentConstant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PaymentReceiptBankService } from 'src/app/services/paymentReceiptBank.service';

@Component({
  selector: 'app-refer-back',
  templateUrl: './refer-back.component.html',
  styleUrls: ['./refer-back.component.scss', '../../../../shared-styles/saral-form-one.scss']
})
export class ReferBackComponent {
  REQ_GEN_ID: any;
  REQ_ID: any;
  USER = JSON.parse(localStorage.getItem('userData') || '{}');
  referBackForm!: FormGroup;
  obj: any;
  spinerLoader: boolean = true;
  departmentalForm!: FormGroup;
  GEN_ID = "";
  isBuildingSubtype: string = ''
  isPloatArea: number = 0;
  zoneName: any;
  isNotifiedRoad: any;
  selectConfirm: boolean = true;
  STATUS: any;
  LOADING = true;
  NAME: any = [];
  VALUE: any = [];
  APP_ID: any;
  selectedIndex = 1;
  JWTToken: any;
  dummyForm!: FormGroup;
  FORM_TITLE: any;
  FORM_TYPE = '';
  showPayButton = false;
  challanStatusRes = false;
  showSecondPayment = false;
  userToken: any;
  isAtpUser: boolean = false
  permitFeeDate: any;
  moduleType:string=''
  // payment receipt genrate function
  state: any;
  apiConstant = API_PATH;
  FEE_TYPE = ''
  name = 'Payment Receipt ';
  base64 = '';
  result: any;
  yStart: any;
  getStatusType: any
  getGenID: any;
  request:any;
  buildingTypeId:any;
  buildingSubType:any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private service: McdService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private location: Location,
    private dialogRef: MatDialog,
    private paymentReceiptGen: PaymentReceiptBankService
  ){ 
    activatedRoute.queryParams.subscribe(params=>{
      this.GEN_ID=params['reqGenID'];
    })
  }
  ngOnInit(): void {

    this.FORM_TYPE = this.getFormName()
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    this.USER = user;
    this.APP_ID = user?.mcdApplicationUser?.biometricId;

    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqId;
    console.log("this.REQ_GEN_ID", this.REQ_GEN_ID)
    console.log("this.REQ_ID", this.REQ_ID)

    if(this.FORM_TYPE == 'REJECTION_REAPPLY'){
      this.request = {
        "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
        "loginId": this.USER?.mcdApplicationUser?.biometricId,
        "moduleTypeId": "10"
      }
    }
    else{
      this.request = {
        "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
        "loginId": this.USER?.mcdApplicationUser?.biometricId,
        "moduleTypeId": "4"
      }
    }
    this.buildDepartmentalForm();
    const requests = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.getStatus, requests).subscribe((res: any) => {
      this.STATUS = res.statusId;
      console.log(this.STATUS);
    })

    this.service.getDataService(this.apiConstant.showSaralForm1Gen, '?genId=' + this.GEN_ID).subscribe((res:any) => {
      this.buildingTypeId = res.data.planDetails.buildingType;
      this.buildingSubType = res.data.planDetails.buildingSubTypeId;
    })
    console.log("request.buildingPlanReqDetailGenId", this.request)
    this.secondPayment();
    this.getChallanStatus();
    this.getPayment();
    this.getDepartmentData();
    

    let tokens: any = localStorage.getItem('userData');
    let JWTToken = JSON.parse(tokens)
    this.userToken = JWTToken.jwtToken;

    this.attechmentDocumentForm();

    this.service.postService(API_PATH.DeptActivity, this.request).subscribe((res) => {
      console.log("API_PATH.DeptActivity==================>", res);
      this.obj = res;
    })
    this.buildDepartmentalForm();
    this.getPaymentHistory();

    this.getPaymentReceiptDownload(this.REQ_GEN_ID, '1')
    this.isAtpUser = user.role.includes("22-42")||user.role.includes("22-43")||user.role.includes("22-44")||user.role.includes("22-49" ) ? true : false
  }
  paymentHistoryDetails: any
  getPaymentHistory() {
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.paymentHistory, request).subscribe((res: any) => {
      console.log("payment history", res)
      // if (!res) return
      this.paymentHistoryDetails = res
      // console.log("this.getPaymentHistory",this.paymentHistoryDetails)
    })
  }

  // getPayment() {
  //   this.service.getPaymentCharges(this.REQ_GEN_ID).subscribe((res: any) => {
  //     this.LOADING = false;
  //     this.obj = { ...this.obj, ...res.data[0] }
  //     console.log("payment------------------>", this.obj);

  //   })
  // }


  fileTypeForm() {
    return this.fb.group({
      docContentType: ['', Validators.required],
      docFileName: ['', Validators.required],
      docName: ['', Validators.required],
      docByteStream: ['', Validators.required],
    });
  }
  buildDepartmentalForm() {
    if(this.FORM_TYPE == 'REJECTION_REAPPLY'){
      this.departmentalForm = this.fb.group({
        asi: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        duac: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        dmrc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        railway: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        aai: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        hcc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        "treeCutting": "",
        "dpcc": "",
        "djb": "",
        "dfs": "",
        "cif": "",
        // "asi": "no",
        "moduleType": "10",
        "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
        "buildingPlanReqDetailId": this.REQ_ID,
      });
    }
    else{
      this.departmentalForm = this.fb.group({
        asi: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        duac: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        dmrc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        railway: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        aai: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        hcc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
        "treeCutting": "",
        "dpcc": "",
        "djb": "",
        "dfs": "",
        "cif": "",
        // "asi": "no",
        "moduleType": "4",
        "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
        "buildingPlanReqDetailId": this.REQ_ID,
      });
    }

  }
  formPage(page: string) {
    this.router.navigate(['../NOC/' + page], {
      relativeTo: this.activatedRoute, queryParams:
      {
        referBack: true,
        reqGenID: this.REQ_GEN_ID,
        reqId: this.REQ_ID
      }
    },)
  }
  // backButton() {
  //   this.location.back();
  // }
  getZoneName(data: any) {
    // isPloatArea
    let buildingSubtypeArr = ["Residential Plotted Development", "Village Abadi", "Unauthorized Regularized Colony"]
    this.isPloatArea = data[1]
    this.zoneName = data[0]
    this.isNotifiedRoad = data[4]
    console.log("isNotifiedRoad", this.isNotifiedRoad)
    this.moduleType=data[6]
    if (buildingSubtypeArr.includes(data[2]) != true) {
      this.isBuildingSubtype = data[2]
    }
    this.callDept();
  }
  submitDeptForm() {
    let checkUserRole: any = localStorage.getItem('userData');
    let localStorageJson = JSON.parse(checkUserRole)
    function getObjectKey(obj: { [x: string]: any; }, value: any) {
      return Object.keys(obj).filter(
        (key) => obj[key] === value
      );
    }

    const key = getObjectKey(this.departmentalForm.getRawValue(), 'Y');
    console.log("----isBuildingSubtype", this.isBuildingSubtype.length);
    console.log(this.departmentalForm.getRawValue())
    // let result = this.departmentalForm.getRawValue().find((item: { id: number; }) => item.id === 2);
    this.service.postService(API_PATH.postNocStatus, this.departmentalForm.getRawValue()).subscribe((res: any) => {
      this.spinerLoader = true;
      console.log("succepostNocStatuspostNocStatusss", res);
    })
  }

  attechmentDocumentForm() {
    this.referBackForm = this.fb.group({
      buildingPlanReqDetailGenId: [''],
      buildingPlanDocumentDetails: this.fb.array([this.fileTypeForm()]),
      // otherPlan: this.fb.array([this.fileTypeForm()], [Validators.required]),      
      otherPlanDocumentDetails: this.fb.array(
        [this.fb.group({
          docContentType: ['',],
          docFileName: [''],
          docName: [''],
          docByteStream: [''],
        })],
        [Validators.maxLength(10)]
      ),
    });
  }
  get buildingPlanDocumentDetails(): FormArray {
    return this.referBackForm.get('buildingPlanDocumentDetails') as FormArray;
  }
  addmoreBuildingPlanDocument() {
    this.buildingPlanDocumentDetails.push(
      this.fb.group({
        docName: 'buildingPlanDocumentDetails',
        docContentType: null,
        docFileName: null,
        docByteStream: null,
      })
    );
  }
  removemoreBuildingPlanDocument(data: any) {
    this.buildingPlanDocumentDetails.removeAt(data);
  }

  get layoutPlan(): FormArray {
    return this.referBackForm.get('layoutPlan') as FormArray;
  }
  addmoreLayoutPlanDocument() {
    this.layoutPlan.push(
      this.fb.group({
        docName: 'LayoutPlan',
        docContentType: null,
        docFileName: null,
        docByteStream: null,
      })
    );
  }

  get otherPlanDocumentDetails(): FormArray {
    return this.referBackForm.get('otherPlanDocumentDetails') as FormArray;
  }
  addmoreOtherDocument() {
    this.otherPlanDocumentDetails.push(
      this.fb.group({
        docName: 'otherPlanDocumentDetails',
        docContentType: null,
        docFileName: null,
        docByteStream: null,
      })
    );
  }
  removemoreOtherDocument(data: any) {
    this.otherPlanDocumentDetails.removeAt(data);
  }
  uploadAttechedFileDwg(
    event: any,
    fileName: any,
    index: number,
    extensions = ['dwg']
  ) {
    if (!this.checkFileType(event, extensions)) {
      event.target.value = '';
      (this.referBackForm.get([fileName]) as FormArray)
        ?.at(index)
        .patchValue({
          docName: '',
          docFileName: '',
          docContentType: '',
          docByteStream: '',
        });
      return;
    }
    var fileData = event.target.files[0];
    let file = event.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {
      var base64 = event.target.result.split(',')[1];
      (this.referBackForm.get([fileName]) as FormArray)
        ?.at(index)
        .patchValue({
          docName: fileData.name.split('.')[0],
          docFileName: fileData.name,
          docContentType: fileData.name.split('.')[1],
          docByteStream: base64,
        });
      // console.log("hello", event.target.result)
    };
  }

  fileDownload(i: number, plan: any, extention = 'dwg') {
    var a = document.createElement('a');
    if (plan == 'buildingPlanDocumentDetails') {

      a.href = `data:application/${extention};base64,` + this.referBackForm.value.buildingPlanDocumentDetails[i].docByteStream;
      a.download = `${this.referBackForm.value.buildingPlanDocumentDetails[i].docFileName}`;
    } else if (plan == 'LayoutPlan') {
      a.href = `data:application/${extention};base64,` + this.referBackForm.value.layoutPlan[i].docByteStream;
      a.download = `${this.referBackForm.value.layoutPlan[i].docFileName}`;
    } else if (plan == 'otherPlanDocumentDetails') {
      a.href = `data:application/${extention};base64,` + this.referBackForm.value.otherPlanDocumentDetails[i].docByteStream;
      a.download = `${this.referBackForm.value.otherPlanDocumentDetails[i].docFileName}`;
    }

    a.click();
  }

  removeDownloadFile(i: any, formName: any, formControlName: any, formID: any) {
    console.log(i);
    console.log(formName);
    console.log(formControlName);
    console.log(formID);

    // (formName.get([formControlName]) as FormArray).at(i).reset()
    // const fileInput: HTMLInputElement | any = document.getElementById(`${formID}`);
    // console.log('fileInput', fileInput)
    // if (fileInput) {
    //   fileInput.value = '';
    // }


    // (formName.get([formControlName]) as FormArray).at(i).patchValue({
    //   docName: '',
    //   docFileName: '',
    //   docContentType: '',
    //   docByteStream: '',
    // })
    let confirmation = confirm("do you want to delete file")
    if (confirmation) {
      if (formControlName == 'buildingPlanDocumentDetails') {
        (formName.get([formControlName]) as FormArray).at(i).reset()
        const fileInput: HTMLInputElement | any = document.getElementById(`${formID}`);
        console.log('fileInput', fileInput)
        if (fileInput) {
          fileInput.value = '';
        }
        // (formName.get([formControlName])).patchValue({
        //   docName: '',
        //   docFileName: '',
        //   docContentType: '',
        //   docByteStream: '',
        // });
      } else {
        (formName.get([formControlName]) as FormArray).at(i).reset()
        const fileInput: HTMLInputElement | any = document.getElementById(`${formID}${i}`);
        console.log('fileInput', fileInput)
        if (fileInput) {
          fileInput.value = '';
        }
        // (formName.get([formControlName]) as FormArray).at(i).reset()
        // const fileInput: HTMLInputElement | any = document.getElementById(`inputGroupFile3+${i}`);
        // console.log('fileInput', fileInput)
        // if (fileInput) {
        //   fileInput.value = '';
        // }
        // (formName.get([formControlName]) as FormArray).at(i).patchValue({
        //   docName: '',
        //   docFileName: '',
        //   docContentType: '',
        //   docByteStream: '',
        // })

      }
    }
    console.log(i)
    console.log(formName)
    console.log(formControlName)
    console.log(formID)
    // (this.referBackForm.get([arrayName]) as FormArray)
    //   .at(index)
    //   .patchValue({
    //     docName: '',
    //     docFileName: '',
    //     docContentType: '',
    //     docByteStream: '',
    //   });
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
  submitBuildingPlanForm() {
    this.referBackForm.value.buildingPlanReqDetailGenId = this.obj.buildingPlanReqDetailGenId
    console.log(this.referBackForm.value);
    if (this.referBackForm.value.buildingPlanDocumentDetails[0]?.docByteStream == null || this.referBackForm.value.buildingPlanDocumentDetails[0]?.docByteStream == '') {
      this.referBackForm.value.buildingPlanDocumentDetails = []
    }
    // console.log("this.obj.correctionRequiredInDrawingFile==true", this.obj.correctionRequiredInDrawingFile)
    if (this.obj.correctionRequiredInDrawingFile == true) {
      console.log("this.referBackForm.value.buildingPlanDocumentDetails[0]", this.referBackForm.value.buildingPlanDocumentDetails == '')
      if (this.referBackForm.value.buildingPlanDocumentDetails == '') {
        alert("Please upload Building Plan")
        return
      }
      // alert()
      // if (this.referBackForm.invalid) {
      //   return
      // }
    }
    if (this.obj.otherReason == true || this.obj.documentRequired == true) {
      if (this.referBackForm.value.otherPlanDocumentDetails[0]?.docByteStream.length == 0) {
        alert("Please upload Other Plan")
        return
      }
    }
    if (this.referBackForm.value.buildingPlanDocumentDetails[0]?.docContentType == '' && this.referBackForm.value.otherPlanDocumentDetails[0]?.docContentType == '') {
      alert("Please Upload building plan or other plan")
      return
    }
    this.spinerLoader = false;
    console.log("submit refer back form", this.referBackForm.value)
    this.service.postService(API_PATH.saveReferBack, this.referBackForm.value).subscribe(res => {
      console.log("re------------>", res);
      this.router.navigate([`/main/dashboard/`]);
    }, error => {
      console.log("response error", error);
    })
  }

  getDepartmentData() {

    if (this.FORM_TYPE == 'SANCTION' || this.FORM_TYPE == 'REJECTION_REAPPLY'){
      this.service.getDService(API_PATH.getNocStatus, this.REQ_GEN_ID).subscribe((res: any) => {
        console.log('res, getDepartmentData====================', res);
        if (!res) return
        const deptArr = ['aai', 'asi', 'cif', 'dfs', 'djb', 'dmrc', 'dpcc', 'duac', 'hcc', 'railway']
        console.log(deptArr);
        for (const deptForm of deptArr) {
          console.log(res[deptForm]);
          if (res[deptForm] == 'Y') {
            const control = this.departmentalForm.get([deptForm]);
            control?.patchValue('Y');
            control?.disable();
          } else if (res[deptForm] == 'N') {
            const control = this.departmentalForm.get([deptForm]);
            control?.patchValue('N');
            console.log(control);
          }
        }
        if (this.departmentalForm.valid) {
          this.next();
        }
      }, error => {
        console.log("errorerrorerrorerror", error);
  
      })
    }else{
      return
    }
  }

  submitSanctionForm() {
    console.log(this.departmentalForm.value);
    this.incrementIndex()
  }
  incrementIndex() {
    this.selectedIndex += 1


  }

  next() {
    console.log("incrementIndexincrementIndexincrementIndexincrementIndex", this.selectedIndex)
    this.selectedIndex += 1;
    this.selectConfirm = false
    this.cdr.detectChanges();

    this.getPayment()

  }
  decrementIndex() {
    this.selectedIndex -= 1;
  }

  getFormName() {
    if (this.router.url.includes("saralBuildingPlan")) {
      this.FORM_TITLE = 'Saral Scheme Building Plan'
      return 'SARAL';
    } else if (this.router.url.includes("upto500BuildingPlan")) {
      this.FORM_TITLE = 'Upto 500 Scheme Building Plan'
      return 'UPTO500';
    } else if (this.router.url.includes("sanctionBuildingPlan")) {
      this.FORM_TITLE = 'Sanction Scheme of Building Plan'
      return 'SANCTION';
    } else if (this.router.url.includes("rejection-reapply")) {
      this.FORM_TITLE = 'Rejection Reapply Scheme of Building Plan'
      return 'REJECTION_REAPPLY';
    }
    return ''
  }

  redirect(page: string) {
    this.router.navigate(['main/' + page], {
      state: {
        total: this.FORM_TYPE === 'SANCTION' || this.FORM_TYPE === 'REJECTION_REAPPLY' ? (this.showSecondPayment ? this.obj.totalPayableAmount : this.obj.permitFee) : this.obj.totalPayableAmount, buildingPlanReqDetailGenId: this.GEN_ID, applUserId: this.APP_ID, requestId: this.REQ_ID,
        zone: this.zoneName,
        jwtToken: this.userToken,
      }
    });
    this.location.replaceState('main/' + page)
  }

  openDialog() {
    this.dialogRef.open(CancelChallanComponent, {
      data: {
        buildingPlanReqDetailGenId: String(this.REQ_GEN_ID),
        createdBy: this.APP_ID
      }
    });

  }

  secondPayment() {
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.paymentHistory, request).subscribe((res: any) => {
      console.log("paymentHistory==============>", res);
      // if (!res) return
      this.permitFeeDate = res?.permitFeeDate
      if (res?.permitFeeDate) {
        this.showSecondPayment = true;
        console.log("paymentHistory", this.showPayButton);
      }
      console.log("permitFeeDate", this.permitFeeDate);
    })
  }

  getPayment() {
    this.service.getPaymentCharges(this.REQ_GEN_ID).subscribe((res: any) => {
      if (res.flag === 200) {
        this.LOADING = false;
        this.obj = { ...this.obj, ...res.data[0] }

        console.log("payment------------------>", this.obj);
      }

    })
  }
  // USER: any;


  callDept() {
    if (this.FORM_TYPE == 'SANCTION' || this.FORM_TYPE == 'REJECTION-REAPPLY'){
      const request = {
        "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
        "loginId": this.USER?.mcdApplicationUser?.biometricId,
        "moduleTypeId": this.moduleType
      }
      this.service.postService(API_PATH.DeptActivity, request).subscribe((res: any) => {
        if (res?.submit) {
          this.router.navigate(['../referSubmit'], {
            relativeTo: this.activatedRoute,
            replaceUrl: true,
            queryParams: {
              reqId: this.REQ_ID,
              reqGenID: this.REQ_GEN_ID
            }
          })
        }
      })
    } 
    else{
      return
    }
  }

  getChallanStatus() {
    const request = {
      "buildingPlanReqDetailGenId": String(this.REQ_GEN_ID),
      "createdBy": this.APP_ID
    }

    this.service.postService(API_PATH.challanStatus, request).subscribe((res: any) => {
      console.log("challanStatuschallanStatuschallanStatus", res);
      if (res == null) {
        this.showPayButton = true
      } else if (res.statusOfChallan === 'P' || res.statusOfChallan == 'p') {
        this.showPayButton = false
      } else {
        this.showPayButton = true
      }
      console.log("challanStatusRes", res?.statusOfChallan)
    }, (error) => {
      this.showPayButton = true;
    })
  }
  // payment receipt download

  paymentReceiptDownload: boolean = false
  downloadBiteStreem: any
  getPaymentReceiptDownload(event: any, feeTypes: any) {
    let request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "feeType": `${feeTypes}`
    }
    console.log("fee type", feeTypes)
    // console.log("event", event.isTrusted)
    this.service.postService(API_PATH.paymentReceiptDownload, request).subscribe((res: any) => {

      console.log("res", res)
      this.result = res
      console.log("this.result", this.result)
      this.getGenID = this.result?.buildingPlanReqDetailGenId;
      this.FEE_TYPE = this.result?.feeType;
      this.downloadBiteStreem = res;

      // if (res.receiptUUID != null) {
      //   if (res.receiptDate == null || res.receiptDate == '') {
      //     this.paymentReceiptDownload = false
      //   } else {
      //     // this.paymentReceiptDownload = true
      //   }
      // } else if (res.receiptUUID == null) {


      //   // console.log("String(this.result?.feeType) || 'Z'", this.result?.feeType)
      //   // console.log('---------------------', this.result);
      //   // this.downloadAsPDF();
      // }
    });
  }
  fileDownloadReceipt(res: any) {
    let respose = res
    let contentType: string = 'PDF';
    console.log("byteStreem", res)
    var a = document.createElement("a");
    a.href = `data:application/${contentType};base64,` + respose
    a.download = `${name}.${contentType}`
    a.click();
  }

  // payment receipt genrate function
  updateY(y: any) {
    this.yStart += y;
  }

  public downloadAsPDF(result:any) {
    this.paymentReceiptGen.downloadAsPDF(result)

    // var doc = new jsPDF('p', 'pt', 'a4');
    // var pageWidth =
    //   doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    // doc.addImage(imgData, 'PNG', 175, 10, 250, 140, undefined, 'FAST');
    // doc.setFont('helvetica');
    // // doc.setFontSize(9);
    // doc.text('Payment Reciept', pageWidth / 2, 170, {
    //   align: 'center',
    // });

    // const {
    //   emailId,
    //   ownerAddress,
    //   ownerName,
    //   transactionDate,
    //   transactionNo,
    //   mobileNo,
    //   receiptNo,
    //   amountReceived,
    //   obpPrintReceiptGenId,
    //   receiptDate,
    // } = this.result;

    // autoTable(doc, {
    //   startY: 190,
    //   html: '#info-table',
    //   didDrawCell: function (data) {
    //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //       autoTable(doc, {
    //         body: [['RECEIPT NO.: ', obpPrintReceiptGenId]],
    //         startY: data.cell.y + 30,
    //         margin: { left: data.cell.x + data.cell.padding('left') },
    //         tableWidth: 'wrap',
    //         theme: 'grid',
    //         styles: {
    //           fontSize: 9,
    //           cellWidth: 'wrap',
    //         },
    //       });
    //     } else if (data.column.dataKey === 1 && data.cell.section === 'body') {
    //       console.log(data.cell.x + data.cell.padding('left'));
    //       autoTable(doc, {
    //         body: [['RECEIPT DATED & TIME:', receiptDate]],
    //         startY: data.cell.y + 30,
    //         styles: {
    //           fontSize: 9,
    //           cellWidth: 'wrap',
    //         },
    //         margin: { left: 300 },
    //         tableWidth: 'wrap',
    //         theme: 'grid',
    //       });
    //     }
    //   },
    //   columnStyles: { 5: { cellWidth: 5 } },
    //   bodyStyles: { minCellHeight: 10 },
    //   didDrawPage: (d) => {
    //     this.yStart = d?.cursor?.y
    //     console.log("this.yStart", this.yStart)
    //   },
    // });
    // const title = this.getPaymentName(this.result.feeType)
    // const updateY = this.updateY.bind(this);

    // autoTable(doc, {
    //   startY: this.yStart + 50,
    //   html: '#product-table',
    //   head: [['Product', 'Specification']],
    //   foot: [[' ', 'Price total', '130000', '  ']],

    //   didDrawCell: function (data) {
    //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //       autoTable(doc, {
    //         headStyles: {
    //           cellWidth: 'wrap',
    //         },
    //         body: [
    //           [
    //             'Name of Applicant (s):',
    //             `${ownerName}`,
    //             'Payment',
    //             title,
    //           ],
    //           ['Property Address', ownerAddress, 'Payment Mode', 'Online'],
    //           ['Mobile Number', mobileNo, 'Transaction No.', transactionNo],
    //           ['E-mail ID', emailId, 'Transaction Date', transactionDate],
    //         ],
    //         startY: data.cell.y + 30,
    //         styles: {
    //           overflow: 'linebreak',
    //           fontSize: 9,
    //         },
    //         margin: { left: data.cell.x + data.cell.padding('left') },
    //         theme: 'grid',
    //         bodyStyles: { minCellHeight: 10 },
    //         columnStyles: {
    //           0: {
    //             cellWidth: 75,
    //           },
    //           1: {
    //             cellWidth: 200,
    //           },
    //           2: {
    //             cellWidth: 75,
    //           },
    //           3: {
    //             cellWidth: 150,
    //           },
    //         },
    //         didDrawPage: (d) => {
    //           // this.yStart += d?.cursor?.y
    //           // console.log("this.yStart 2 ", this.yStart)
    //           updateY(d?.cursor?.y)
    //         },
    //       });
    //     }
    //   },
    //   bodyStyles: { minCellHeight: 10 },
    //   // didDrawPage: (d) => {
    //   //   this.yStart += d?.cursor?.y;
    //   //   console.log("d?.cursor?.y 2", d?.cursor?.y)
    //   // },

    // });
    // const obj = this.result;
    // const fun = this.generateBody;
    // const styes = this.generateColumnStyles
    // console.log("last div", this.yStart);

    // autoTable(doc, {
    //   startY: this.yStart - 200,
    //   // startY: 261.5,
    //   html: '#number-table',
    //   head: [['Product', 'Specification']],

    //   didDrawCell: function (data: any) {
    //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //       autoTable(doc, {
    //         body: fun(obj),

    //         didParseCell: function (data) {
    //           var rows = data.table.body;

    //           if (data.row.index === rows.length - 1) {
    //             // data.cell.styles.fillColor = [239, 154, 154];
    //             data.cell.styles.fontStyle = 'bold';
    //           }
    //         },
    //         startY: data.cell.y + 30,
    //         styles: {
    //           fontSize: 9,
    //           cellWidth: 'wrap',
    //         },
    //         margin: { left: data.cell.x + data.cell.padding('left') },
    //         theme: 'grid',
    //         bodyStyles: { minCellHeight: 10 },
    //         rowPageBreak: 'avoid',
    //         columnStyles: styes(obj.feeType),

    //       });
    //     }
    //   },

    //   columnStyles: { 5: { cellWidth: 40 } },
    //   bodyStyles: { minCellHeight: 30 },
    //   didDrawPage: (d) => {
    //     this.yStart += d?.cursor?.y
    //     console.log("d?.cursor?.y Type of charges", d?.cursor?.y)
    //   },

    // });
    // this.base64 = doc.output('datauristring');
    // // doc.save('payment_receipt');
    // doc.save(`payment_receipt-${this.result.buildingPlanReqDetailId}-${this.getStatusType}`);
    // this.savePaymentRecipt(this.base64, this.result.feeType);
    // console.log("payment testing", this.result)
  }

  // savePaymentRecipt(base64File: any, feeTypes: any) {
  //   let file = base64File.split(',')
  //   let JsonData = {
  //     "buildingPlanReqDetailGenId": this.result.buildingPlanReqDetailGenId,
  //     "feeType": `${feeTypes}`,
  //     "dmsReceiptDetails": {
  //       "docContentType": "pdf",
  //       "docFileName": `payment_receipt-${this.result.buildingPlanReqDetailId}-${this.getStatusType}`,
  //       "docByteStream": `${file[1]}`
  //     }
  //   }
  //   console.log("JsonData", JsonData)
  //   this.service
  //     .postService(this.apiConstant.saveReceiptDetails, JsonData)
  //     .subscribe(
  //       (res: any) => {
  //         console.log("payment res", res)
  //       },
  //       (error) => {
  //         console.log("reciept not save")
  //       }
  //     );
  // }



  getJSON() {
    return this.result?.buildingPlanReqDetailId;
  }

  fileDownloads() {
    var a = document.createElement('a');
    a.href = this.base64;
    a.download = 'base64ToPdf.pdf';
    a.click();
  }
  // ngOnInit() {
  //   this.result = history.state?.res;
  //   // this.result = this.DUMMY_OBJ;    
  //   this.getGenID = this.result.buildingPlanReqDetailGenId;
  //   this.FEE_TYPE = String(this.result?.feeType) || 'Z';
  //   console.log("String(this.result?.feeType) || 'Z'", String(this.result?.feeType) || 'Z')
  //   console.log('---------------------', this.result);
  //   // this.downloadAsPDF();
  // }
  // ngAfterViewInit() {
  //   this.downloadAsPDF();
  //   // this.savePaymentRecipt(this.base64);
  // }
  // generateColumnStyles(feeType: string) {
  //   if (feeType == 'P') {
  //     return {
  //       0: {
  //         cellWidth: 25,
  //       },
  //       1: {
  //         cellWidth: 150,
  //       },
  //       2: {
  //         cellWidth: 100,
  //       },
  //       3: {
  //         cellWidth: 100,
  //       },
  //       4: {
  //         cellWidth: 100,
  //       },
  //       5: {
  //         cellWidth: 0
  //       },
  //       6: {
  //         cellWidth: 0
  //       }
  //     }
  //   }
  //   if (feeType == 'Z' || feeType == '2') {
  //     return {
  //       0: {
  //         cellWidth: 25,
  //       },
  //       1: {
  //         cellWidth: 100,
  //       },
  //       2: {
  //         cellWidth: 50,
  //       },
  //       3: {
  //         cellWidth: 100,
  //       },
  //       4: {
  //         cellWidth: 50,
  //       },
  //       5: {
  //         cellWidth: 100,
  //       },
  //       6: {
  //         cellWidth: 50,
  //       },
  //     }
  //   }
  //   return {
  //     0: {
  //       cellWidth: 25,
  //     },
  //     1: {
  //       cellWidth: 300,
  //     },
  //     2: {
  //       cellWidth: 150,
  //     },
  //     3: {
  //       cellWidth: 0,
  //     },
  //     4: {
  //       cellWidth: 0,
  //     },
  //     5: {
  //       cellWidth: 0,
  //     },
  //     6: {
  //       cellWidth: 0,
  //     },
  //   }

  // }

  // generateBody(obj: any) {
  //   const {

  //     otherCharge,
  //     otherCharges1,
  //     otherCharges2,
  //     otherCharges3,
  //     otherCharges1Remarks,
  //     otherCharges2Remarks,
  //     remarks,
  //     otherChargesNocAgency1,
  //     otherChargesNocAgency2,
  //     otherChargesNocAgency1Remarks,
  //     otherChargesNocAgency2Remarks,
  //     saralPlanFee,
  //     wasteCharge,
  //     developmentCharge,
  //     interestCharges,
  //     compensatoryAndRegulatoryCharge,
  //     adminItCharges,
  //     plinthFee,
  //     cessCharge,
  //     totalAmountPayable,
  //     stackingCharge,
  //     bettermentCharge,
  //     levy,
  //     additionalLevy,
  //     conversionCharge,
  //     parkingCharge,
  //     djbSewerInfrastructureCharges,
  //     djbWaterInfrastructureCharges,
  //     permitFee,
  //     infrastructureUpgradationCharges,
  //     externalDevelopmentCharges,

  //   } = obj;

  //   if (obj.feeType == 'Z') {
  //     return [
  //       ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
  //       ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'DJB Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
  //       ['2', 'Building Permit Fee', permitFee, '', '', 'DJB & Water Infrastructure Charges', djbWaterInfrastructureCharges,],
  //       ['3', 'Levy Charges', levy, '', '', '', ''],
  //       ['4', 'Betterment Charges', bettermentCharge, '', '', '', ''],
  //       ['5', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
  //       ['6', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
  //       ['7', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
  //       ['8', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
  //       ['9', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
  //       ['10', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
  //       ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
  //       ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
  //       ['13', 'Conversion Charges', conversionCharge, '', '', '', ''],
  //       ['14', 'Parking Charges', parkingCharge, '', '', '', ''],
  //       ['15', 'Plinth Fee', plinthFee, '', '', '', ''],
  //       ['16', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['17', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['18', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['19', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['20', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['21', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['22', 'Other Charges: NOC Agency - 1 ', otherChargesNocAgency1, '', '', '', ''],
  //       ['23', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
  //       ['24', 'Other Charges: NOC Agency - 2 ', otherChargesNocAgency2, '', '', '', ''],
  //       ['25', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable, '']
  //     ];
  //   }
  //   else if (obj.feeType == '2') {
  //     return [
  //       ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
  //       ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'DJB Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
  //       ['2', '', , '', '', 'DJB & Water Infrastructure Charges', djbWaterInfrastructureCharges,],
  //       ['3', 'Levy Charges', levy, '', '', '', ''],
  //       ['4', 'Betterment Charges', bettermentCharge, '', '', '', ''],
  //       ['5', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
  //       ['6', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
  //       ['7', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
  //       ['8', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
  //       ['9', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
  //       ['10', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
  //       ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
  //       ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
  //       ['13', 'Conversion Charges', conversionCharge, '', '', '', ''],
  //       ['14', 'Parking Charges', parkingCharge, '', '', '', ''],
  //       ['15', 'Plinth Fee', plinthFee, '', '', '', ''],
  //       ['16', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['17', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['18', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['19', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['20', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['21', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['22', 'Other Charges: NOC Agency - 1 ', otherChargesNocAgency1, '', '', '', ''],
  //       ['23', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
  //       ['24', 'Other Charges: NOC Agency - 2 ', otherChargesNocAgency2, '', '', '', ''],
  //       ['25', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable, '']
  //     ];
  //   }
  //   else if (obj.feeType == 'P') {
  //     return [
  //       ['S. No.', 'Type of charges', 'Amount', 'Type of charges', 'Amount',],
  //       ['1', 'Saral Plan Fee', saralPlanFee, '', ''],
  //       ['2', 'C & D Charges', wasteCharge, '', ''],
  //       ['3', 'Labour Cess Charges', cessCharge, '', ''],
  //       ['4', 'Admin/IT Charges ', adminItCharges, '', ''],
  //       ['5', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', ''],
  //       ['6', 'Development Charges (U/R Colony)', developmentCharge, '', ''],
  //       ['7', 'Interest Charges (U/R Colony)', interestCharges, '', ''],
  //       ['8', 'Plinth Fee', plinthFee, '', ''],
  //       ['9', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['10', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['11', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['12', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['13', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['14', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['', 'TOTAL CHARGES', '', 'TOTAL CHARGES', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable],
  //     ]
  //   }
  //   else {
  //     return [
  //       ['S. No.', 'Type of charges', 'Amount',],
  //       ['1', 'Building Permit Fee', permitFee,],
  //       ['', 'GRAND TOTAL', permitFee]
  //     ]
  //   }
  // }

  // getPaymentName(feeType: string) {
  //   if (feeType === 'P') {
  //     this.getStatusType = 'Saral Plan Fee'
  //     return 'Saral Plan Fee'
  //   }
  //   if (feeType === 'Z') {
  //     this.getStatusType = 'Upto 500 Plan Fee'
  //     return 'Upto 500 Plan Fee'
  //   }
  //   if (feeType == '1') {
  //     this.getStatusType = 'Sanction Permit Fee'
  //     return 'Sanction Permit Fee'
  //   }
  //   if (feeType == '2') {
  //     this.getStatusType = 'Sanction Plan Fee'
  //     return 'Sanction Plan Fee'
  //   }
  //   return ''
  // }
}
