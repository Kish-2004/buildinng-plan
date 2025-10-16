import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
//import { RegistrationService } from '../../registration/registration.service';

@Component({
  selector: 'app-fire-noc-payment-form',
  templateUrl: './fire-noc-payment-form.component.html',
  styleUrls: ['./fire-noc-payment-form.component.scss']
})
export class FireNocPaymentFormComponent {
  public selectedIndex: number = 0;
  public bankSelected: string = '';
  public bankOptions: any = [];
  paymentDetailsForm!: FormGroup;
  // bankDetailsForm!: FormGroup;
  methodDetailsForm!: FormGroup;
  methodSelected: string = "";
  apiConstant: any = API_PATH;
  isFormSubmitted = false;
  urlParameter = ""
  TOTAL: any = 0;
  paymentURL: string = '';
  getPaymentCost: any
  iRequest: any = {
    "appId": "11003",
    "appUserId": "",
    "paymentGatewayBankName": "AXIS",
    "paymentMode": "",
    "requestId": "",
    "txnAmount": ""
  };
  loginId:any;
  
  getDataFromNavigation: any;
  state: any;
  jsonData: any
  registrationType:any;
  paymentStatusCode:any;
  planGenId:any;
  userData: any;
  ownersDetails: any;
  constructor(
    private router: Router,
    private mcdService: McdService,
    private fb: FormBuilder,
     private dialogRef: MatDialog,
     private route: ActivatedRoute,
     //public registrationService:RegistrationService,

  ) {
    this.getDataFromNavigation = this.router.getCurrentNavigation()?.extras?.state;
    this.paymentStatusCode=mcdService.getPaymentStatus();
    let userData: any = localStorage?.getItem('userData');
    this.loginId = JSON.parse(userData)?.mcdApplicationUser?.biometricId;
    this.planGenId=mcdService.getFireNoc()
    this.userData = userData
    if(this.paymentStatusCode == "138" || !this.paymentStatusCode){
    this.route.params.subscribe(params => {
      this.planGenId=params['planGenId'];
    });
  }
  }
  ngOnInit(): void {
    this.paymentcost();
    this.buildPaymentForm()
    this.buildMethodForm()
    //this.ownersData(this.planGenId)
    console.log("this is the plan Gen id---------------->",this.planGenId)
    console.log("user------------>",this.userData)
  }

  // ownersData(genId: any) {
  //   let url = API_PATH.fireNOC.ownerData;
  //   let parms={
  //     "planGenId":genId
  //   }
  //   //console.log(url);
  //   this.mcdService.getService(url,parms)
  //     .subscribe(
  //       (res: any) => {
  //        // console.log(res);
  //        setTimeout(() => {
  //          //this.spinerLoader = false;
  //        }, 1000);
  //        const splitdob = res[0].ownerDob.split('T')
  //        res[0].ownerDob = splitdob[0]
  //        this.ownersDetails = res[0];
  //        this.paymentStatusCode = this.ownersDetails.paymentStatusId
  //        this.registrationService.paymentFormStatus = this.ownersDetails.paymentStatusId
  //       // this.fireNocStatusData(this.ownersDetails?.['status']);
  //        //this.service.setPaymentType(this.ownersDetails.paymentStatusId)
  //       //  this.getRegistrationStatus.emit(this.ownersDetails.paymentStatusId);
  //       //  this.architectLoginId=this.ownersDetails?.['createdBy']
  //       //  this.spinerLoader = false;
  //       //   console.log("data we got:   "+this.ownersDetails);
  //       }
  //     )
  // }


  paymentcost() {
    let requestData = {
      registrationType: "DFS"
    }
    debugger
    this.mcdService.postService(this.apiConstant.fireNOC.getPaymentDetails, requestData).subscribe((res: any) => {
      console.log("responseData======", res);
      this.getPaymentCost = res.obpRegistrationFeeList;
      console.log("this.getPaymentCost======", this.getPaymentCost[0].licenceFee);
      this.TOTAL= (this.paymentStatusCode=="140") || (this.paymentStatusCode=="138") ?this.getPaymentCost[0].amountStr:this.getPaymentCost[0].licenceFee;
      this.paymentDetailsForm.get('amount')?.patchValue(this.TOTAL);
    });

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
    console.log("paymentDetailsForm", this.paymentDetailsForm.value);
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
    this.mcdService.postBankName(this.apiConstant.fireNOC.getPaymentBankDetails, request).subscribe((res: any) => {
      console.log("bnkPaymentModeList----,", res.bnkPaymentModeList);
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
      this.iRequest.paymentMode = this.methodDetailsForm.value.methodName;
      this.iRequest.applUserId = this.loginId;
      this.iRequest.requestId = this.planGenId;
      this.iRequest.txnAmount = this.TOTAL;
    let apiURL = API_PATH.fireNOC.getprepareGateway;
    let request = this.iRequest;
    this.mcdService.getIValue(apiURL, request).subscribe((res: any) => {
      console.log("res----,", res);
      this.urlParameter = res.urlParameter
      this.isFormSubmitted = true;
      setTimeout(() => {
        this.dialogRef.closeAll();
          this.router.navigate(['dfs-fire-noc/response'], { replaceUrl: true });
      }, 3000)
      if (res.error == null) {
         console.log("this.urlParameter ", this.urlParameter);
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

  cafTwoData(data: string) {

  }
}

