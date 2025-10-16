import {
  Component
} from '@angular/core';
import {
  McdService
} from 'src/app/services/mcd.service';
import * as CryptoJS from 'crypto-js';
import {
  API_PATH
} from 'src/app/utility/reference/api-constant';
import {
  ActivatedRoute, Router
} from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { LoadingPopupComponent } from '../common-components/loading-popup/loading-popup.component';

@Component({
  selector: 'app-response',
  templateUrl: './response.component.html',
  styleUrls: ['./response.component.scss']
})

export class ResponseComponent {
  constructor(private route: ActivatedRoute,
    private service: McdService,
    private router: Router,
    private dialogRef: MatDialog
  ) {

  }


  TRUNCATED_ARRAY = ["remark", "transactionNumber", "txnBankAuthID"]
  TRUNCATE_LENGTH: any = {
    "remark": 125,
    "transactionNumber": 19,
    "txnBankAuthID": 8,
  }

  i = ""
  // KEY = "axisbank12345678"
  KEY = "^T5dwGiXt@9RVnJ*"
  JWTTOKEN = ""



  FINAL_STRING: any = {
    "txnBankAuthID": "",
    "statusCode": "",
    "remark": "",
    "transactionNumber": "",
    "transactionTime": "",
    "PMD": "",
    "RID": "",
    "version": ""

  }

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
    this.reRoute()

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
      "version": "", // obj["version"],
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
    this.dialogRef.closeAll()

    this.router.navigate(['main/payment/success'], {
      state: {
        res,
      }
    });
  }


  sendJSON() {
    console.log("-----------", this.FINAL_STRING);
    console.log("------------------------------------>>>",this.FINAL_STRING.paymentMode=="NR")
    let paymentStatus=this.FINAL_STRING.paymentMode="NR"
    if(this.FINAL_STRING.paymentMode=="NR"){
      this.router.navigateByUrl('/main');
      this.dialogRef.open(LoadingPopupComponent, { disableClose: false});
    }

    this.service.postJSON(API_PATH.postJsonURL, this.FINAL_STRING).subscribe((res: any) => {
      console.log("res------------>", res);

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
