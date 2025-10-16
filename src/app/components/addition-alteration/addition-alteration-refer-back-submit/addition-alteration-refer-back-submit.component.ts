import { ChangeDetectorRef, Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { PaymentReceiptBankService } from 'src/app/services/paymentReceiptBank.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { CancelChallanComponent } from '../../common-components/cancel-challan/cancel-challan.component';
import { CustomValidator } from 'src/app/form/formValidators';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-addition-alteration-refer-back-submit',
  templateUrl: './addition-alteration-refer-back-submit.component.html',
  styleUrls: ['./addition-alteration-refer-back-submit.component.scss']
})
export class AdditionAlterationReferBackSubmitComponent {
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
  permitFeeDate: any;
  moduleType: string = ''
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

  constructor(
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private service: McdService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private dialogRef: MatDialog,
    private paymentReceiptGenrate:PaymentReceiptBankService
  ) { }
  ngOnInit(): void {

    this.FORM_TYPE = 'Addition Alteration'
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    this.USER = user;
    this.APP_ID = user?.mcdApplicationUser?.biometricId;

    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.moduleType = queryParams.params.modID
    const productId = queryParams.params.reqId;
    this.REQ_ID = productId;
    const reqGenID = queryParams.params.reqGenID;
    this.GEN_ID = reqGenID;
    this.REQ_GEN_ID = reqGenID;

    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": this.moduleType
    }
    this.buildDepartmentalForm();
    const requests = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.getStatus, requests).subscribe((res: any) => {
      this.STATUS = res.statusId;
      console.log(this.STATUS);
    })
    console.log("request.buildingPlanReqDetailGenId", request)
    this.secondPayment();
    this.getChallanStatus();
    this.getPayment();
    this.getDepartmentData();


    let tokens: any = localStorage.getItem('userData');
    let JWTToken = JSON.parse(tokens)
    this.userToken = JWTToken.jwtToken;

    this.attechmentDocumentForm();

    this.service.postService(API_PATH.DeptActivity, request).subscribe((res) => {
      console.warn("API_PATH.DeptActivity==================>", res);
      this.obj = res;
    })
    this.buildDepartmentalForm();
    this.getPaymentHistory();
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

  fileTypeForm() {
    return this.fb.group({
      docContentType: ['', Validators.required],
      docFileName: ['', Validators.required],
      docName: ['', Validators.required],
      docByteStream: ['', Validators.required],
    });
  }
  buildDepartmentalForm() {

    this.departmentalForm = this.fb.group({
      asi: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      duac: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      dmrc: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      railway: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      aai: new FormControl('', [Validators.required, CustomValidator.requiredYesOrNo()]),
      "treeCutting": "",
      "hcc": "",
      "dpcc": "",
      "djb": "",
      "dfs": "",
      "cif": "",
      // "asi": "no",
      "moduleType": this.moduleType,
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID,
      "buildingPlanReqDetailId": this.REQ_ID,
    });
  }
  formPage(page: string) {
    this.router.navigate(['../../NOC/' + page], {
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
    // this.moduleType=data[6]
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
    console.warn("submit refer back form", this.referBackForm.value)
    this.service.postService(API_PATH.saveReferBack, this.referBackForm.value).subscribe(res => {
      console.log("re------------>", res);
      this.router.navigate([`/main/dashboard/`]);
    }, error => {
      console.log("response error", error);
    })
  }

  getDepartmentData() {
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


  redirect(page: string) {
    this.router.navigate(['main/' + page], {
      state: {
        total: this.FORM_TYPE === 'SANCTION' ? (this.showSecondPayment ? this.obj.totalPayableAmount : this.obj.permitFee) : this.obj.totalPayableAmount, buildingPlanReqDetailGenId: this.GEN_ID, applUserId: this.APP_ID, requestId: this.REQ_ID,
        zone: this.zoneName,
        jwtToken: this.userToken,
      }
    });
    // this.location.replaceState('main/' + page)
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
      "feeType": 'D'
    }
    console.log("getPaymentReceiptDownload", request)
    this.service.postService(API_PATH.paymentReceiptDownload, request).subscribe((res: any) => {
      console.warn("res-helklo", res)
      this.result = res
      this.downloadBiteStreem = res;
      this.getGenID = this.result?.buildingPlanReqDetailGenId;
      this.FEE_TYPE = this.result?.feeType;
      console.log("this.result", this.result)
      if (res.receiptUUID == null || res.receiptUUID == '') {
        // this.downloadAsPDF()
        setTimeout(() => {
          this.downloadAsPDF(this.result)
        }, 1000);
      } else {
        this.downloadAsPDF(this.result)
      }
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
    this.paymentReceiptGenrate.downloadAsPDF(result)
  }

  getJSON() {

    return this.result?.buildingPlanReqDetailId;
  }

  fileDownloads() {
    var a = document.createElement('a');
    a.href = this.base64;
    a.download = 'base64ToPdf.pdf';
    a.click();
  }
  
}

   