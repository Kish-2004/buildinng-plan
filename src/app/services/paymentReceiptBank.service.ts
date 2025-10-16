import { Injectable } from '@angular/core';
import { API_PATH } from '../utility/reference/api-constant';
import { McdService } from './mcd.service';
// import { imgData } from '../../CONSTANTS/paymentConstant';
import { imgData } from '../CONSTANTS/paymentConstant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
@Injectable({
  providedIn: 'root'
})
export class PaymentReceiptBankService {
  constructor(private service: McdService) { }
  state: any;
  apiConstant = API_PATH;
  FEE_TYPE = ''
  name = 'Payment Receipt ';
  base64 = '';
  result: any;
  yStart: any;
  getStatusType: any
  getGenID: any;
  updateY(y: any) {
    this.yStart += y;
  }
  reApplyVersion = localStorage.getItem('ReApplyVersion');
  public downloadAsPDF(result:any) {
    const {
      emailId,
      ownerAddress,
      ownerName,
      transactionDate,
      transactionNo,
      mobileNo,
      receiptNo,
      amountReceived,
      totalAmountPayable,
      permitFee,
      planFee,
      obpPrintReceiptGenId,
      obpCompletionPrintReceiptGenId,
      receiptDate,
      feeType
    } = result;

    const currentDateTime = new Date().toLocaleString(); 

    if (feeType == "U") {
      var doc = new jsPDF('l', 'pt', [800, 750]);
      var pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
      var imageWidth = 275; // Adjust this based on your image width
      var centerX = (pageWidth - imageWidth) / 2;
      doc.addImage(imgData, 'PNG', centerX, 50, 275, 120, undefined, 'FAST');
      doc.setFont('helvetica');
      doc.setFontSize(feeType == 'U' ? 14 : 12);
      const getReceiptName =
        (feeType == "8" || feeType == "9") ? "Revised Payment Receipt"
          : (feeType == "6") ? "Completion Permit Fee Receipt"
            : (feeType == "7") ? "Completion Plan Fee Receipt"
              : (feeType == "U") ? "SARAL REVISE BUILDING PERMIT FEE RECEIPT"
                : 'Payment Receipt';
      doc.text(getReceiptName, pageWidth / 2, 195, {
        align: 'center',
      });

      const textWidth = doc.getStringUnitWidth(getReceiptName) * 14; // Assuming font size
      const startX = pageWidth / 2 - textWidth / 2;
      const endX = pageWidth / 2 + textWidth / 2;
      const y = 197; // Adjust the y-coordinate as needed
      doc.line(startX, y, endX, y);
    }
    else {
      var doc = new jsPDF('l', 'pt', [800, 750]);
      var pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
      var imageWidth = 275; // Adjust this based on your image width
      var centerX = (pageWidth - imageWidth) / 2;
      doc.addImage(imgData, 'PNG', centerX, 50, 275, 120, undefined, 'FAST');
      doc.setFont('helvetica');
      doc.setFontSize(feeType == 'U' ? 14 : 12);
      const getReceiptName =
        (feeType == "8" || feeType == "9") ? "Revised Payment Receipt"
          : (feeType == "6") ? "Completion Permit Fee Receipt"
            : (feeType == "7") ? "Completion Plan Fee Receipt"
              : (feeType == "U") ? "SARAL REVISE BUILDING PERMIT FEE RECEIPT"
                : (feeType == "X") ? "Re-Apply" + this.reApplyVersion + "- SANCTION BUILDING PLAN FEE RECEIPT"
                  : (feeType == "D") ? "Addtion Alteration PERMIT FEE RECEIPT"
                : 'Payment Receipt';
      doc.text(getReceiptName, pageWidth / 2, 195, {
        align: 'center',
      });

      const textWidth = doc.getStringUnitWidth(getReceiptName) * 14; // Assuming font size
      const startX = pageWidth / 2 - textWidth / 2;
      const endX = pageWidth / 2 + textWidth / 2;
      const y = 197; // Adjust the y-coordinate as needed
      doc.line(startX, y, endX, y);
      // var doc = new jsPDF('p', 'pt', 'a4');
      // var pageWidth =
      //   doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
      // doc.addImage(imgData, 'PNG', 175, 10, 250, 140, undefined, 'FAST');
      // doc.setFont('helvetica');
      // doc.setFontSize(feeType == 'U' ? 10 : 12);
      // doc.text(
      //   feeType == "8" || feeType == "9" ? "Revised Payment Reciept"
      //     : feeType == "6" ? "Completion Permit Fee Reciept"
      //       : feeType == "7" ? "Completion Plan Fee Reciept"
      //         : feeType == "U" ? "SARAL REVISE BUILDING PERMIT FEE RECEIPT"
      //           : 'Payment Reciept', pageWidth / 2, 170, {
      //   align: 'center',
      // });
    }



    if (feeType == "U") {
      autoTable(doc, {
        startY: 220,
        html: '#info-table',
        useCss: true,
        didDrawCell: function (data) {
          if (data.column.dataKey === 0 && data.cell.section === 'body') {

            autoTable(doc, {
              body: [['RECEIPT NO.: ' + (obpCompletionPrintReceiptGenId ? obpCompletionPrintReceiptGenId : obpPrintReceiptGenId), 'RECEIPT DATED & TIME: ' + receiptDate]],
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
    }

    if (feeType != "U") {
      autoTable(doc, {
        startY: 220,
        html: '#info-table',
        useCss: true,
        didDrawCell: function (data) {
          if (data.column.dataKey === 0 && data.cell.section === 'body') {

            autoTable(doc, {
              body: [['RECEIPT NO.: ' + (obpCompletionPrintReceiptGenId ? obpCompletionPrintReceiptGenId : obpPrintReceiptGenId), 'RECEIPT DATED & TIME: ' + receiptDate]],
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


      // autoTable(doc, {
      //   startY:  190,
      //   html: '#info-table',
      //   didDrawCell: function (data) {
      //     if (data.column.dataKey === 0 && data.cell.section === 'body') {
      //       autoTable(doc, {
      //         body: [['RECEIPT NO.: ', obpCompletionPrintReceiptGenId ? obpCompletionPrintReceiptGenId : obpPrintReceiptGenId]],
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
    }

    if (feeType == "D") {
      autoTable(doc, {
        startY: 220,
        html: '#info-table',
        useCss: true,
        didDrawCell: function (data) {
          if (data.column.dataKey === 0 && data.cell.section === 'body') {

            autoTable(doc, {
              body: [['RECEIPT NO.: ' + (obpCompletionPrintReceiptGenId ? obpCompletionPrintReceiptGenId : obpPrintReceiptGenId), 'RECEIPT DATED & TIME: ' + currentDateTime]],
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
    }


    const title = this.getPaymentName(result.feeType)
    const updateY = this.updateY.bind(this);
    const obj = result;
    const fun = this.generateBody;
    const styes = this.generateColumnStyles
    console.log("last div", this.yStart);
    if (feeType == "U") {
      autoTable(doc, {
        startY: this.yStart + 21,
        html: '#product-table',
        useCss: true,

        didDrawCell: function (data) {
          if (data.column.dataKey === 0 && data.cell.section === 'body') {
            autoTable(doc, {
              body: [
                ['Name of Applicant (s):', `${ownerName}`, 'Module Name', title],
                ['Property Address', ownerAddress, 'Payment Mode', 'Online'],
                ['Mobile Number', mobileNo, 'Transaction No.', transactionNo],
                ['E-mail ID', emailId, 'Transaction Date', transactionDate],
                [, , 'Amount Received ', totalAmountPayable],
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
    }else if (feeType == "D") {
      autoTable(doc, {
        startY: this.yStart + 21,
        html: '#product-table',
        useCss: true,

        didDrawCell: function (data) {
          if (data.column.dataKey === 0 && data.cell.section === 'body') {
            autoTable(doc, {
              body: [
                ['Name of Applicant (s):', `${ownerName}`, 'Module Name', 'Addition Alterarion'],
                ['Property Address', ownerAddress, 'Payment Mode', 'Online'],
                ['Mobile Number', mobileNo, 'Transaction No.', transactionNo],
                ['E-mail ID', emailId, 'Transaction Date', currentDateTime],
                [, , 'Amount Received ', result.permitFee],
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
    }
    else {
      autoTable(doc, {
        startY: this.yStart + 21,
        html: '#product-table',
        useCss: true,

        didDrawCell: function (data) {
          if (data.column.dataKey === 0 && data.cell.section === 'body') {
            autoTable(doc, {
              body: [
                ['Name of Applicant (s):', `${ownerName}`, 'Module Name', title],
                ['Property Address', ownerAddress, 'Payment Mode', 'Online'],
                ['Mobile Number', mobileNo, 'Transaction No.', transactionNo],
                ['E-mail ID', emailId, 'Transaction Date', transactionDate],
                [, , 'Amount Received ', obj.feeType == '1' || obj.feeType == '6' || obj.feeType == 'W' ? permitFee :obj.feeType == '7' ? planFee:totalAmountPayable],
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
    }



    if (feeType == "U") {
      autoTable(doc, {
        startY: this.yStart - 240,
        html: '#number-table',
        useCss: true,
        //head: [['Product', 'Specification']],

        didDrawCell: function (data: any) {
          if (data.column.dataKey === 0 && data.cell.section === 'body') {
            autoTable(doc, {
              body: fun(obj),

              didParseCell: function (data) {
                var rows = data.table.body;

                if (data.row.index === rows.length - 1) {
                  data.cell.styles.fontStyle = 'bold';
                }

              },
              startY: data.cell.y + 19,
              styles: {
                fontSize: 9,
                cellWidth: 'wrap',
              },
              theme: 'grid',
              bodyStyles: { minCellHeight: 6 },
              // rowPageBreak: 'avoid',
              //columnStyles: { 6: { cellWidth: 40 } },
              columnStyles: styes(obj.feeType),

            });
          }
        },


        bodyStyles: { minCellHeight: 6 },
        didDrawPage: (d) => {
          this.yStart += d?.cursor?.y
          console.log("d?.cursor?.y Type of charges", d?.cursor?.y)
        },
      });
    }
    else {
      autoTable(doc, {
        startY: this.yStart - 240,
        html: '#number-table',
        useCss: true,
        //head: [['Product', 'Specification']],

        didDrawCell: function (data: any) {
          if (data.column.dataKey === 0 && data.cell.section === 'body') {
            autoTable(doc, {
              body: fun(obj),

              didParseCell: function (data) {
                var rows = data.table.body;

                if (data.row.index === rows.length - 1) {
                  data.cell.styles.fontStyle = 'bold';
                }

              },
              startY: data.cell.y + 19,
              styles: {
                fontSize: 9,
                cellWidth: 'wrap',
              },
              theme: 'grid',
              bodyStyles: { minCellHeight: 6 },
              // rowPageBreak: 'avoid',
              //columnStyles: { 6: { cellWidth: 40 } },
              columnStyles: styes(obj.feeType),

            });
          }
        },


        bodyStyles: { minCellHeight: 6 },
        didDrawPage: (d) => {
          this.yStart += d?.cursor?.y
          console.log("d?.cursor?.y Type of charges", d?.cursor?.y)
        },
      });
    }


    this.base64 = doc.output('datauristring');
    // doc.save('payment_receipt');
    doc.save(`payment_receipt-${result.buildingPlanReqDetailId}-${this.getStatusType}`);
    if (result.feeType == '6' || result.feeType == '7' || result.feeType == 'X') {
      this.savePaymentReciptCompletion(this.base64, result.feeType, result);
    } else {

      this.savePaymentRecipt(this.base64, result.feeType, result);
    }
    console.log("payment testing", result.feeType)
  }

  savePaymentRecipt(base64File: any, feeTypes: any, result:any) {
    let file = base64File.split(',')
    let JsonData = {
      "buildingPlanReqDetailGenId": result.buildingPlanReqDetailGenId,
      "feeType": `${feeTypes}`,
      "dmsReceiptDetails": {
        "docContentType": "pdf",
        "docFileName": `payment_receipt-${result.buildingPlanReqDetailId}-${this.getStatusType}`,
        "docByteStream": `${file[1]}`
      }
    }
    console.log("JsonData", JsonData)
    this.service
      .postService(this.apiConstant.saveReceiptDetails, JsonData)
      .subscribe(
        (res: any) => {
          console.log("payment res", res)
        },
        (error) => {
          console.log("reciept not save")
        }
      );
  }
  savePaymentReciptCompletion(base64File: any, feeTypes: any, result:any) {
    let file = base64File.split(',')
    let JsonData = {
      "buildingPlanReqDetailGenId": result.buildingPlanReqDetailGenId,
      "feeType": `${feeTypes}`,
      "dmsReceiptDetails": {
        "docContentType": "pdf",
        "docFileName": `payment_receipt-${result.buildingPlanReqDetailId}-${this.getStatusType}`,
        "docByteStream": `${file[1]}`
      }
    }
    console.log("JsonData", JsonData)
    this.service
      .postService(this.apiConstant.completionCertificate.savePaymentReciptCompletion, JsonData)
      .subscribe(
        (res: any) => {
          console.log("payment res", res)
        },
        (error) => {
          console.log("reciept not save")
        }
      );
  }



  // getJSON() {
  //   return this.result?.buildingPlanReqDetailId;
  // }

  // fileDownload() {
  //   var a = document.createElement('a');
  //   a.href = this.base64;
  //   a.download = 'base64ToPdf.pdf';
  //   a.click();
  // }
  
  generateColumnStyles(feeType: string) {
    const commonStyles = {
      cellWidth: 'auto', // Set the cell width to 'auto' to take up the full width
    };
    if (feeType == 'P') {
      return {
        0: {
          cellWidth: 40,
        },
        1: {
          cellWidth: 190,
        },
        2: {
          cellWidth: 100,
        },
        3: {
          cellWidth: 40,
        },
        4: {
          cellWidth: 220,
        },
        5: {
          cellWidth: 130,
        },
        6: {
          cellWidth: 0,
        },

      }
    }
    if (feeType == 'U') {
      return {
        0: {
          cellWidth: 40,
        },
        1: {
          cellWidth: 190,
        },
        2: {
          cellWidth: 100,
        },
        3: {
          cellWidth: 40,
        },
        4: {
          cellWidth: 220,
        },
        5: {
          cellWidth: 130,
        },
        6: {
          cellWidth: 0,
        },

      }
    }
    if (feeType == '7') {
      return {
        0: {
          cellWidth:50,
        },
        1: {
          cellWidth: 235,
        },
        2: {
          cellWidth: 100,
        },
        3: {
          cellWidth: 235,
        },
        4: {
          cellWidth: 100,
        },
        5: {
          cellWidth: 0,
        },
        6: {
          cellWidth: 0,
        },
      }
    }
    if (feeType == 'Z' || feeType == '2' || feeType == '9' || feeType == 'X') {
      return {
        0: {
          cellWidth: 50,
        },
        1: {
          cellWidth: 173,
        },
        2: {
          cellWidth: 50,
        },
        3: {
          cellWidth: 173,
        },
        4: {
          cellWidth: 50,
        },
        5: {
          cellWidth: 173,
        },
        6: {
          cellWidth: 50,
        },

      }
    }
    if (feeType == '1') {
      return {
        0: {
          cellWidth: 50,
        },
        1: {
          cellWidth: 470,
        },
        2: {
          cellWidth: 200,
        },
        3: {
          cellWidth: 0,
        },
        4: {
          cellWidth: 0,
        },
        5: {
          cellWidth: 0,
        },
        6: {
          cellWidth: 0,
        },

      }
    }
    return {
      0: {
        cellWidth: 50,
      },
      1: {
        cellWidth: 470,
      },
      2: {
        cellWidth: 200,
      },
      3: {
        cellWidth: 0,
      },
      4: {
        cellWidth: 0,
      },
      5: {
        cellWidth: 0,
      },
      6: {
        cellWidth: 0,
      },
    }

  }

  generateBody(obj: any) {
    const {
      otherCharge,
      otherCharges1,
      otherCharges2,
      otherCharges3,
      otherCharges1Remarks,
      otherCharges2Remarks,
      remarks,
      otherChargesNocAgency1,
      otherChargesNocAgency2,
      otherChargesNocAgency1Remarks,
      otherChargesNocAgency2Remarks,
      saralPlanFee,
      wasteCharge,
      developmentCharge,
      interestCharges,
      compensatoryAndRegulatoryCharge,
      adminItCharges,
      plinthFee,
      cessCharge,
      totalAmountPayable,

      stackingCharge,
      bettermentCharge,
      levy,
      additionalLevy,
      conversionCharge,
      parkingCharge,
      djbSewerInfrastructureCharges,
      djbWaterInfrastructureCharges,
      permitFee,
      infrastructureUpgradationCharges,
      externalDevelopmentCharges,
      revisedPermitFee,
      sanctionWithinPermissibleLimit,
      preOccupancyCharge,
      infringementSetback,
      areaDeviationComponent,
      deviationHeight,
      deviationWidthLength,
      increasedSizeCanopy,
      extraSlabWithoutSanction,
      jaliWallBalcony,
      toiletOnTerrece,
      plinthSetbackPortion,
      partitionWallsWithoutSanction,
      terraceTypeConstruction,
      amountReceived,
      compoundingCharge,
      // otherCharges1,
      // otherCharges2,
      // otherCharges3,
      otherCharges4,
      otherCharges5,
      otherCharges6,
      // otherCharges6,
      otherCharges7,
      otherCharges8,
      otherCharges9,
      otherCharges10,
    } = obj;
    console.log("generateBody", obj);


    if (obj.feeType == 'Z') {
      return [
        ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
        ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'DJB Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
        ['2', 'Building Permit Fee', permitFee, '', '', 'DJB & Water Infrastructure Charges', djbWaterInfrastructureCharges,],
        ['3', 'Levy Charges', levy, '', '', '', ''],
        ['4', 'Betterment Charges', bettermentCharge, '', '', '', ''],
        ['5', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
        ['6', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
        ['7', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
        ['8', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
        ['9', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
        ['10', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
        ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
        ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
        ['13', 'Conversion Charges', conversionCharge, '', '', '', ''],
        ['14', 'Parking Charges', parkingCharge, '', '', '', ''],
        ['15', 'Plinth Fee', plinthFee, '', '', '', ''],
        ['16', 'Other Charges ', otherCharge, '', '', '', ''],
        ['17', 'Other Charges (Remarks)', remarks, '', '', '', ''],
        ['18', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
        ['19', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
        ['20', 'Other Charges - 2', otherCharges2, '', '', '', ''],
        ['21', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
        ['22', 'Other Charges: NOC Agency - 1 ', otherChargesNocAgency1, '', '', '', ''],
        ['23', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
        ['24', 'Other Charges: NOC Agency - 2 ', otherChargesNocAgency2, '', '', '', ''],
        ['25', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
        ['', 'TOTAL CHARGES (A)', (totalAmountPayable - cessCharge), 'TOTAL CHARGES (B)', cessCharge, 'TOTAL CHARGES (C)', (djbSewerInfrastructureCharges + djbWaterInfrastructureCharges)],

        ['', '', , '', '', 'GRAND TOTAL (A+B+C) ', totalAmountPayable],

      ];
    }
    else if (obj.feeType == '2' || obj.feeType == '9') {
      return [
        ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
        ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'DJB Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
        ['2', 'Levy Charges', levy, '', '', 'DJB & Water Infrastructure Charges', djbWaterInfrastructureCharges,],
        // ['3', 'Levy Charges', levy, '', '', '', ''],
        ['3', 'Betterment Charges', bettermentCharge, '', '', '', ''],
        ['4', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
        ['5', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
        ['6', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
        ['7', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
        ['8', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
        ['9', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
        ['10', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
        ['11', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
        ['12', 'Conversion Charges', conversionCharge, '', '', '', ''],
        ['13', 'Parking Charges', parkingCharge, '', '', '', ''],
        ['14', 'Plinth Fee', plinthFee, '', '', '', ''],
        ['15', 'Other Charges ', otherCharge, '', '', '', ''],
        ['16', 'Other Charges (Remarks)', remarks, '', '', '', ''],
        ['17', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
        ['18', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
        ['19', 'Other Charges - 2', otherCharges2, '', '', '', ''],
        ['20', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
        ['21', 'Other Charges: NOC Agency - 1 ', otherChargesNocAgency1, '', '', '', ''],
        ['22', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
        ['23', 'Other Charges: NOC Agency - 2 ', otherChargesNocAgency2, '', '', '', ''],
        ['24', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
        ['', 'TOTAL CHARGES (A)', (totalAmountPayable - cessCharge), 'TOTAL CHARGES (B)', cessCharge, 'TOTAL CHARGES (C)', (djbSewerInfrastructureCharges + djbWaterInfrastructureCharges)],
        ['', '', , '', '', 'GRAND TOTAL (A+B+C) ', totalAmountPayable],
        // ['', 'GRAND TOTAL', totalAmountPayable, '']
      ];
    }
    else if (obj.feeType == 'X') {
      return [
        ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
        ['1', 'Stacking Charges', stackingCharge, 'Labour Cess Charges', cessCharge, 'Sewer Infrastructure Charges', djbSewerInfrastructureCharges,],
        ['2', 'Betterment Charges', bettermentCharge, '', '', '', ''],
        ['3', 'Levy Charges', levy, '', '', 'Water Infrastructure Charges', djbWaterInfrastructureCharges,],
        ['4', 'Add. Levy Charges', additionalLevy, '', '', '', ''],
        ['5', 'Conversion Charges', conversionCharge, '', '', '', ''],
        ['6', 'Parking Charges', parkingCharge, '', '', '', ''],
        ['7', 'C & D Waste Charge', wasteCharge, '', '', '', '', ''],
        ['8', 'Development Charges (U/R Colony)', developmentCharge, '', '', '', ''],
        ['9', 'Interest Charges (U/R Colony)', interestCharges, '', '', '', ''],
        ['10', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', '', ''],
        ['11', 'Infrastructure Upgradation Charges', infrastructureUpgradationCharges, '', '', '', ''],
        ['12', 'External Development Charges', externalDevelopmentCharges, '', '', '', ''],
        ['13', 'Admin/IT Charges', adminItCharges, '', '', '', ''],
        ['14', 'Other Charges (Remarks)', otherCharge, '', '', '', ''],
        ['15', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
        ['16', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
        ['17', 'Other Charges: NOC Agency - 1 (Remarks)', otherChargesNocAgency1Remarks, '', '', '', ''],
        ['18', 'Other Charges: NOC Agency - 2 (Remarks)', otherChargesNocAgency2Remarks, '', '', '', ''],
        ['', 'TOTAL CHARGES (A)', (totalAmountPayable - cessCharge), 'TOTAL CHARGES (B)', cessCharge, 'TOTAL CHARGES (C)', (djbSewerInfrastructureCharges + djbWaterInfrastructureCharges)],
        ['', '','', 'GRAND TOTAL (A+B+C)', totalAmountPayable, ''],
      
      ];
    }
    if (obj.feeType == 'U') {
      return [

        ['S. No.', 'Type of charges', 'Amount', 'S. No.', 'Type of charges', 'Amount',],
        ['1', 'C & D Charges', wasteCharge, '1', 'Labour Cess Charges', cessCharge,],
        ['2', 'Saral Revise Plan Fee', saralPlanFee, '', '', ''],
        ['3', 'Plinth Fee', plinthFee, '', '', ''],
        ['4', 'Development Charges (U/R Colony)', developmentCharge, '', '', ''],
        ['5', 'Interest Charges (U/R Colony)', interestCharges, '', '', ''],
        ['6', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', ''],
        ['7', 'Admin/IT Charges ', adminItCharges, '', '', ''],
        ['8', 'Other Charges (Remarks)', remarks, '', '', '', ''],
        ['9', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
        ['10', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
        ['', 'TOTAL CHARGES (A)', (totalAmountPayable - cessCharge), '', 'TOTAL CHARGES (B)', cessCharge, '', ''],
        ['', '', , '', 'GRAND TOTAL (A+B) ', totalAmountPayable, ''],
      ];
    }
    else if (obj.feeType == 'P') {
      // return [
      //   ['S. No.', 'Type of charges', 'Amount', 'Type of charges', 'Amount',],
      //   ['1', 'Saral Plan Fee', saralPlanFee, '', ''],
      //   ['2', 'C & D Charges', wasteCharge, '', ''],
      //   ['3', 'Labour Cess Charges', cessCharge, '', ''],
      //   ['4', 'Admin/IT Charges ', adminItCharges, '', ''],
      //   ['5', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', ''],
      //   ['6', 'Development Charges (U/R Colony)', developmentCharge, '', ''],
      //   ['7', 'Interest Charges (U/R Colony)', interestCharges, '', ''],
      //   ['8', 'Plinth Fee', plinthFee, '', ''],
      //   ['9', 'Other Charges ', otherCharge, '', '', '', ''],
      //   ['10', 'Other Charges (Remarks)', remarks, '', '', '', ''],
      //   ['11', 'Other Charges - 1 ', otherCharges1, '', '', '', ''],
      //   ['12', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
      //   ['13', 'Other Charges - 2', otherCharges2, '', '', '', ''],
      //   ['14', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
      //   ['', 'TOTAL CHARGES', '', 'TOTAL CHARGES', ''],
      //   ['', 'GRAND TOTAL', totalAmountPayable],
      // ]

      return [

        ['S. No.', 'Type of charges', 'Amount', 'S. No.', 'Type of charges', 'Amount',],
        ['1', 'C & D Charges', wasteCharge, '1', 'Labour Cess Charges', cessCharge,],
        ['2', 'Saral Revise Plan Fee', saralPlanFee, '', '', ''],
        ['3', 'Plinth Fee', plinthFee, '', '', ''],
        ['4', 'Development Charges (U/R Colony)', developmentCharge, '', '', ''],
        ['5', 'Interest Charges (U/R Colony)', interestCharges, '', '', ''],
        ['6', 'Compensatory / Regulatory Charges', compensatoryAndRegulatoryCharge, '', '', ''],
        ['7', 'Admin/IT Charges ', adminItCharges, '', '', ''],
        ['8', 'Other Charges (Remarks)', remarks, '', '', '', ''],
        ['9', 'Other Charges - 1 (Remarks)', otherCharges1Remarks, '', '', '', ''],
        ['10', 'Other Charges - 2 (Remarks)', otherCharges2Remarks, '', '', '', ''],
        ['', 'TOTAL CHARGES (A)', (totalAmountPayable - cessCharge), '', 'TOTAL CHARGES (B)', cessCharge, '', ''],
        ['', '', , '', 'GRAND TOTAL (A+B) ', totalAmountPayable, ''],
      ];
    }
    else if (obj.feeType == '8') {
      return [
        ['S. No.', 'Type of charges', 'Amount',],
        ['1', 'Revised Permit Fee', revisedPermitFee,],
        ['', 'GRAND TOTAL', revisedPermitFee]
      ]
    }
    else if (obj.feeType == '6') {
      return [
        ['S. No.', 'Type of charges', 'Amount',],
        ['1', 'Completion Permit Fee', permitFee,],
        ['', 'GRAND TOTAL', permitFee]
      ]
    } else if (obj.feeType == '7') {
      return [
        ['S. No.', 'Type of charges ', 'Amount ', 'Type of charges ', 'Amount '],
        ['1', 'Admin IT Charge', adminItCharges, 'Labour CESS Charge', cessCharge,],
        ['2', 'Area beyond sanction but within permissible limit', sanctionWithinPermissibleLimit, ''],
        ['3', 'Pre-occupancy Charges', preOccupancyCharge, '', ''],
        ['4', 'Infringement of Set Back', infringementSetback, '', ''],
        ['5', 'Deviation of areas of various component', areaDeviationComponent, '', ''],
        ['6', 'Deviation of height', deviationHeight, '', '', ''],
        ['7', 'Deviation of width & length', deviationWidthLength, '', ''],
        ['8', 'Increase in size of canopy', increasedSizeCanopy, '', ''],
        ['9', 'End Walls Upto 0.9 Meter in width in terrace type construction', terraceTypeConstruction, '', ''],//
        ['10', 'Enclosing of front balcony by Jali Wall', jaliWallBalcony, '', ''],
        ['11', 'Toilet on Terce', toiletOnTerrece, '', ''],
        ['12', 'Plinth steps in set-back portion', plinthSetbackPortion, '', ''],
        ['13', 'Partition walls provided without sanction', partitionWallsWithoutSanction, '', ''],
        ['14', 'Extra slab in mumty constructed without sanction', extraSlabWithoutSanction, '', ''],
        ['15', 'Compounding Charges', compoundingCharge, '', ''],
        ['16', 'Other Charges - 1', otherCharges1, '', ''],
        ['17', 'Other Charges - 2', otherCharges2, '', ''],
        ['18', 'Other Charges - 3 ', otherCharges3, '', ''],
        ['19', 'Other Charges - 4', otherCharges4, '', ''],
        ['20', 'Other Charges - 5', otherCharges5, '', ''],
        ['21', 'Other Charges - 6', otherCharges6, '', ''],
        ['22', 'Other Charges - 7 ', otherCharges7, '', ''],
        ['23', 'Other Charges - 8', otherCharges8, '', ''],
        ['24', 'Other Charges - 9 ', otherCharges9, '', ''],
        ['25', 'Other Charges - 10', otherCharges10, '', ''],
        // ['', 'GRAND TOTAL', amountReceived, '']
        ['', 'TOTAL CHARGES (A)', (amountReceived - cessCharge), 'TOTAL CHARGES (B)', cessCharge],
        [ '', , '', 'GRAND TOTAL (A+B) ', amountReceived, ''],
      ]
    }
    else if (obj.feeType == 'W') {
      return [
        ['','Re-Apply 1 Building Permit Fee', permitFee],
      ]
    }
    else {
      return [
        ['S. No.', 'Type of charges', 'Amount',],
        ['1', 'Building Permit Fee', permitFee,],
        ['', 'GRAND TOTAL', permitFee]
      ]
    }
  }

  getPaymentName(feeType: string) {
    if (feeType === 'P') {
      this.getStatusType = 'Saral Plan Fee'
      return 'Saral Plan Fee'
    }
    if (feeType === 'U') {
      this.getStatusType = 'Saral Revise Sanction'
      return this.result.moduleName
    }
    if (feeType === 'Z') {
      this.getStatusType = 'Upto 500 Plan Fee'
      return 'Upto 500 Plan Fee'
    }
    if (feeType == '1') {
      this.getStatusType = 'Sanction Permit Fee'
      return 'Sanction Permit Fee'
    }
    if (feeType == '8') {
      this.getStatusType = 'Revised  Permit Fee'
      return 'Revised Permit Fee'
    }
    if (feeType == '9') {
      this.getStatusType = 'Revised  Plan Fee'
      return 'Revised Plan Fee'
    }
    if (feeType == '2') {
      this.getStatusType = 'Sanction Plan Fee'
      return 'Sanction Plan Fee'
    }
    if (feeType == '6') {
      this.getStatusType = 'Completoin Permit Fee'
      return 'Completoin Permit Fee'
    }
    if (feeType == '7') {
      this.getStatusType = 'Completoin Plan Fee'
      return 'Completoin Plan Fee'
    }
    if (feeType == 'W') {
      this.getStatusType = 'Rejection Reapply Permit Fee'
      return 'Rejection Reapply ' + this.reApplyVersion +  ' Permit Fee'
    }
    if (feeType == 'X') {
      this.getStatusType = 'Rejection Reapply Plan Fee'
      return 'Rejection Reapply ' + this.reApplyVersion + ' Plan Fee'
    }
    return ''
  }

}
