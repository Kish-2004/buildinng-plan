import {Component,HostListener,OnInit} from '@angular/core';
import { FormBuilder, FormGroup,} from '@angular/forms';
import {
  McdService
} from 'src/app/services/mcd.service';
import {
  API_PATH
} from 'src/app/utility/reference/api-constant';
import {
  FormControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog'
import { LoadingPopupComponent } from '../common-components/loading-popup/loading-popup.component';
@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.scss']
})
export class PaymentFormComponent implements OnInit {
  public selectedIndex: number = 0;
  public bankSelected: string = '';
  public bankOptions: any = [];
  paymentDetailsForm!: FormGroup;
  bankDetailsForm!: FormGroup;
  methodDetailsForm!: FormGroup;
  methodSelected: string = "";
  apiConstant: any = API_PATH;
  isFormSubmitted = false;
  urlParameter = ""
  userToken:any;
  paymentURL:string=''
  iRequest: any = {
    "zoneName": "Central123",
    "paymentMode": "",
    "txnAmount": "",
    "appId": "11014", // mcd_townplaning_web
    "paymentGatewayBankName": "AXIS",
    "requestId": "",
    "obpRequestType": "92",
    "applUserId": "",
    "buildingPlanReqDetailGenId": "",
    "jwtToken":"XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
  }
  TOTAL: any = 0;
  state: any;
  constructor(
    private router: Router,
    private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog
  ) {
    this.state = this.router.getCurrentNavigation()?.extras?.state;
    if (!this.state?.requestId) {
      this.router.navigate(['main/dashboard'])
    }
  }
  // @HostListener('window:beforeunload', ['$event'])
  // unloadNotification($event: any) {
  //   $event.returnValue = false;
  // }

  ngOnInit(): void {

    let tokens:any=localStorage.getItem('userData');
    this.userToken=JSON.parse(tokens)

    
    console.log("this.statethis.statethis.state", this.state);
    this.iRequest.buildingPlanReqDetailGenId = Number(this.state?.buildingPlanReqDetailGenId) || 0;
    this.iRequest.applUserId = this.state?.applUserId;
    this.iRequest.requestId = this.state?.requestId;
    this.iRequest.zoneName = this.state?.zone;
    this.iRequest.obpRequestType = (this.state?.modID == 2)? '102' : '92';
    // this.iRequest.jwtToken = this.userToken;
    this.TOTAL = this.state?.total || 0;
    this.iRequest.txnAmount = this.TOTAL;
    this.buildPaymentForm()
    this.buildMethodForm()

    console.log("iRequest----------->>>>>>>>", this.iRequest);


    
    // this.userToken=JWTToken.jwtToken;

  }

  incrementIndex() {
    this.selectedIndex = this.selectedIndex + 1;
  }
  decrementIndex() {
    this.selectedIndex = this.selectedIndex - 1;
  }

  buildPaymentForm() {


    this.paymentDetailsForm = this.fb.group({
      comment: "Fee Amount",
      amount: new FormControl(this.TOTAL),
      bankName: ""
    });
    this.paymentDetailsForm.get(['amount'])?.disable();
  }


  buildMethodForm() {
    this.methodDetailsForm = this.fb.group({
      methodName: ""
    })
  }


  submitPaymentForm() {

    console.log("payment form submitted");
    this.paymentDetailsForm.value.bankName = "AXIS";
    const request = {
      "paymentGatewayBankName": this.paymentDetailsForm.value.bankName,
    }
    this.service.postBankName(this.apiConstant.bankURL, request).subscribe((res: any) => {
      console.log("res----,", res.bnkPaymentModeList);
      // this.paymentURL=res.bnkPaymentModeList[0].paymentGatewayUrl
      // console.log("this.paymentURL",this.paymentURL)
      if (res.error == null) {
        this.bankOptions = res.bnkPaymentModeList;
      }
    }, error => {
      console.log(error);
      console.log("error.message", error.message);

    });

  }

  submitMethodForm() {


    this.iRequest.paymentMode = this.methodDetailsForm.value.methodName
    this.iRequest.jwtToken = this.userToken.jwtToken

    console.log("this.iRequestthis.iRequestthis.iRequestthis.iRequestthis.iRequest", this.iRequest);
    console.log("this.TOTAL", this.TOTAL);
    console.log("this.iRequest.paymentMode", this.iRequest);

    this.service.getIValue(API_PATH.paymentParams, this.iRequest).subscribe((res: any) => {
      console.log("res----,", res);
      this.urlParameter = res.urlParameter
      this.isFormSubmitted = true;
      this.dialogRef.open(LoadingPopupComponent);
      setTimeout(() => {
        this.dialogRef.closeAll();

        this.router.navigate(['main/dashboard'], { replaceUrl: true });
      }, 3000)
      if (res.error == null) {
        // console.log("this.urlParameter ", this.urlParameter);
        (document.getElementById("token") as HTMLInputElement).value = this.urlParameter;
        (document.getElementById("amount") as HTMLInputElement).value = this.TOTAL;

        var f: any = document.getElementById('BankFrom');
        var token: any = document.getElementById("token")
        var amount: any = document.getElementById("amount")


        console.log("generated token=", token.value);
        console.log("generated amount=", amount.value);

        console.log("generated form=", f);
        window.open('', '_self');
        f.submit();


      }
    }, error => {
      console.log(error);
      console.log("error.message", error.message);

    });



  }

  chooseBank(event: any) {
    if (!event.target.value) {
      this.bankSelected = "";
    } else {
      this.bankSelected = event.target.value;
    }
  }

  chooseMethod(event: any) {
    console.log(event.target.value);

    if (!event.target.value) {
      this.methodSelected = "";
    } else {
      this.methodSelected = event.target.value;
    }
  }

  valueChanged(event: any) {
    console.log("val is ", event.target.value);
  }
}
