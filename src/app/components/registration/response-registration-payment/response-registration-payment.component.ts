import {Component} from '@angular/core';
import {McdService} from 'src/app/services/mcd.service';
import * as CryptoJS from 'crypto-js';
import {API_PATH} from 'src/app/utility/reference/api-constant';
import {ActivatedRoute, Router} from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { LoadingPopupComponent } from '../../common-components/loading-popup/loading-popup.component';

@Component({
  selector: 'app-response-registration-payment',
  templateUrl: './response-registration-payment.component.html',
  styleUrls: ['./response-registration-payment.component.scss']
})
export class ResponseRegistrationPaymentComponent {
 // roleId:any
 registrationType:any;
 isRenewal:boolean = false;
 user = JSON.parse(localStorage.getItem('userData') || "{}");
  constructor(private route: ActivatedRoute,
    private service: McdService,
    private router: Router,
    private dialogRef: MatDialog
  ) {
    // let data: any = localStorage.getItem('userData');
    // data = JSON.parse(data);
    // this.roleId = data.role
    // console.log("this.roleId=====",this.roleId);
    this.route.params.subscribe(params => {
      this.registrationType=params['userType'];
    });
    this.isRenewal = (this.user?.mcdApplicationUser?.isActive=='R')?true:false;
  //  let renewal = service.getRenewal()
  //  if(renewal == 'R'){
  //      this.isRenewal = true;
  //  }
   // console.log("test renewal =======  "+this.isRenewal+"    "+service.getRenewal()+"    "+this.user?.mcdApplicationUser?.isActive)
  }


  TRUNCATED_ARRAY = ["remark", "transactionNumber", "txnBankAuthID"]
  TRUNCATE_LENGTH: any = {
    "remark": 125,
    "transactionNumber": 19,
    "txnBankAuthID": 8,
  }

  i = ""
  KEY = "axisbank12345678"
  // KEY = "^T5dwGiXt@9RVnJ*"
  JWTTOKEN = ""



  FINAL_STRING: any = {
    // "txnBankAuthID": "",
    // "statusCode": "",
    // "remark": "",
    // "transactionNumber": "",
    // "transactionTime": "",
    // "PMD": "",
    // "RID": "",
    // "version": ""

    "remark": "",
    "transactionNumber": "",
    "transactionTime": "",
    "rid": "",
    "paymentMode": "",
    "version": "1",
    "corpCode": "",
    "type": "",
    "reqId": "", 
    "currency": "",
    "txnAmount": "",
    "txnBankAuthID": "",
    "statusCode": ""

  }


  // corpCode:  "7160"
  // currency:  "INR"
  // paymentMode:  "CD"
  // remark:  "success"
  // reqId:   "10121"
  // rid:   "1201987"
  // statusCode:  "000"
  // transactionNumber:  "0767258940169103945"
  // transactionTime:   "2024/03/06 11:34:40 AM"
  // txnAmount:   "100.00"
  // txnBankAuthID:  "1003604"
  // type:  "332"
  // version: ""

//   {
//     "remark": "success",   -- ok
//     "txnAmount": "100", -- ok
//     "statusCode": "000"  -- ok
//     "paymentMode": "CD",   -- ok
//     "version": "1",  -- ok
//     "corpCode": "7160",   -- ok
//     "type": "332",   -- ok
//     "currency": "INR",    -- ok
//     "transactionNumber": "3501099044411107",
//     "transactionTime": "2023/07/11 10:12:40 PM",
//     "rid": "1201504", ---- this is gen id after url extraction.
//     "reqId": "10031", -- Gen Id of Se (present in se Detail Json.
//     "txnBankAuthID": "970878",
// }

  reRoute() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams:
      {

      },
      replaceUrl: true,
    });
  }
  QUERY_PARAMS: any
  ngOnInit() {
    this.dialogRef.open(LoadingPopupComponent, { disableClose: true });
    this.QUERY_PARAMS = this.route.snapshot.queryParamMap
    console.log("this.query params", this.QUERY_PARAMS);

    this.decode()

    console.log("removing params");
   // this.reRoute()

    this.sendJSON()
  }

  decode() {
    this.i = this.QUERY_PARAMS.params["i"];
    this.i = this.i.split(' ').join('+')
    console.log("axis bank i token---> ", this.i);
    var secretkey = this.KEY;
    var key = CryptoJS.enc.Utf8.parse(secretkey);

    var decrypted = CryptoJS.AES.decrypt(this.i, key, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    const finalString = decrypted.toString(CryptoJS.enc.Utf8);
    var properties = finalString.split('&');

    var obj: any = {};

    properties.forEach(function (property) {
      var tup = property.split('=');
      obj[tup[0]] = tup[1];
    });
    console.log("decrypted obj---> ", obj);
    this.FINAL_STRING = {
      "remark": obj["RMK"],
      "transactionNumber": obj["TRN"],
      "transactionTime": obj["TET"],
      // "rid": obj["RID"],
      "rid": obj["RID"],
      "paymentMode": obj["PMD"],
      "version": "1", 
      "corpCode": obj["CID"],
      "type": obj["TYP"],
      "reqId": obj["CRN"],
      "currency": obj["CNY"],
      "txnAmount": obj["AMT"],
      "txnBankAuthID": obj["BRN"],
      "statusCode": obj["STC"],
    }

    for (const key of Object.keys(this.FINAL_STRING)) {
      if (this.TRUNCATED_ARRAY.includes(key)) {

        this.FINAL_STRING[key] = this.getTrimmedValue(this.FINAL_STRING[key], this.TRUNCATE_LENGTH[key])
      }
      this.FINAL_STRING[key] = this.nullToUnknown(this.FINAL_STRING[key]);
    }
    console.log("", this.FINAL_STRING);
  }

  nullToUnknown(val: any) {
    if (!val) return "";
    return val
  }

  getTrimmedValue(val: any, maxLength: any) {
    if (!val || val.trim().length == 0 || val.length == 0) {
      return "No Value Returned"
    } else if (val.length > maxLength) {
      return val.substring(0, maxLength)
    }
    return val
  }


  redirect(res: any) {
    this.dialogRef.closeAll();
    if(this.registrationType=="SE"){
      this.router.navigate(['user-registration/SE/payment/success'], {
        state: {
          res,
        }
      });
    }else if(this.registrationType=="Supervisor"){
      this.router.navigate(['user-registration/Supervisor/payment/success'], {
        state: {
          res,
        }
      });
    }else if(this.registrationType=="Engineer"){
      this.router.navigate(['user-registration/Engineer/payment/success'], {
        state: {
          res,
        }
      });
    }
    else{
      this.router.navigate(['user-registration/AES/payment/success'], {
        state: {
          res,
        }
      });
    }
    // if (this.roleId.includes("25-04")) {
    //   this.router.navigate(['user-registration/SE/payment/success']);
    // }
    // else{
    //   this.router.navigate(['../user-registration/SE/payment/success'], {
    //     state: {
    //       res,
    //     }
    //   });
    // }


  }


  sendJSON() {
    console.log("-----------", this.FINAL_STRING);
    // Hello Test console.log("------------------------------------>>>",this.FINAL_STRING.paymentMode=="NR")\
    if(this.FINAL_STRING.paymentMode=="NR"){
      this.router.navigateByUrl('/main');
      this.dialogRef.open(LoadingPopupComponent, { disableClose: false});
    }
    console.log("test re222828==== "+this.isRenewal)
    let apiPath:any
    if(this.registrationType=="SE"){
       apiPath = this.isRenewal?API_PATH.Registration.renewalPaymentDetails:API_PATH.Registration.registrationPaymentDetails
    }else{
      apiPath = this.isRenewal?API_PATH.Registration.renewalPaymentDetailsAes:API_PATH.Registration.registrationPaymentAesDetails
    }
    //let apiPath=(this.registrationType=="SE")?this.isRenewal?API_PATH.Registration.renewalPaymentDetails:API_PATH.Registration.registrationPaymentDetails:API_PATH.Registration.registrationPaymentAesDetails;
    // let apiPath = (this.registrationType === "SE") 
    // ? (this.isRenewal 
    //     ? API_PATH.Registration.renewalPaymentDetails 
    //     : API_PATH.Registration.registrationPaymentDetails) 
    // : (this.registrationType === "AES"
    //     ? API_PATH.Registration.renewalPaymentDetailsAes
    //     : API_PATH.Registration.registrationPaymentAesDetails);
    this.service.postJSON(apiPath, this.FINAL_STRING).subscribe((res: any) => {
      console.log("res------------>", res);
      console.log("test payment Type  29/07 ==== "+res.paymentType);
      this.service.setPaymentType(res.paymentType);

      if (res.error == null) {
        console.log("Saved successfully--------------------------------", res);
        this.redirect(res)
      }
    }, error => {
      console.log("error-------------------:", error);
      console.log("error.message---------------------", error.message);
    });

    // this.router.navigateByUrl('/main/success');
  }

}

