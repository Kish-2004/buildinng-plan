import {ChangeDetectorRef, Component,ViewChild,ElementRef } from '@angular/core';
import {FormBuilder,FormGroup,Validators,FormArray,Form,FormControl} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute} from '@angular/router';
@Component({
  selector: 'app-railway-dashboard',
  templateUrl: './railway-dashboard.component.html',
  styleUrls: ['./railway-dashboard.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class RailwayDashboardComponent {
  @ViewChild('myInput') myInputVariable:any;
  @ViewChild('approveField') approveField:any;
  nocRejectedStatus!: FormGroup;
  nocApproved!: FormGroup;
  requestId:any='';
  reqGenID:any='';
  selectedIndex = 1;
  selectConfirm: boolean = true;
  statusRejected:boolean = false;
  statusApproved:boolean = false;
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    // private service: McdService,
    private fb: FormBuilder,
    // private router: Router,
    // private activatedRoute: ActivatedRoute,
    //private cdr: ChangeDetectorRef,
    // private location: Location,
     private dialogRef: MatDialog
  ) { }

  ngOnInit(): void {
    //--form builds
    //this.buildDisclaimerForm();
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID; 
    this.rejectedFormValidate();
    this.approvedFormValidate() ;
   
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
      remarks: new FormControl('', [       
        Validators.maxLength(200),
      ]),
      dateOfNocfilled: new FormControl('', [Validators.required]),
      statusSuccess: this.documentForm(),
    });
  }


  getListValues(status:string,arrList: any): FormArray {
    if(status=='approved')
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
        docFileName:fileData.name,
        docContentType:fileData.name.split(".")[1],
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
        docFileName:fileData.name,
        docContentType:fileData.name.split(".")[1],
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

  approvedBtn(){
   this.statusApproved = true;
   this.statusRejected = false;
   this.formRejectedReset();
  }

  formRejectedReset(){
    this.nocRejectedStatus.reset();
   if(this.myInputVariable != undefined && this.myInputVariable.nativeElement.value != ''){
      this.myInputVariable.nativeElement.value = ''
    }   
    this.statusRejected = false;
  }

  rejectedBtn(){
    this.statusApproved = false;
    this.statusRejected = true;
  }

  formAcceptedReset(){
    console.log(this.approveField);
    this.nocApproved.reset();
   if(this.approveField != undefined && this.approveField.nativeElement.value != ''){
      this.approveField.nativeElement.value = ''
    }   
    this.statusApproved = false;
  }

  requestRejeted(){
    console.log(this.nocRejectedStatus.value);
  }
  requestAccepted(){
    console.log(this.nocApproved.value);
  }


}
