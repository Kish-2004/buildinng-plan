import { Component } from '@angular/core';
// import { imgData } from '../../CONSTANTS/paymentConstant';
import { imgData } from '../../../CONSTANTS/paymentConstant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-registration-payment-success',
  templateUrl: './registration-payment-success.component.html',
  styleUrls: ['./registration-payment-success.component.scss']
})
export class RegistrationPaymentSuccessComponent {
  state: any;
  apiConstant = API_PATH;
  registrationType: any;
  isRenewal:boolean = false;
  user = JSON.parse(localStorage.getItem('userData') || "{}");
  // user = JSON.parse(localStorage.getItem('userData') || "{}");
  constructor(private service: McdService,
    private route: ActivatedRoute) {
    this.route.params.subscribe(params => {
      this.registrationType = params['userType'];
    });
    // this.isRenewal = (service.getPaymentType()=='SE Registration Renewal')?true:false;
    this.isRenewal = (this.user?.mcdApplicationUser?.isActive=='R')?true:false;
    // console.log("test 29/07 ===  "+service.getPaymentType());
  //   let renewal = service.getRenewal()
  //   if(renewal == 'R'){
  //     this.isRenewal = true;
  // }
  }
  name = 'Payment Receipt ';
  base64 = '';
  result: any;
  yStart: any;
  getStatusType: any
  // getGenID: any;
  // FEE_TYPE = ''

  updateY(y: any) {
    this.yStart += y;
  }

  public downloadAsPDF() {
    const {
      receiptNumber,
      transactionDate,
      reciptDate,
      loginId,
      fullName,
      emailId,
      mobileNo,
      amount,
      residentialAddress,
      transactionNumber,
      paymentType,
      obpSeRegistrationStatusId,
    } = this.result;



    var doc = new jsPDF('l', 'pt', [800, 750]);
    var pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    var imageWidth = 275; // Adjust this based on your image width
    var centerX = (pageWidth - imageWidth) / 2;
    doc.addImage(imgData, 'PNG', centerX, 50, 275, 120, undefined, 'FAST');
    doc.setFont('helvetica');
    doc.setFontSize(14);
    const getReceiptName = paymentType;
    doc.text(getReceiptName, pageWidth / 2, 195, {
      align: 'center',
    });
    const textWidth = doc.getStringUnitWidth(getReceiptName) * 14; // Assuming font size
    const startX = pageWidth / 2 - textWidth / 2;
    const endX = pageWidth / 2 + textWidth / 2;
    const y = 197; // Adjust the y-coordinate as needed
    doc.line(startX, y, endX, y);

    autoTable(doc, {
      startY: 220,
      html: '#info-table',
      useCss: true,
      didDrawCell: function (data) {
        if (data.column.dataKey === 0 && data.cell.section === 'body') {
          autoTable(doc, {
            body: [['RECEIPT NO.: ' + receiptNumber, 'RECEIPT DATE: ' + reciptDate]],
            startY: data.cell.y + 20,
            theme: 'grid',
            styles: {
              fontSize: 10,
              cellWidth: 'wrap',
              fontStyle: 'bold',
              valign: 'middle',
              // lineWidth: 0.5,
            },
          });
        }
      },
      columnStyles: { 2: { cellWidth: 200 } },
      bodyStyles: { minCellHeight: 6 },
      didDrawPage: (d) => {
        this.yStart = d?.cursor?.y
        console.log("this.yStart", this.yStart)
      },
    });

    const title = this.getPaymentName(this.result.obpSeRegistrationStatusId)
    const updateY = this.updateY.bind(this);
    autoTable(doc, {
      startY: this.yStart + 21,
      html: '#product-table',
      useCss: true,
      didDrawCell: function (data) {
        if (data.column.dataKey === 0 && data.cell.section === 'body') {
          autoTable(doc, {
            body: [
              ['Name:', `${fullName}`, 'Payment For', paymentType],
              ['Residential Address', residentialAddress, 'Payment Mode', 'Online'],
              ['Mobile Number', mobileNo, 'Transaction No.', transactionNumber],
              ['Email ID', emailId, 'Transaction Date', transactionDate],
              ['User Reg No', loginId, 'Amount Received ', amount],
            ],
            startY: data.cell.y + 20,
            theme: 'grid',
            styles: {
              fontSize: 10,
              cellWidth: 'wrap',
              fontStyle: 'bold',
              valign: 'middle',
              lineWidth: 0.5,
            },
            bodyStyles: { minCellHeight: 6 },
            //columnStyles: { 5: { cellWidth: 40 } },
            columnStyles: {
              0: {
                cellWidth: 125,
              },
              1: {
                cellWidth: 205,
              },
              2: {
                cellWidth: 140,
              },
              3: {
                cellWidth: 250,
              },
            },
            didDrawPage: (d) => {
              updateY(d?.cursor?.y)
            },
          });
        }
      },
    });





    this.base64 = doc.output('datauristring');
    // doc.save('payment_receipt');
    doc.save(`${this.result.paymentType}-Receipt_${this.result.loginId}`);
    this.savePaymentRecipt(this.base64, this.result.amount);
    console.log("payment testing", this.result.obpSeRegistrationStatusId)
  }

  savePaymentRecipt(base64File: any, amount: any) {
    console.log("test 123  ================" + this.result.structuralEngineerRegistrationGenId)
    console.log("test 1234 ================" + this.result)
    let file = base64File.split(',')
    let JsonData = (this.registrationType == "SE") ? ({
      "structuralEngineerRegistrationGenId": this.result.structuralEngineerRegistrationGenId,
      "receiptName": `${amount == '100' ? 'SE-Registration-Fee-Recipt' : 'SE-License_Fee-Recipt'}`,
      "receiptByteCode": `${file[1]}`
      // "dmsReceiptDetails": {
      //   "docContentType": "pdf",
      //   "docFileName": `${this.result.receiptName}-Receipt_${this.result.loginId}`,
      //   "docByteStream": `${file[1]}`
      // }
    }) : ({
      "registrationGenId": this.result.registrationGenId,
      "receiptName": 'RegistrationReceipt-Architect',
      "receiptByteCode": `${file[1]}`
    })
    console.log("JsonData", JsonData)
    let apiPath = (this.registrationType == "SE") ? this.apiConstant.Registration.saveReceiptDetails : this.apiConstant.Registration.saveRegistrationAesReceiptDetails;
    this.service
      .postService(apiPath, JsonData)
      .subscribe(
        (res: any) => {
          console.log("payment res", res)
        },
        (error) => {
          console.log("reciept not save")
        }
      );
  }



  getJSON() {
    return this.result?.loginId;
  }

  fileDownload() {
    var a = document.createElement('a');
    a.href = this.base64;
    a.download = 'base64ToPdf.pdf';
    a.click();
  }
  ngOnInit() {

    this.result = history.state?.res
    console.log("test 1233445 ==== " + this.result)
    this.startWorkFow();
    //this.result = this.DUMMY_OBJ;

    // if (history.state?.res?.obpCompletionPrintReceiptDetail) {
    //   this.result = history.state?.res?.obpCompletionPrintReceiptDetail;
    // } else {
    //  // this.result = history.state?.res
    //   this.result = this.DUMMY_OBJ
    // }




  }
  ngAfterViewInit() {
    this.downloadAsPDF();
  }

  startWorkFow() {
    let JSON = (this.registrationType == "SE") ? ({
      "seRegistrationGenId": this.result.structuralEngineerRegistrationGenId,
      "regUserName": (!this.isRenewal)?"SE":"SERENEWAL",
      "regType": (!this.isRenewal)?"FRESH":"RENEWAL",
      "seRegUserLoginId": this.result.loginId
    }) : ({
      // "userRegLoginId": this.result.loginId,
      // "regUserName": this.result.fullName,
      // "paymentDate": this.result.transactionDate,
      // "loginId": this.result.loginId,
      // "regUserType": this.result.registrationType,
      // "status": this.result.status
      "registrationGenId": this.result.registrationGenId,
      "regUserName": this.result.registrationType,
      "regType": (!this.isRenewal)?"FRESH":"RENEWAL",
      "regUserLoginId": this.result.loginId

      // "loginId": this.result.loginId,
      // "regUserLoginId": this.result.loginId,
      // "registrationGenId": this.result.registrationGenId,
      // "buttonActivity": "submit",
      // "remark": "",
      // "regUserName": this.result.registrationType,
      // "regType": "Fresh",
      // "submitDocuments": true,
      // "verifiedDocuments": true,
      // "rejectionRemark": "",
      // "assignTo": "",
      // "dashboardName": "",
      // "reject": true,
      // "referBack": true,
      // "rework": true,
      // "submitRejection": true,
      // "approve": true,
      // "submit": true
    })
    console.log("JSON====", JSON);
    let apiPath = (this.registrationType == "SE") ? this.apiConstant.Registration.startWorkFlow : this.apiConstant.Registration.AESStartWorkFlow
    this.service
      .postService(apiPath, JSON)
      .subscribe(
        (res: any) => {
          console.log("payment res", res)
        }
      );
  }


  getPaymentName(obpSeRegistrationStatusId: string) {
    if (obpSeRegistrationStatusId === '138') {
      return this.result.paymentType
    }

    return ''
  }





  DUMMY_OBJ: any = {
    "receiptNo": "75198",
    "receiptNumber": 75200,
    "paymentType": "SE Registration",
    "receiptName": "SE Registration Fee",
    "residentialAddress": "B-54 chhalera Gali no 3 Noida sector 44 Uttar Pradesh 201301",
    "mobileNo": "9990966385",
    "transactionNumber": "3501099044411107",
    "transactionNo": "3501099044411107",
    "emailId": "aniketsingh2003@gmail.com",
    "transactionDate": "08/03/2024 04:12 pm",
    "loginId": "se/0842",
    "amount": 100.00,

    "firstName": "Ramesh",
    "middleName": "kumar",
    "lastName": "Jha",
    "obpSeRegistrationStatusId": "138",
    "structuralEngineerRegistrationGenId": 10031,
    "aadharNumber": 868686888857,
    "adressProofDocId": null,
    "affidavitDocId": null,
    "altEmailId": "anni@hm.in",
    "birthDate": "1990-08-11",
    "createDtm": "2024-03-08T10:33:42.176+00:00",
    "dedebarredOrgnisation": "yes",
    "transactionDtm": "2024-03-08T10:40:11.937+00:00",
    "fullName": "Ramesh kumar Jha",

    "reciptDate": "08/03/2024",
    "landlineNo": "2244364364",
    "panNumber": "BRIPK3526P",
    "officeAddressId": 501132,
    "professionalCategory": "SE",
    "relation": "Son Of",
    "updateDtm": "2024-03-08T10:40:11.937+00:00",
    "userStatus": null,
    "salutation": "Mr.",
    "relationName": "*******sd",
    "nationality": "Indian",
    "securityQuestion": 2,
    "securityAnswers": "Rocky",
    "shortProfileRemark": "Message box testing for Short Profile of Experience dfgsdgsd gdgdgdsg gdgdgd gdgdsgdg gdgdsgdg gdgdsgdg",
    "earlierRegister": "yes",
    "status": "P",

    "degreeDocId": null,
    "erpPaymentId": null,
    "expCetificateDocId": null,
    "firstYearDocId": null,
    "flag": "1",
    "fourthYearDocId": null,
    "highCertificateDocId": null,
    "password": "bPzBPF/rsPPlnGf7SKiEEw==",
    "photoDocId": null,
    "photographDocId": null,
    "processInstanceGenId": 0,
    "remark": null,
    "renewalVersion": 0,
    "requestType": "F",
    "residentialAddressId": 501131,
    "secondYearDocId": null,
    "thirdYearDocId": null,
    "twelthCertificateDocId": null,
    "receiptUuid": null,

  }
}



