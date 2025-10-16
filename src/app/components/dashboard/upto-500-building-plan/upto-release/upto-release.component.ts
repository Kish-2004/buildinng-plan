import { Component, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
  McdService
} from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { imgData } from '../../../../CONSTANTS/paymentConstant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PaymentReceiptBankService } from 'src/app/services/paymentReceiptBank.service';
@Component({
  selector: 'app-upto-release',
  templateUrl: './upto-release.component.html',
  styleUrls: ['./upto-release.component.scss']
})
export class UptoReleaseComponent {
  @Output() riskType: EventEmitter<any> = new EventEmitter();
  riskTypeParent: any
  LOADING = true;
  obj: any = {};
  REQ_GEN_ID: any;
  REQ_ID: any;
  USER = JSON.parse(localStorage.getItem('userData') || '{}');
  isPlanRelesedBtn: boolean = true;
  dashboardUser!: boolean;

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
  STATUS: any;
  statusString: any;
  isPlinthStatus: boolean = false;
  isPlinthOldGenId: any;
  getUrl: any;
  isPlinthURl: any;
  isRevisedSanctionUrl: any;
  constructor(
    private service: McdService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private paymentReceiptGen: PaymentReceiptBankService
  ) { }

  ngOnInit(): void {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqID;
    this.getUrl=this.activatedRoute.snapshot.routeConfig
    console.log("releasereleasereleasereleasereleasereleasereleaserelease", this.REQ_GEN_ID);

    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    this.service.postService(API_PATH.getStatus, request).subscribe((res: any) => {
      this.STATUS = res.statusId;
      this.statusString = res.statusDesc;
      this.isPlinthStatus = this.statusString.includes("Plinth")
      if (this.isPlinthStatus == true) {
        this.getOldGenID(this.REQ_GEN_ID)
      }
      if (this.isPlinthStatus == true) {
      }
      console.log("this.statusString", this.statusString.includes("Plinth"))
      console.log("statusssss", this.STATUS)
    });
    this.isPlinthURl=this.getUrl.path.includes("Plinth-Details");
    this.isRevisedSanctionUrl=this.getUrl.path.includes("revise-Details");
    setTimeout(() => {
      this.getPayment()
      this.getPaymentHistory()
      this.getPaymentReceiptDownload()
    }, 1000);

    if (this.USER.role.includes('22-11') 
    || this.USER.role.includes('22-12') 
    || this.USER.role.includes('22-2'))

    if(this.USER.role.includes('22-11') || this.USER.role.includes('22-12') || this.USER.role.includes('22-2')){
      this.dashboardUser = true;
    }
  }


  getOldGenID(reqGenID: any) {
    let request = `?buildingPlanReqDetailGenId=${reqGenID}`
    try {
      this.service.getServe(API_PATH.Plinth.plinthDeviationOldGenID + request).subscribe(
        (res: any) => {
          this.isPlinthOldGenId = res?.data[0].parentBuildingPlanReqDetailGenId
          console.log("getOldGenID0099", this.isPlinthOldGenId)
          console.log("getOldGenID0099", this.isPlinthOldGenId)
        }
      );
    } catch (error) {
      this.isPlinthOldGenId = this.REQ_GEN_ID
      console.log("getOldGenID0099", this.isPlinthOldGenId)
    }
  }
  getPayment() {
    const genId = this.isPlinthStatus === true ? this.isPlinthOldGenId : this.REQ_GEN_ID;

    this.service.getPaymentCharges(`${genId}`).subscribe(
      (res: any) => {
        this.LOADING = false;
        if (res?.data && res.data.length > 0) {
          this.obj = { ...this.obj, ...res.data[0] };
          console.log("payment------------------>", this.obj);
        } else {
          // Handle the case where the response data is null or the array is empty.
          // You can show an error message or take appropriate action.
        }
      },
      (error) => {
        console.error("API Error:", error);
        // Handle the error here, e.g., show an error message to the user.
      }
    );
  }
  // getPayment() {
  //   this.service.getPaymentCharges(`${this.isPlinthStatus==true?this.isPlinthOldGenId:this.REQ_GEN_ID}`).subscribe((res: any) => {
  //     this.LOADING = false;
  //     this.obj = { ...this.obj, ...res?.data[0] }
  //     console.log("payment------------------>", this.obj);

  //   })
  // }
  paymentHistoryDetails: any
  getPaymentHistory() {
    const request = {
      "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`
    }
    this.service.postService(API_PATH.paymentHistory, request).subscribe((res: any) => {
      console.log("payment history", res)
      // if (!res) return
      this.paymentHistoryDetails = res
      // console.log("this.getPaymentHistory",this.paymentHistoryDetails)
    })
  }
  // payment receipt download
  paymentReceiptDownload: boolean = false
  downloadBiteStreem: any
  getPaymentReceiptDownload() {
    let request = {
      "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`,
      "feeType": "Z"
    }
    this.service.postService(API_PATH.paymentReceiptDownload, request).subscribe((res: any) => {
      console.log("res", res)
      this.result = res
      this.getGenID = this.result?.buildingPlanReqDetailGenId;
      this.FEE_TYPE = this.result?.feeType;
      this.downloadBiteStreem = res;
      console.log("this.result", this.result)
      if (res.receiptUUID != null) {
        if (res.cessCharge == null || res.cessCharge == '' || res.cessCharge <= 0) {
          this.paymentReceiptDownload = false
        } else {
          this.paymentReceiptDownload = true

        }
      } else if (res.receiptUUID == null) {

        // console.log("String(this.result?.feeType) || 'Z'", this.result?.feeType)
        // console.log('---------------------', this.result);
        // this.downloadAsPDF();
      }
      // if(res.cessCharge!=null||res.cessCharge==''){
      //   this.paymentReceiptDownload=true
      //   this.downloadBiteStreem=res.receiptByteCode;
      // }
      // this.fileDownload(res)
    });
  }
  fileDownload(res: any) {
    let respose = res
    let contentType: string = 'PDF';
    console.log("byteStreem", res)
    var a = document.createElement("a");
    a.href = `data:application/${contentType};base64,` + respose
    a.download = `${name}.${contentType}`
    a.click();
  }
  planRelease() {
    let requestData = {
      "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`,
      "moduleTypeId": "3",
      "loginId": this.USER.mcdApplicationUser?.biometricId,
      "remark": "",
      "buttonActivity": "Plan Release",
      "correctionRequiredInDrawingFile": "",
      "rejectIdList": [],
      "otherRejectionRemark": ""
    }
    this.service.postService(API_PATH.workFlowCaf2, requestData).subscribe((res: any) => {
      console.log("released result ", res)
      this.router.navigate(['/main/dashboard'])

    })
  }

  getZoneName(data: any) {
    this.isPlanRelesedBtn = !data[3]
    this.riskType.emit(data[5]);
    this.riskTypeParent = data[5]
  }




  // payment receipt genrate function
  updateY(y: any) {
    this.yStart += y;
  }

  public downloadAsPDF(result:any) {
    this.paymentReceiptGen.downloadAsPDF(result)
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
    //   obpPrintReceiptGenId,
    //   receiptDate,
    // } = this.result;

    // autoTable(doc, {
    //   startY: 190,
    //   html: '#info-table',
    //   didDrawCell: function (data) {
    //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //       autoTable(doc, {
    //         body: [['RECEIPT NO.: ', obpPrintReceiptGenId]],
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
    //             `${ownerName}`,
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
    // // doc.save('payment_receipt');
    // doc.save(`payment_receipt-${this.result.buildingPlanReqDetailId}-${this.getStatusType}`);
    // this.savePaymentRecipt(this.base64, this.result.feeType);
    // console.log("payment testing", this.result)
  }

  // savePaymentRecipt(base64File: any, feeTypes: any) {
  //   let file = base64File.split(',')
  //   let JsonData = {
  //     "buildingPlanReqDetailGenId": this.result.buildingPlanReqDetailGenId,
  //     "feeType": `${feeTypes}`,
  //     "dmsReceiptDetails": {
  //       "docContentType": "pdf",
  //       "docFileName": `payment_receipt-${this.result.buildingPlanReqDetailId}-${this.getStatusType}`,
  //       "docByteStream": `${file[1]}`
  //     }
  //   }
  //   console.log("JsonData", JsonData)
  //   this.service
  //     .postService(this.apiConstant.saveReceiptDetails, JsonData)
  //     .subscribe(
  //       (res: any) => {
  //         console.log("payment res", res)
  //       },
  //       (error) => {
  //         console.log("reciept not save")
  //       }
  //     );
  // }



  getJSON() {
    return this.result?.buildingPlanReqDetailId;
  }

  fileDownloads() {
    var a = document.createElement('a');
    a.href = this.base64;
    a.download = 'base64ToPdf.pdf';
    a.click();
  }
  // ngOnInit() {
  //   this.result = history.state?.res;
  //   // this.result = this.DUMMY_OBJ;    
  //   this.getGenID = this.result.buildingPlanReqDetailGenId;
  //   this.FEE_TYPE = String(this.result?.feeType) || 'Z';
  //   console.log("String(this.result?.feeType) || 'Z'", String(this.result?.feeType) || 'Z')
  //   console.log('---------------------', this.result);
  //   // this.downloadAsPDF();
  // }
  // ngAfterViewInit() {
  //   this.downloadAsPDF();
  //   // this.savePaymentRecipt(this.base64);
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

  //     otherCharge,
  //     otherCharges1,
  //     otherCharges2,
  //     otherCharges3,
  //     otherCharges1Remarks,
  //     otherCharges2Remarks,
  //     remarks,
  //     otherChargesNocAgency1,
  //     otherChargesNocAgency2,
  //     otherChargesNocAgency1Remarks,
  //     otherChargesNocAgency2Remarks,
  //     saralPlanFee,
  //     wasteCharge,
  //     developmentCharge,
  //     interestCharges,
  //     compensatoryAndRegulatoryCharge,
  //     adminItCharges,
  //     plinthFee,
  //     cessCharge,
  //     totalAmountPayable,
  //     stackingCharge,
  //     bettermentCharge,
  //     levy,
  //     additionalLevy,
  //     conversionCharge,
  //     parkingCharge,
  //     djbSewerInfrastructureCharges,
  //     djbWaterInfrastructureCharges,
  //     permitFee,
  //     infrastructureUpgradationCharges,
  //     externalDevelopmentCharges,

  //   } = obj;

  //   if (obj.feeType == 'Z') {
  //     return [
  //       ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
  //       ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'DJB Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
  //       ['2', 'Building Permit Fee', permitFee, '', '', 'DJB & Water Infrastructure Charges', djbWaterInfrastructureCharges,],
  //       ['3', 'Levy Charges', levy, '', '', '', ''],
  //       ['4', 'Betterment Charges', bettermentCharge, '', '', '', ''],
  //       ['5', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
  //       ['6', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
  //       ['7', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
  //       ['8', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
  //       ['9', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
  //       ['10', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
  //       ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
  //       ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
  //       ['13', 'Conversion Charges', conversionCharge, '', '', '', ''],
  //       ['14', 'Parking Charges', parkingCharge, '', '', '', ''],
  //       ['15', 'Plinth Fee', plinthFee, '', '', '', ''],
  //       ['16', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['17', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['18', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['19', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['20', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['21', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['22', 'Other Charges: NOC Agency - 1 ', otherChargesNocAgency1, '', '', '', ''],
  //       ['23', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
  //       ['24', 'Other Charges: NOC Agency - 2 ', otherChargesNocAgency2, '', '', '', ''],
  //       ['25', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable, '']
  //     ];
  //   }
  //   else if (obj.feeType == '2') {
  //     return [
  //       ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
  //       ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'DJB Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
  //       ['2', '', , '', '', 'DJB & Water Infrastructure Charges', djbWaterInfrastructureCharges,],
  //       ['3', 'Levy Charges', levy, '', '', '', ''],
  //       ['4', 'Betterment Charges', bettermentCharge, '', '', '', ''],
  //       ['5', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
  //       ['6', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
  //       ['7', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
  //       ['8', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
  //       ['9', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
  //       ['10', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
  //       ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
  //       ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
  //       ['13', 'Conversion Charges', conversionCharge, '', '', '', ''],
  //       ['14', 'Parking Charges', parkingCharge, '', '', '', ''],
  //       ['15', 'Plinth Fee', plinthFee, '', '', '', ''],
  //       ['16', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['17', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['18', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['19', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['20', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['21', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['22', 'Other Charges: NOC Agency - 1 ', otherChargesNocAgency1, '', '', '', ''],
  //       ['23', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
  //       ['24', 'Other Charges: NOC Agency - 2 ', otherChargesNocAgency2, '', '', '', ''],
  //       ['25', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable, '']
  //     ];
  //   }
  //   else if (obj.feeType == 'P') {
  //     return [
  //       ['S. No.', 'Type of charges', 'Amount', 'Type of charges', 'Amount',],
  //       ['1', 'Saral Plan Fee', saralPlanFee, '', ''],
  //       ['2', 'C & D Charges', wasteCharge, '', ''],
  //       ['3', 'Labour Cess Charges', cessCharge, '', ''],
  //       ['4', 'Admin/IT Charges ', adminItCharges, '', ''],
  //       ['5', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', ''],
  //       ['6', 'Development Charges (U/R Colony)', developmentCharge, '', ''],
  //       ['7', 'Interest Charges (U/R Colony)', interestCharges, '', ''],
  //       ['8', 'Plinth Fee', plinthFee, '', ''],
  //       ['9', 'Other Charges ', otherCharge, '', '', '', ''],
  //       ['10', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['11', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
  //       ['12', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['13', 'Other Charges - 2', otherCharges2, '', '', '', ''],
  //       ['14', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['', 'TOTAL CHARGES', '', 'TOTAL CHARGES', ''],
  //       ['', 'GRAND TOTAL', totalAmountPayable],
  //     ]
  //   }
  //   else {
  //     return [
  //       ['S. No.', 'Type of charges', 'Amount',],
  //       ['1', 'Building Permit Fee', permitFee,],
  //       ['', 'GRAND TOTAL', permitFee]
  //     ]
  //   }
  // }

  // getPaymentName(feeType: string) {
  //   if (feeType === 'P') {
  //     this.getStatusType = 'Saral Plan Fee'
  //     return 'Saral Plan Fee'
  //   }
  //   if (feeType === 'Z') {
  //     this.getStatusType = 'Upto 500 Plan Fee'
  //     return 'Upto 500 Plan Fee'
  //   }
  //   if (feeType == '1') {
  //     this.getStatusType = 'Sanction Permit Fee'
  //     return 'Sanction Permit Fee'
  //   }
  //   if (feeType == '2') {
  //     this.getStatusType = 'Sanction Plan Fee'
  //     return 'Sanction Plan Fee'
  //   }
  //   return ''
  // }
}
