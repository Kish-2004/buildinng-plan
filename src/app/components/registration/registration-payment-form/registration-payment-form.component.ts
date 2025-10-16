import { AfterViewInit, Component, HostListener, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, } from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { FormControl, } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog'
import { LoadingPopupComponent } from '../../common-components/loading-popup/loading-popup.component';
import { RegistrationService } from '../registration.service';

@Component({
  selector: 'app-registration-payment-form',
  templateUrl: './registration-payment-form.component.html',
  styleUrls: ['./registration-payment-form.component.scss']
})
export class RegistrationPaymentFormComponent implements OnInit, AfterViewInit {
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
    "appId": "11004",
    "applUserId": "",
    "paymentGatewayBankName": "AXIS",
    "paymentMode": "",
    "requestId": ""
  };
  iRequestAES: any = {
    "appId": "11004",
    "applUserId": "",
    "paymentGatewayBankName": "AXIS",
    "paymentMode": "",
    "requestId": "",
    "txnAmount": ""
  };
  getDataFromNavigation: any;
  state: any;
  jsonData: any
  registrationType:any;
  paymentStatusCode:any;
  constructor(
    private router: Router,
    private mcdService: McdService,
    private fb: FormBuilder,
     private dialogRef: MatDialog,
     private route: ActivatedRoute,
     public registrationService:RegistrationService
  ) {
    this.getDataFromNavigation = this.router.getCurrentNavigation()?.extras?.state;
    console.log("this.router.getCurrentNavigation()?.extras?.state", this.getDataFromNavigation);
    this.route.params.subscribe(params => {
      this.registrationType=params['userType'];
    });
    this.paymentStatusCode=registrationService.getPaymentStatus();



    // this.state = this.router.getCurrentNavigation()?.extras?.state;
    // if (!this.state?.requestId) {
    //   this.router.navigate(['/login'])
    // }
  }


  ngOnInit(): void {
    //this.loginId = 'se/0823';
    console.log("getDataFromNavigation", this.getDataFromNavigation);

    if (this.getDataFromNavigation !== undefined) {
      this.jsonData = {
        loginId: this.getDataFromNavigation.loginId,
        userType: this.getDataFromNavigation.userType,
        requestId: this.getDataFromNavigation.requestId,
      };
    }
    else {
      const user = JSON.parse(localStorage.getItem('userData') || "{}");
      let loginId = user.mcdApplicationUser.biometricId;
      let url = (this.registrationType=="SE")?"?loginId=" + loginId:"?loginID=" + loginId;
      if(this.registrationType=="SE"){
      this.mcdService.viewRegisterUserData(url)
        .subscribe(
          (res: any) => {
            console.log("ResponseOfViewPage", res['data']['seDeatils']);
            this.jsonData = {
              loginId: res['data']['seDeatils']['loginId'],
              userType: res['data']['seDeatils']['professionalCategory'],
              requestId: res['data']['seDeatils']['structuralEngineerRegistrationGenId'],
            }
            console.log("jsonData====", this.jsonData);
           // 
          }
        )
      }else{
        this.mcdService.viewRegisterUserAesData(url)
        .subscribe(
          (res: any) => {
            console.log("ResponseOfViewPage", res['data']['seDeatils']);
            this.jsonData = {
              loginId: res['data']['AES Deatils ']['loginId'],
              userType: res['data']['AES Deatils ']['professionalCategory'],
              requestId: res['data']['AES Deatils ']['registrationGenId'],
              // txnAmount: (this.registrationType=="Engineer")?this.getPaymentCost.amountStr:this.getPaymentCost.renewalFee
            }
            console.log("jsonData====", this.jsonData);
           // 
          }
        )
      }
      //this.state = this.getDataFromNavigation;
    }
    setTimeout(()=>{
      this.state = this.jsonData;
      console.log("this.state====1", this.state);
      let userRequestType = this.getDataFromNavigation?.userType || this.state?.userType
      // this.userToken=JWTToken.jwtToken;
       this.paymentcost(userRequestType);
    },1000)
   


    // if (!this.state?.loginId) {
    //   this.router.navigate(['/login'])
    // }
    // this.iRequest.registrationType = this.state?.userType;

    this.buildPaymentForm()
    this.buildMethodForm()

    // console.log("iRequest----------->>>>>>>>", this.iRequest);



  }

  ngAfterViewInit() {
    // console.log("Heeeeeeeeeeeeeeellllllllllllllllooooooooooo");

  }


  paymentcost(userType: any) {
    console.log("userType", userType);
    let requestData = {
      registrationType: (userType=="Supervisor")?"S":((userType=="Engineer")?"E":((userType=="Architect")?"A":userType)),
    }
    // let apiPath = (this.registrationType=="SE")?this.apiConstant.Registration.registrationPaymentCost:this.apiConstant.Registration.registrationPaymentCostAes;
    this.mcdService.postService(this.apiConstant.Registration.registrationPaymentCost, requestData).subscribe((res: any) => {
      console.log("responseData======", res);
      this.getPaymentCost = res.obpRegistrationFeeList;
      console.log("this.getPaymentCost======", this.getPaymentCost[0].securityFee);
      this.TOTAL= ((this.paymentStatusCode=="140")||(this.paymentStatusCode=="127") ||(this.paymentStatusCode=="111"))?this.getPaymentCost[0].amountStr:this.getPaymentCost[0].securityFee;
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
    this.mcdService.postBankName(this.apiConstant.Registration.bankURL, request).subscribe((res: any) => {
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
    if(this.registrationType=="SE"){
      this.iRequest.paymentMode = this.methodDetailsForm.value.methodName;
      this.iRequest.applUserId = this.jsonData.loginId;
      this.iRequest.requestId = this.jsonData.requestId;
      console.log("Amount", document.getElementById("amount"));
    }else{
      this.iRequestAES.paymentMode = this.methodDetailsForm.value.methodName;
      this.iRequestAES.applUserId = this.jsonData.loginId;
      this.iRequestAES.requestId = this.jsonData.requestId;
      // this.iRequestAES.txnAmount = this.getPaymentCost[0]?.amountStr;
      this.iRequestAES.txnAmount = this.TOTAL;
    }
    //this.iRequest.paymentCost = this.paymentDetailsForm.get('amount')?.value
    console.log("this.iRequest.paymentMode", (this.registrationType=="SE")?this.iRequest:this.iRequestAES);
    let apiURL = (this.registrationType=="SE")?API_PATH.Registration.paymentParamsSE:API_PATH.Registration.paymentParamsAES;
    let request = (this.registrationType=="SE")?this.iRequest:this.iRequestAES
    this.mcdService.getIValue(apiURL, request).subscribe((res: any) => {
      console.log("res----,", res);
      this.urlParameter = res.urlParameter
      this.isFormSubmitted = true;
      setTimeout(() => {
        this.dialogRef.closeAll();
        if(this.registrationType=="SE"){
          this.router.navigate(['main/se-registration-dashboard'], { replaceUrl: true });
        }else if(this.registrationType=="Supervisor"){
          this.router.navigate(['main/supervisior-registration-dashboard'], { replaceUrl: true });
        }else if(this.registrationType=="Engineer"){
          this.router.navigate(['main/engineer-registration-dashboard'], { replaceUrl: true });
        }
        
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
