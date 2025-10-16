import { ChangeDetectorRef, Component, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, Form, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { McdService } from 'src/app/services/mcd.service';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-main-dashboard',
  templateUrl: './main-dashboard.component.html',
  styleUrls: ['../../../shared-styles/saral-form-one.scss']
})
export class MainDashboardComponent {
  @ViewChild('myInput') myInputVariable: any;
  @ViewChild('approveField') approveField: any;
  nocRejectedStatus!: FormGroup;
  nocApproved!: FormGroup;
  apiConstant = API_PATH;
  spinerLoader!: boolean;
  requestId: any = '';
  reqGenID: any = '';
  userDetails: any;
  selectedIndex = 1;
  selectConfirm: boolean = true;
  statusRejected: boolean = false;
  statusApproved: boolean = false;
  allApprovedData: any = {};
  allRejectedData: any = {};
  headerName: any;
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private mcdService: McdService,
    private fb: FormBuilder,
    //private cdr: ChangeDetectorRef,
    // private location: Location,
    private dialogRef: MatDialog
  ) {
    let userData: any = localStorage.getItem('userData');
    // console.log(userData);
    this.userDetails = JSON.parse(userData).mcdApplicationUser.biometricId;
    console.log(this.userDetails);
    this.headerName = this.userDetails == "Railway-deptt" ? 'Railway' : (this.userDetails == "ce-dmrc" ? 'DMRC': (this.userDetails == "cif-delhi" ? 'CIF Delhi':(this.userDetails == "MEMBERSECYHCC" ? 'HCC Delhi': (this.userDetails == 'djb-water' ? 'DJB':'Dashboard'))))
  }

  ngOnInit(): void {
    //--form builds
    //this.buildDisclaimerForm();
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;
    this.rejectedFormValidate();
    this.approvedFormValidate();
    // this.changeDateFormat();
  }

  valiReq() {
    return [Validators.required];
  }

  documentForm() {
    return this.fb.array([
      this.fb.group({
        docContentType: this.fb.control('', this.valiReq()),
        docFileName: this.fb.control('', this.valiReq()),
        docByteStream: this.fb.control('', this.valiReq()),
        docName: this.fb.control('', this.valiReq()),

      }),
    ]);
  }

  rejectedFormValidate() {
    this.nocRejectedStatus = new FormGroup({
      remarks: new FormControl('', [
        Validators.required,
        Validators.maxLength(200),
      ]),
      noc_dateR: new FormControl('', [Validators.required]),
      statusDecline: this.fb.array([
        this.fb.group({
          docContentType: this.fb.control('',),
          docFileName: this.fb.control('',),
          docByteStream: this.fb.control('',),
          docName: this.fb.control('',),

        }),
      ])
    });
  }

  approvedFormValidate() {
    this.nocApproved = new FormGroup({
      remark: new FormControl('', [
        Validators.maxLength(200),
      ]),
      noc_date: new FormControl('', [Validators.required]),
      docDetails: this.documentForm(),
    });
  }


  getListValues(status: string, arrList: any): FormArray {
    if (status == 'approved')
      return this.nocApproved?.get([arrList]) as FormArray;
    else
      return (this.nocRejectedStatus?.get([arrList]) as FormArray);
  }



  uploadFileApproved(event: any, inputList: string, index: number = 0) {
    const fileData = event.target.files[0];
    if (!fileData) {
      (this.nocApproved.get([inputList]) as FormArray).at(index).reset('');
      alert('file not present');
      return;
    }

    if (fileData.size > 15728640) {
      event.target.value = '';
      (this.nocApproved.get([inputList]) as FormArray).at(index).reset('');
      alert('Please re-check file');
      return;
    }

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = '';
    reader.onload = (event: any) => {
      inputValue = event.target.result;

      (this.nocApproved.get([inputList]) as FormArray)?.at(index).patchValue({
        docByteStream: inputValue.slice(28),
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
      });
      console.log('this.nocApproved', this.nocApproved.value);
    };



  }


  uploadFileRejected(event: any, inputList: string, index: number = 0) {
    const fileData = event.target.files[0];
    if (!fileData) {
      (this.nocRejectedStatus.get([inputList]) as FormArray).at(index).reset('');
      alert('file not present');
      return;
    }

    if (fileData.size > 15728640) {
      event.target.value = '';
      (this.nocRejectedStatus.get([inputList]) as FormArray).at(index).reset('');
      alert('Please re-check file');
      return;
    }

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = '';
    reader.onload = (event: any) => {
      inputValue = event.target.result;

      (this.nocRejectedStatus.get([inputList]) as FormArray)?.at(index).patchValue({
        docByteStream: inputValue.slice(28),
        docFileName: fileData.name,
        docContentType: fileData.name.split(".")[1],
      });
      // console.log('this.nocRejectedStatus', this.nocRejectedStatus.value);
    };



  }

  incrementIndex() {
    this.selectedIndex += 1;
  }

  next() {
    console.log("incrementIndexincrementIndexincrementIndexincrementIndex", this.selectedIndex)
    this.selectedIndex += 1;
    this.selectConfirm = false
    // this.cdr.detectChanges();

    // this.getPayment()

  }

  approvedBtn() {
    this.statusApproved = true;
    this.statusRejected = false;
    this.formRejectedReset();
  }

  formRejectedReset() {
    this.nocRejectedStatus.reset();
    if (this.myInputVariable != undefined && this.myInputVariable.nativeElement.value != '') {
      this.myInputVariable.nativeElement.value = ''
    }
    this.statusRejected = false;
  }

  rejectedBtn() {
    this.statusApproved = false;
    this.statusRejected = true;
  }

  formAcceptedReset() {
    console.log(this.approveField);
    this.nocApproved.reset();
    if (this.approveField != undefined && this.approveField.nativeElement.value != '') {
      this.approveField.nativeElement.value = ''
    }
    this.statusApproved = false;
  }

  requestRejeted() {
    console.log(this.nocRejectedStatus.value);
    // this.allRejectedData.buildingPlanReqDetailGenId = this.reqGenID;
    // this.allRejectedData.buildingPlanReqDetailId = this.requestId;
    // this.allRejectedData.loginId = this.userDetails;
    // this.allRejectedData.departName = this.userDetails == 'ce-dmrc' ? 'DMRC' : (this.userDetails == 'Railway-deptt' ? 'Railway' : '');
    // this.allRejectedData.status = "R";
    // this.allRejectedData.remark = this.nocRejectedStatus.value.remarks;
    // this.allRejectedData.docDetails = this.nocRejectedStatus.value.statusDecline[0];
    this.allRejectedData = {
      buildingPlanReqDetailGenId :  this.reqGenID,
      buildingPlanReqDetailId : this.requestId,
      loginId : this.userDetails,
      noc_date : this.changeDateFormat(this.nocRejectedStatus.value.noc_dateR),
      departName : this.userDetails == 'ce-dmrc' ? 'DMRC' : (this.userDetails == 'Railway-deptt' ? 'Railway' : (this.userDetails == "MEMBERSECYHCC" ? 'HCC': (this.userDetails === 'cif-delhi' ? 'CIF' : (this.userDetails == 'cfo-dfs' ? 'DFS' : (this.userDetails == 'djb-water' ? 'DJB' :''))))),
      remark : this.nocRejectedStatus.value.remarks,
      status : "R",
      docDetails : this.nocRejectedStatus.value.statusDecline[0]
    }
    console.log(this.allRejectedData);
    this.spinerLoader = true;
    this.mcdService.postService(this.apiConstant.Noc.nocApprovedReject, this.allRejectedData)
      .subscribe((data: any) => {
        // console.log(data);
        this.spinerLoader = false;
        this.router.navigate(['rejected'], {
          relativeTo: this.activatedRoute,
          queryParams: {
            reqGenID: this.reqGenID,
            reqId: this.requestId,
          }
        })

        //   //this.spinerLoader = false; 


      });
  }
  requestAccepted() {
  //   this.allApprovedData.buildingPlanReqDetailGenId = this.reqGenID;
  //   this.allApprovedData.buildingPlanReqDetailId = this.requestId;
  //   this.allApprovedData.loginId = this.userDetails;
  //   this.allApprovedData.noc_date = this.changeDateFormat(this.nocApproved.value.noc_date);
  //  // console.log(this.allApprovedData.noc_date);
  //   this.allApprovedData.departName = this.userDetails == 'ce-dmrc' ? 'DMRC' : (this.userDetails == 'Railway-deptt' ? 'Railway' : '');
  //   this.allApprovedData.remark = this.nocApproved.value.remark;
  //   this.allApprovedData.status = "A";
  //   this.spinerLoader = true;
  //   this.allApprovedData.docDetails = this.nocApproved.value.docDetails[0];
   // console.log(this.allApprovedData);
   this.allApprovedData = {
    buildingPlanReqDetailGenId :  this.reqGenID,
    buildingPlanReqDetailId : this.requestId,
    loginId : this.userDetails,
    noc_date : this.changeDateFormat(this.nocApproved.value.noc_date),
    departName : this.userDetails == 'ce-dmrc' ? 'DMRC' : (this.userDetails == 'Railway-deptt' ? 'Railway' : (this.userDetails == "MEMBERSECYHCC" ? 'HCC': (this.userDetails === 'cif-delhi' ? 'CIF' : (this.userDetails == 'cfo-dfs' ? 'DFS' : (this.userDetails == 'djb-water' ? 'DJB' :''))))),
    remark : this.nocApproved.value.remark,
    status : "A",
    docDetails : this.nocApproved.value.docDetails[0]
  }
    this.mcdService.postService(this.apiConstant.Noc.nocApprovedReject, this.allApprovedData)
      .subscribe((data: any) => {
        this.spinerLoader = false;
        console.log("API DATA", data);
        this.router.navigate(['Approved'], {
          relativeTo: this.activatedRoute,
          queryParams: {
            reqGenID: this.reqGenID,
            reqId: this.requestId,
          }
        })
      });
    console.log(this.nocApproved.value);
  }




  changeDateFormat(date: any) {
    console.log(date);
    var sDay = date.getDate();
    var sMonth = (date.getMonth() + 1).toString().padStart(2, "0");
    var sYear = date.getFullYear();
    var selectedDate = sDay + "-" + sMonth + "-" + sYear;
    var newDate = new Date();
    let currentTime = newDate.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true }).split(' ');
    var formattedTime = currentTime[0] + ":" + currentTime[1];
    console.log(selectedDate + " " + formattedTime);
    return selectedDate + " " + formattedTime;

  }




}
