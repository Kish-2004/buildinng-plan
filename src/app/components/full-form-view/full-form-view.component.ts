import { Component, ContentChildren, EventEmitter, Output, QueryList, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { imgData } from '../../CONSTANTS/paymentConstant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Upto500BuildingPlanModule } from '../dashboard/upto-500-building-plan/upto-500-building-plan.module';
import { PaymentReceiptBankService } from 'src/app/services/paymentReceiptBank.service';
// import { WorkFlowHistoryComponent } from '../common-components/workFlowHistory/workFlowHistory.component';


@Component({
  selector: 'app-full-form-view',
  templateUrl: './full-form-view.component.html',
  styleUrls: ['./full-form-view.component.scss']
})
export class FullFormViewComponent {
  // @ContentChildren(WorkFlowHistoryComponent) tabs: QueryList<WorkFlowHistoryComponent> = new QueryList()
  @Output() riskType: EventEmitter<any> = new EventEmitter();
  isPlanRelesedBtn: boolean = true;
  riskTypeParent: any
  LOADING = true;
  obj: any = {};
  REQ_GEN_ID: any;
  FORM_TYPE = ''
  REQ_ID: any;
  moduleTypeId:any
  FORM_TITLE: any;
  STATUS: any;
  SHOW_DIGITAL_LETTER = false;
  paymentHistoryDetails: any
  USER = JSON.parse(localStorage.getItem('userData') || "{}");
  payment_FORM_TYPE = '';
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
  dimdReject: boolean = false
  isPlinthOldGenId: any;
  isPlinthStatus: boolean = false;
  statusString: any;
  constructor(
    private service: McdService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private paymentReceiptGen:PaymentReceiptBankService
  ) { }
  ngOnInit(): void {
    this.FORM_TYPE = this.getFormName()
    this.payment_FORM_TYPE = this.getFormName()
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqID;
    this.moduleTypeId = queryParams.params.modID;
    const request = {
      "buildingPlanReqDetailGenId": this.REQ_GEN_ID
    }
    console.log("releasereleasereleasereleasereleasereleasereleaserelease", this.REQ_GEN_ID);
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
    console.log("this.STATUS<24", this.STATUS)
    setTimeout(() => {
      this.getPayment()
      this.getPaymentHistory()
      this.deemdWorkFlow()
    }, 500);

  }
  handleCustomEvent(data: any) {
    this.dimdReject = data
    console.log("dimdRejectCase", this.dimdReject)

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
  // ngAfterViewInit(){
  //   console.log("WorkFlowHistoryComponent", WorkFlowHistoryComponent)
  // }

  paymentReceiptDownload: boolean = false
  getPayment() {
    const genId = this.isPlinthStatus === true ? this.isPlinthOldGenId : this.REQ_GEN_ID;
    this.service.getPaymentCharges(genId).subscribe((res: any) => {
      console.log(res);
      if (res.data) {
        this.LOADING = false;
        this.obj = { ...this.obj, ...res.data[0] };
        console.log('payment------------------>', this.obj);
        if (this.obj.updatedDtm != null || this.obj.updatedDtm != '') {
          this.paymentReceiptDownload = true
        }
      }
    });
  }
  getPaymentHistory() {
    const request = {
      "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`
    }
    this.service.postService(API_PATH.paymentHistory, request).subscribe((res: any) => {
      if (!res) return
      this.paymentHistoryDetails = res
      console.log("this.getPaymentHistory", this.paymentHistoryDetails)
    })
  }


  getFormName() {
    if (this.router.url.includes("saralBuildingPlan") || this.router.url.includes("Saral-Revise")) {
      this.FORM_TITLE = 'Saral Scheme Building Plan'
      return 'SARAL';
    } else if (this.router.url.includes("upto500BuildingPlan")) {
      this.FORM_TITLE = 'Upto 500 Scheme Building Plan'
      return 'UPTO500';
    } else if (this.router.url.includes("sanctionBuildingPlan")) {
      this.FORM_TITLE = 'Sanction Scheme of Building Plan'
      return 'SANCTION';
    } else if (this.router.url.includes("rejection-reapply")) {
      this.FORM_TITLE = 'Rejection Reapply Scheme of Building Plan'
      return 'REJECTION_REAPPLY';
    }
    return ''
  }

  redirect() {
    this.router.navigate([`../../viewConfirmDocument/${this.FORM_TYPE == 'SANCTION' ||  'REJECTION_REAPPLY' ? 'sanction' : (this.FORM_TYPE == 'SARAL' ? 'saralBuildingPlan' : 'upto500BuildingPlan')}`], {
      relativeTo: this.activatedRoute,
      queryParams: {
        reqGenID: this.REQ_GEN_ID, reqId: this.REQ_ID
      }
    })
  }

  getZoneName(data: any) {
    // alert()
    console.log("getZoneName-----", data)
    this.isPlanRelesedBtn = !data[3]
    // this.riskType.emit(data[5]);   
    this.riskTypeParent = data[5]
  }

  // payment receipt download

  downloadBiteStreem: any
  getPaymentReceiptDownload(event: any, feeTypes: any) {
    let request = {
      "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`,
      "feeType": `${feeTypes}`
    }
    console.log("fee type", feeTypes)
    console.log("event", event.isTrusted)
    this.service.postService(API_PATH.paymentReceiptDownload, request).subscribe((res: any) => {
      console.log("res", res)
       this.result = res
     // this.result = this.DUMMY_OBJ;
      this.downloadBiteStreem = res;
      this.getGenID = this.result?.buildingPlanReqDetailGenId;
      this.FEE_TYPE = `${feeTypes}`;
      console.log("this.result", this.result)
      if (res?.receiptUUID != null && res?.receiptUUID != '') {
        setTimeout(() => {
          this.fileDownload(this.downloadBiteStreem)
          // this.downloadAsPDF()
        }, 1000)

      } else {
        setTimeout(() => {
          this.downloadAsPDF(this.result)
        }, 1000);
      }


      // if (res.cessCharge != null || res.cessCharge != '') {
      //   this.paymentReceiptDownload = true
      //   this.downloadBiteStreem = res.receiptByteCode;
      //   if (event.isTrusted) {
      //     this.fileDownload(this.downloadBiteStreem)

      //   }
      // }
    });
  }
  fileDownload(res: any) {
    console.log("Hello");
    let respose = res.receiptByteCode
    let contentType: string = 'PDF';
    console.log("byteStreem", res)
    var a = document.createElement("a");
    a.href = `data:application/${contentType};base64,` + respose
    a.download = `${name}.${contentType}`
    a.click();
  }



  // payment receipt genrate function
  updateY(y: any) {
    this.yStart += y;
  }

  public downloadAsPDF(result:any) {
    this.paymentReceiptGen.downloadAsPDF(result)
    // const {
    //   emailId,
    //   ownerAddress,
    //   ownerName,
    //   transactionDate,
    //   transactionNo,
    //   mobileNo,
    //   receiptNo,
    //   amountReceived,
    //   totalAmountPayable,
    //   obpPrintReceiptGenId,
    //   obpCompletionPrintReceiptGenId,
    //   receiptDate,
    //   feeType
    // } = this.result;


    // if(feeType == "U"){
    //   var doc = new jsPDF('l', 'pt', [800, 750]);    
    //   var pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    //   var imageWidth = 275; // Adjust this based on your image width
    //   var centerX = (pageWidth - imageWidth) / 2;
    //   doc.addImage(imgData, 'PNG', centerX, 50, 275, 120, undefined, 'FAST');
    //   doc.setFont('helvetica');
    //   doc.setFontSize(feeType == 'U' ? 14 : 12);  
    //   const getReceiptName =
    //     (feeType == "8" || feeType == "9") ? "Revised Payment Receipt"
    //       : (feeType == "6") ? "Completion Permit Fee Receipt"
    //         : (feeType == "7") ? "Completion Plan Fee Receipt"
    //           : (feeType == "U") ? "SARAL REVISE BUILDING PERMIT FEE RECEIPT"
    //             : 'Payment Receipt';  
    //   doc.text(getReceiptName, pageWidth / 2, 195, {
    //     align: 'center',
    //   });
  
    //   const textWidth = doc.getStringUnitWidth(getReceiptName) * 14; // Assuming font size
    //   const startX = pageWidth / 2 - textWidth / 2;
    //   const endX = pageWidth / 2 + textWidth / 2;
    //   const y = 197; // Adjust the y-coordinate as needed
    //   doc.line(startX, y, endX, y);
    // }
    // else{
    //   var doc = new jsPDF('p', 'pt', 'a4');
    //   var pageWidth =
    //     doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    //   doc.addImage(imgData, 'PNG', 175, 10, 250, 140, undefined, 'FAST');
    //   doc.setFont('helvetica');
    //   doc.setFontSize(feeType == 'U' ? 10 : 12);
    //   doc.text(
    //     feeType == "8" || feeType == "9" ? "Revised Payment Reciept"
    //       : feeType == "6" ? "Completion Permit Fee Reciept"
    //         : feeType == "7" ? "Completion Plan Fee Reciept"
    //           : feeType == "U" ? "SARAL REVISE BUILDING PERMIT FEE RECEIPT"
    //             : 'Payment Reciept', pageWidth / 2, 170, {
    //     align: 'center',
    //   });
    // }



    // if(feeType == "U"){
    //   autoTable(doc, {
    //     startY: 220,
    //     html: '#info-table',
    //     useCss: true,        
    //     didDrawCell: function (data) {
    //       if (data.column.dataKey === 0 && data.cell.section === 'body') {
            
    //         autoTable(doc, {
    //          body: [ ['RECEIPT NO.: ' + (obpCompletionPrintReceiptGenId ? obpCompletionPrintReceiptGenId : obpPrintReceiptGenId),                 'RECEIPT DATED & TIME: ' +receiptDate]],
    //           startY: data.cell.y + 20,           
    //           theme: 'grid',
    //           styles: {
    //             fontSize: 10,
    //             cellWidth: 'wrap',
    //             fontStyle: 'bold',
    //             valign: 'middle',
    //            // lineWidth: 0.5,
    //           },
    //         });
    //       } 
    //     },
    //     columnStyles: { 2: { cellWidth: 200 } },
    //     bodyStyles: { minCellHeight: 6 },
    //     didDrawPage: (d) => {
    //       this.yStart = d?.cursor?.y
    //       console.log("this.yStart", this.yStart)
    //     },
    //   });
    // }

    // if(feeType != "U"){
    //   autoTable(doc, {
    //     startY:  190,
    //     html: '#info-table',
    //     didDrawCell: function (data) {
    //       if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //         autoTable(doc, {
    //           body: [['RECEIPT NO.: ', obpCompletionPrintReceiptGenId ? obpCompletionPrintReceiptGenId : obpPrintReceiptGenId]],
    //           startY: data.cell.y + 30,
    //           margin: { left: data.cell.x + data.cell.padding('left') },
    //           tableWidth: 'wrap',
    //           theme: 'grid',
    //           styles: {
    //             fontSize: 9,
    //             cellWidth: 'wrap',
    //           },
    //         });
    //       } else if (data.column.dataKey === 1 && data.cell.section === 'body') {
    //         console.log(data.cell.x + data.cell.padding('left'));
    //         autoTable(doc, {
    //           body: [['RECEIPT DATED & TIME:', receiptDate]],
    //           startY: data.cell.y + 30,
    //           styles: {
    //             fontSize: 9,
    //             cellWidth: 'wrap',
    //           },
    //           margin: { left: 300 },
    //           tableWidth: 'wrap',
    //           theme: 'grid',
    //         });
    //       }
    //     },
    //     columnStyles: { 5: { cellWidth: 5 } },
    //     bodyStyles: { minCellHeight: 10 },
    //     didDrawPage: (d) => {
    //       this.yStart = d?.cursor?.y
    //       console.log("this.yStart", this.yStart)
    //     },
    //   });
    // }


    // const title = this.getPaymentName(this.result.feeType)
    // const updateY = this.updateY.bind(this);
    // if(feeType == "U"){
    //   autoTable(doc, {
    //     startY: this.yStart + 21,
    //     html: '#product-table',
    //     useCss: true,     
  
    //     didDrawCell: function (data) {
    //       if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //         autoTable(doc, {
    //           body: [
    //             ['Name of Applicant (s):', `${ownerName}`, 'Module Name', title],
    //             ['Property Address', ownerAddress, 'Payment Mode', 'Online'],
    //             ['Mobile Number', mobileNo, 'Transaction No.', transactionNo],
    //             ['E-mail ID', emailId, 'Transaction Date', transactionDate],
    //             [, , 'Amount Received ', totalAmountPayable],
    //           ],
    //           startY: data.cell.y + 20,
    //          theme: 'grid',
    //          styles: {
    //            fontSize: 10,
    //            cellWidth: 'wrap',
    //            fontStyle: 'bold',
    //            valign: 'middle',
    //            lineWidth: 0.5,
    //          },
    //           bodyStyles: { minCellHeight: 6 },
    //           //columnStyles: { 5: { cellWidth: 40 } },
    //           columnStyles: {
    //             0: {
    //               cellWidth: 125,
    //             },
    //             1: {
    //               cellWidth: 205,
    //             },
    //             2: {
    //               cellWidth: 140,
    //             },
    //             3: {
    //               cellWidth: 250,
    //             },
    //           },
    //           didDrawPage: (d) => {
    //             updateY(d?.cursor?.y)
    //           },
    //         });
    //       }
    //     },     
    //   });
    // }
    // else{
    //   autoTable(doc, {
    //     startY: this.yStart + 50,
    //     html: '#product-table',
    //     head: [['Product', 'Specification']],
    //     foot: [[' ', 'Price total', '130000', '  ']],
  
    //     didDrawCell: function (data) {
    //       if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //         autoTable(doc, {
    //           headStyles: {
    //             cellWidth: 'wrap',
    //           },
    //           body: [
    //             [
    //               'Name of Applicant (s):',
    //               `${ownerName}`,
    //               'Module Name',
    //               title,
    //             ],
    //             ['Property Address', ownerAddress, 'Payment Mode', 'Online'],
    //             ['Mobile Number', mobileNo, 'Transaction No.', transactionNo],
    //             ['E-mail ID', emailId, 'Transaction Date', transactionDate],
    //             [, , 'Amount Received ', totalAmountPayable],
    //           ],
    //           startY: data.cell.y + 30,
    //           styles: {
    //             overflow: 'linebreak',
    //             fontSize: 9,
    //           },
    //           margin: { left: data.cell.x + data.cell.padding('left') },
    //           theme: 'grid',
    //           bodyStyles: { minCellHeight: 10 },
    //           columnStyles: {
    //             0: {
    //               cellWidth: 75,
    //             },
    //             1: {
    //               cellWidth: 200,
    //             },
    //             2: {
    //               cellWidth: 75,
    //             },
    //             3: {
    //               cellWidth: 150,
    //             },
    //           },
    //           didDrawPage: (d) => {
    //             // this.yStart += d?.cursor?.y
    //             // console.log("this.yStart 2 ", this.yStart)
    //             updateY(d?.cursor?.y)
    //           },
    //         });
    //       }
    //     },
    //     bodyStyles: { minCellHeight: 10 },
    //     // didDrawPage: (d) => {
    //     //   this.yStart += d?.cursor?.y;
    //     //   console.log("d?.cursor?.y 2", d?.cursor?.y)
    //     // },
  
    //   });
    // }

    // const obj = this.result;
    // const fun = this.generateBody;
    // const styes = this.generateColumnStyles
    // console.log("last div", this.yStart);

    // if(feeType == "U"){
    //   autoTable(doc, {
    //     startY: this.yStart - 240,
    //     html: '#number-table',
    //     useCss: true,
    //     //head: [['Product', 'Specification']],
      
    //     didDrawCell: function (data: any) {
    //       if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //         autoTable(doc, {
    //           body: fun(obj),
      
    //           didParseCell: function (data) {
    //             var rows = data.table.body;
      
    //             if (data.row.index === rows.length - 1) {
    //               data.cell.styles.fontStyle = 'bold';
    //             }
                
    //           },
    //           startY: data.cell.y + 19,
    //           styles: {
    //             fontSize: 9,
    //             cellWidth: 'wrap',
    //           },
    //           theme: 'grid',
    //           bodyStyles: { minCellHeight: 6 },
    //          // rowPageBreak: 'avoid',
    //          //columnStyles: { 6: { cellWidth: 40 } },
    //           columnStyles: styes(obj.feeType),
      
    //         });
    //       }
    //     },
      
        
    //     bodyStyles: { minCellHeight: 6 },
    //     didDrawPage: (d) => {
    //       this.yStart += d?.cursor?.y
    //       console.log("d?.cursor?.y Type of charges", d?.cursor?.y)
    //     },    
    //   });
    // }
    // else{
    //   autoTable(doc, {
    //     startY: this.yStart - 200,
    //     // startY: 261.5,
    //     html: '#number-table',
    //     head: [['Product', 'Specification']],
  
    //     didDrawCell: function (data: any) {
    //       if (data.column.dataKey === 0 && data.cell.section === 'body') {
    //         autoTable(doc, {
    //           body: fun(obj),
  
    //           didParseCell: function (data) {
    //             var rows = data.table.body;
    //             if (data.row.index === rows.length - 1) {
    //               // data.cell.styles.fillColor = [239, 154, 154];
    //               data.cell.styles.fontStyle = 'bold';
    //             }
    //           },
    //           startY: data.cell.y + 30,
    //           styles: {
    //             fontSize: 9,
    //             cellWidth: 'wrap',
    //           },
    //           margin: { left: data.cell.x + data.cell.padding('left') },
    //           theme: 'grid',
    //           bodyStyles: { minCellHeight: 10 },
    //           rowPageBreak: 'avoid',
    //           columnStyles: styes(obj.feeType),
  
    //         });
    //       }
    //     },
  
    //     columnStyles: { 5: { cellWidth: 40 } },
    //     bodyStyles: { minCellHeight: 30 },
    //     didDrawPage: (d) => {
    //       this.yStart += d?.cursor?.y
    //       console.log("d?.cursor?.y Type of charges", d?.cursor?.y)
    //     },
  
    //   });
    // }


    // this.base64 = doc.output('datauristring');
    // // doc.save('payment_receipt');
    // doc.save(`payment_receipt-${this.result.buildingPlanReqDetailId}-${this.getStatusType}`);
    // this.savePaymentRecipt(this.base64, this.FEE_TYPE);
    // //console.log("this.FEE_TYPE", this.FEE_TYPE)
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
  //   if (feeType == 'U') {
  //     return {
  //       0: {
  //         cellWidth: 25,
  //       },
  //       1: {
  //         cellWidth: 250,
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
  //         cellWidth: 0,
  //       },
  //       6: {
  //         cellWidth: 0,
  //       },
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
  //     revisedPermitFee,
  //     sanctionWithinPermissibleLimit,
  //     preOccupancyCharge,
  //     infringementSetback,
  //     areaDeviationComponent,
  //     deviationHeight,
  //     deviationWidthLength,
  //     increasedSizeCanopy,
  //     extraSlabWithoutSanction,
  //     jaliWallBalcony,
  //     toiletOnTerrece,
  //     plinthSetbackPortion,
  //     partitionWallsWithoutSanction,
  //     terraceTypeConstruction,
  //     amountReceived,
  //     compoundingCharge,
  //     otherCharges4,
  //     otherCharges5,
  //     otherCharges6,
  //     // otherCharges6,
  //     otherCharges7,
  //     otherCharges8,
  //     otherCharges9,
  //     otherCharges10,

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
  //   else if (obj.feeType == 'U') {
  //     return [

  //       ['S. No.', 'Type of charges', 'Amount', 'Type of charges', 'Amount',],
  //       ['1', 'C & D Charges', wasteCharge, 'Labour Cess Charges', cessCharge,],
  //       ['2', 'Saral Plan Fee', saralPlanFee, '', ''],
  //       ['3', 'Plinth Fee', plinthFee, '', ''],
  //       ['4', 'Development Charges (U/R Colony)', developmentCharge, '', ''],
  //       ['5', 'Interest Charges (U/R Colony)', interestCharges, '', ''],
  //       ['6', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', ''],
  //       ['7', 'Admin/IT Charges ', adminItCharges, '', ''],
  //       ['8', 'Other Charges (Remarks)', remarks, '', '', '', ''],
  //       ['9', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
  //       ['10', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
  //       ['', 'TOTAL CHARGES (A)', (totalAmountPayable - cessCharge), 'TOTAL CHARGES (B)', cessCharge, '', ''],
  //       ['', '', , 'GRAND TOTAL (A+B) ', totalAmountPayable, '', ''],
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
  //   if (feeType === 'U') {
  //     this.getStatusType = 'Saral Revise Sanction'
  //     return this.result.moduleName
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

  userDetails: any
  isdeemdWorkFlow: boolean = false
  deemdWorkFlow() {
    const request = {
      "buildingPlanReqDetailGenId": `${this.isPlinthStatus == true ? this.isPlinthOldGenId : this.REQ_GEN_ID}`,
      "loginId": this.USER?.mcdApplicationUser?.biometricId,
      "moduleTypeId": "4"
    }
    this.service.postService(API_PATH.deemedWorkFlowHist, request).subscribe((res) => {
      this.userDetails = res
      const desiredRemark = "REJECTED FROM BACKEND DUE TO CROSSING THRESHOLD TIME LIMIT";
      const objectWithDesiredRemark = this.userDetails.find((item: { remarks: string; }) => item.remarks === desiredRemark);
      if (objectWithDesiredRemark) {
        console.log("Object with the desired remark:", objectWithDesiredRemark.createdRoleId);
        if (objectWithDesiredRemark.createdRoleId == '22-2' || objectWithDesiredRemark.createdRoleId == '22-11' || objectWithDesiredRemark.createdRoleId == '22-12') {
          this.isdeemdWorkFlow = true
        }
      } else {
        console.log("No object found with the desired remark.");
      }
    })
  }

  DUMMY_OBJ: any = {
    "obpPrintReceiptGenId": 151454,
    "buildingPlanReqDetailGenId": 304322,
    "buildingPlanReqDetailId": "20002477",
    "receiptNo": 0,
    "feeType": "P",
    "receiptDate": "2024/01/16 12:34:54 PM",
    "ownerName": "Sidharth",
    "ownerAddress": "Greater Noida",
    "mobileNo": "8787878787",
    "transactionNo": "1371601464792964097",
    "emailId": "sid@gmail.com",
    "transactionDate": "2024/01/16 12:34:54 PM",
    "amountReceived": 116749.08,
    "permitFee": 0,
    "compoundingCharge": null,
    "preOccupancyCharge": null,
    "levy": 0,
    "additionalLevy": null,
    "bettermentCharge": null,
    "stackingCharge": 0,
    "wasteCharge": 18367.8,
    "conversionCharge": null,
    "parkingCharge": null,
    "developmentCharge": 0,
    "interestCharges": 0,
    "otherCharge": 0,
    "otherChargeRemarks": "",
    "cessCharge": 32323,
    "plinthFee": 500,
    "completionFee": null,
    "revisedPermitFee": null,
    "total": null,
    "totalAmountPayable": 116749.08,
    "saralPlanFee": 32500,
    "revalidationCharges": null,
    "otherCharges1": 0,
    "otherCharges1Remarks": null,
    "otherCharges2": 0,
    "otherCharges2Remarks": null,
    "otherChargesNocAgency1": 0,
    "otherChargesNocAgency2": 0,
    "otherChargesNocAgency1Remarks": null,
    "otherChargesNocAgency2Remarks": null,
    "compensatoryAndRegulatoryCharge": 31058.28,
    "djbWaterInfrastructureCharges": null,
    "djbSewerInfrastructureCharges": null,
    "receiptName": null,
    "receiptUUID": null,
    "adminItCharges": 2000,
    "infrastructureUpgradationCharges": null,
    "externalDevelopmentCharges": null,
    "moduleName": "Saral Revise 1- Sanction",
    "receiptByteCode": null,
    "obpCompletionPrintReceiptDetail": null
   }


}
