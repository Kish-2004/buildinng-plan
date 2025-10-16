import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { DatePipe } from '@angular/common'
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';


import { imgData } from '../../../CONSTANTS/paymentConstant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PaymentReceiptBankService } from 'src/app/services/paymentReceiptBank.service';

@Component({
  selector: 'app-paymentReciptDownload',
  templateUrl: './paymentReciptDownload.component.html',
  styleUrls: ['./paymentReciptDownload.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class PaymentReciptDownloadComponent implements OnInit {
  activeUser: any;
  searchByReqId!: FormGroup
  spinerLoader: boolean = false;
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog,
    private router: Router,
    public datepipe: DatePipe,
    private _paymentReceipt:PaymentReceiptBankService
  ) { }
  ngOnInit() {
    this.dialogRef.closeAll()
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    this.activeUser = data.mcdApplicationUser.biometricId;
    this.buildSearchByReqId();

    this.result = history.state?.res;
    // this.result = this.DUMMY_OBJ;

    this.FEE_TYPE = String(this.result?.feeType) || 'Z';
    console.log('---------------------', this.result);
    
  }

  buildSearchByReqId() {
    this.searchByReqId = this.fb.group({
      requestId: ['', [Validators.required]]
    });
  }
  searchReqID() {
    let data={
      "buildingPlanReqDetailGenId": `${this.searchByReqId.value}`,
      "createdBy": `${this.activeUser}`
    }
    console.log("haslkdfh", data)
  }
  searchByReqSubmit() {
  }
  clearInput() {
    this.searchByReqId.get('searchByReqId')?.reset();
    // this.searchByReqId.get('searchByRequstID')?.reset();
  }






  state: any;
  // constructor() { }
  FEE_TYPE = ''
  name = 'Payment Receipt ';
  base64 = '';
  result: any;
  yStart: any;

  updateY(y: any) {
    this.yStart += y;
  }

  public downloadAsPDF() {
    this._paymentReceipt.downloadAsPDF(this.result);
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
    //   receiptDate,
    // } = this.result;

    // autoTable(doc, {
    //   startY: 190,
    //   html: '#info-table',
    //   didDrawCell: function (data) {
    //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //       autoTable(doc, {
    //         body: [['RECEIPT NO.: ', receiptNo]],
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
    //             ownerName,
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
    // doc.save('payment_receipt');
  }

  getJSON() {
    return this.result?.buildingPlanReqDetailId;
  }

  fileDownload() {
    var a = document.createElement('a');
    a.href = this.base64;
    a.download = 'base64ToPdf.pdf';
    a.click();
  }
  // ngOnInit() {
  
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
  //     otherCharges1,
  //     otherCharges2,
  //     otherCharges3,
  //     saralPlanFee,
  //     wasteCharge,//
  //     developmentCharge,//
  //     interestCharges,
  //     compensatoryAndRegulatoryCharge,
  //     adminItCharges,
  //     plinthFee,
  //     cessCharge,//
  //     totalAmountPayable,
  //     stackingCharge,
  //     bettermentCharge,//
  //     levy,//
  //     additionalLevy,//
  //     conversionCharge,//
  //     parkingCharge,//
  //     djbWaterSewerageCharges,
  //     permitFee,
  //     infrastructureUpgradationCharges,
  //     externalDevelopmentCharges,

  //   } = obj;

  //   if (obj.feeType == 'Z' || obj.feeType == '2') {

  //     return [
  //       [
  //         'S. No.',
  //         'Type of charges ',
  //         'Amount ',
  //         'Type of charges ',
  //         'Amount ',
  //         'Type of charges ',
  //         'Amount ',
  //       ],
  //       [
  //         '1',
  //         'Stacking Charges',
  //         stackingCharge,
  //         'Labour Cess Charges',
  //         cessCharge,
  //         'Sewer Infrastructure Charges',
  //         djbWaterSewerageCharges,
  //       ],
  //       ['2', 'Permit Fee', permitFee, '', '', '', ''],
  //       ['2', 'Plinth Fee', plinthFee, '', '', '', ''],

  //       ['2', 'Betterment Charges', bettermentCharge, '', '', '', ''],
  //       ['3', 'Levy Charges', levy, '', '', '', ''],
  //       ['4', 'Addl. Levy Charges', additionalLevy, '', ''],
  //       ['5', 'Conversion Charges', conversionCharge, '', '', '', ''],
  //       [
  //         '6',
  //         'Parking Charges',
  //         parkingCharge,
  //         '',
  //         '',
  //         '',
  //         '',
  //       ],
  //       ['6', 'C & D Charges', parkingCharge, '', '', '', ''],
  //       ['8', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
  //       ['9', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
  //       ['10', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
  //       ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
  //       ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
  //       ['13', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
  //       ['14', 'Other Charges - 1 (Remarks)', otherCharges1, '', '', '', ''],
  //       ['15', 'Other Charges – 2 (Remarks)', otherCharges2, '', '', '', ''],
  //       ['16', 'Other Charges – 3 (Remarks)', otherCharges3, '', '', '', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable, '', '', '', '', ''],
  //     ];
  //   }
  //   else if (obj.feeType == 'P') {
  //     return [
  //       [
  //         'S. No.',
  //         'Type of charges',
  //         'Amount',
  //         'Type of charges',
  //         'Amount',
  //       ],
  //       [
  //         '1',
  //         'C & D Charges',
  //         wasteCharge,
  //         'Labour Cess Charges',
  //         cessCharge,
  //       ],
  //       ['2', 'Plinth Fee', plinthFee, '', ''],
  //       ['3', 'Saral Plan Fee', saralPlanFee, '', ''],
  //       [
  //         '4',
  //         'Development Charges (U/R Colony)',
  //         developmentCharge,
  //         '',
  //         '',
  //       ],
  //       ['5', 'Interest Charges (U/R Colony)', interestCharges, '', ''],
  //       [
  //         '6',
  //         'Compensatory / Regulatory Charges',
  //         compensatoryAndRegulatoryCharge,
  //         '',
  //         '',
  //       ],
  //       ['7', 'Admin/IT Charges ', adminItCharges, '', ''],
  //       ['8', 'Other Charges', otherCharges1, '', ''],
  //       ['9', 'Other Charges - 1', otherCharges2, '', ''],
  //       ['10', 'Other Charges - 2', otherCharges3, ''],
  //       ['', 'TOTAL CHARGES', '', 'TOTAL CHARGES', ''],
  //       ['', '', '', 'GRAND TOTAL', totalAmountPayable],
  //     ]
  //   }
  //   else {
  //     return [
  //       [
  //         'S. No.',
  //         'Type of charges',
  //         'Amount',

  //       ],
  //       [
  //         '1',
  //         'Permit Fee',
  //         permitFee,
  //       ],
  //       [
  //         '', 'GRAND TOTAL', permitFee
  //       ]
  //     ]
  //   }
  // }

  // getPaymentName(feeType: string) {
  //   if (feeType === 'P') {
  //     return 'Saral Plan Fee'
  //   }
  //   if (feeType === 'Z') {
  //     return 'Upto 500 Plan Fee'
  //   }
  //   if (feeType == '1') {
  //     return 'Sanction Permit Fee'
  //   }
  //   if (feeType == '2') {
  //     return 'Sanction Plan Fee'
  //   }
  //   return ''
  // }

  DUMMY_OBJ: any =
    {
      "obpBildingPlanCommonFeeDetailGenId": 150229,
      "buildingPlanReqDetailGenId": 301335,
      "buildingPlanReqDetailId": "20000743",
      "receiptNo": 0,
      "feeType": "2",
      "receiptDate": "2023/03/10 12:44:19 PM",
      "ownerName": "ghjg jhdhttyhfgdsfd gsdgsdhytjujytythfgsdtr grsfeqafqfdsfdsgregfdvs dfgreytrgfsdsdgtr tretretreefdsvfbbn hjuikolplkihgdfsfdgsd retgfdgstrafxcbvc dfsergre efdgfd gfdgdfsgsderewrewefdsfdgsyhtjdfghdsdfaetew ",


      "ownerAddress": "fdfdmebfnmdbsnmb dmsnfbasdwr das fa dsf asf asdf ds fe t re  f sdaf asf ds fas df sadf ewr ew rwerewr wer ",



      "mobileNo": "9090908767",
      "transactionNo": "0940948105020370380",
      "emailId": "gjhhg@ghkjgjkh",
      "transactionDate": "2023/03/10 12:44:19 PM",
      "amountReceived": 1003733.2,
      "permitFee": 0,
      "compoundingCharge": null,
      "preOccupancyCharge": null,
      "levy": 517675,
      "additionalLevy": 0,
      "bettermentCharge": 165859,
      "stackingCharge": 39350,
      "wasteCharge": 57136.2,
      "conversionCharge": null,
      "parkingCharge": null,
      "developmentCharge": 0,
      "interestCharges": 0,
      "otherCharge": 0,
      "cessCharge": 213213,
      "plinthFee": 500,
      "completionFee": null,
      "revisedPermitFee": null,
      "total": null,
      "totalAmountPayable": 1003733.2,
      "saralPlanFee": null,
      "revalidationCharges": null,
      "otherCharges1": 0,
      "otherCharges1Remarks": "",
      "otherCharges2": 0,
      "otherCharges2Remarks": "",
      "otherCharges3": 0,
      "otherCharges3Remarks": "",
      "compensatoryAndRegulatoryCharge": 0,
      "djbWaterSewerageCharges": null,
      "receiptName": null,
      "receiptUUID": null,
      "adminItCharges": 10000,
      "infrastructureUpgradationCharges": 0,
      "externalDevelopmentCharges": 0,
      "receiptByteCode": null
    }
}
