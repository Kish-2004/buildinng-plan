
// import { ConnectedOverlayPositionChange } from '@angular/cdk/overlay';
import { Component, OnInit, ViewChild } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { HttpUrlEncodingCodec } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { LoadingPopupComponent } from '../common-components/loading-popup/loading-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { RenewalPopupComponent } from './renewal-popup/renewal-popup.component';
import { map } from 'rxjs';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  TOTAL_REQUESTS = 0;
  PENDING_REQUESTS = 0;
  FINISHED_REQUESTS = 0;

  apiConstant = API_PATH;
  encodeValues: any = new HttpUrlEncodingCodec
  displayedColumns: string[] =
    ['SNo', 'RequestID', 'PlanType', 'BuildingType', 'BuildingSubtype', 'Zone', 'PlotArea', 'RiskCategory', 'RequestType', 'Status', 'Created Date'];
  renewalData: any;
  constructor(private service: McdService, private dialogRef: MatDialog) { }

  activeUser: any;
  reports = [];
  filteredArray = [];
  spinerLoader: boolean = false;
  filterRequests(type: string) {
    console.log("report", this.reports);

    let pendingStatus = [
      'Error',
      'Passed',
      'Permit fee Paid',
      'Refer Back',
      'Under Process'
    ]

    let approvedStatus = ['Plan Fee Paid',
      'Pending for Digital Signaturee',
      'Processing Drawing PDF',
      'Plan Released',
      'Plan Sanction']

    if (type === 'pending') {
      this.filteredArray = this.reports.filter((report: any) => {
        return pendingStatus.some(char => report.status.endsWith(char))
      })
    }
    else if (type === 'approved') {
      this.filteredArray = this.reports.filter((report: any) => {
        return approvedStatus.some(char => report.status.endsWith(char))
      })
    }
    else {
      this.filteredArray = this.reports;
    }
    console.log("filteredArray", this.filteredArray);
    this.dataSource = new MatTableDataSource(this.filteredArray as Array<any>);
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  ngOnInit() {
    this.dialogRef.closeAll()
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    this.activeUser = data.mcdApplicationUser.biometricId;
    this.saralTableData();
    if (data?.mcdApplicationUser?.isActive == 'R') {
      //  this.openRenewalPopUp()
      this.checkForRenewalRegistration()
    }
  }

  checkForRenewalRegistration() {
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    let loginId = user?.mcdApplicationUser?.loginId;
    const linkref = `?loginID=${loginId}`;

    let apiUrl: string;

    if (!loginId.startsWith('se')) {
      apiUrl = `${API_PATH.Registration.checkRenewalRegistration}${linkref}`;
    } else {
      apiUrl = `${API_PATH.Registration.checkSERenewalRegistration}${linkref}`;
    }

    return this.service.getViewEng(apiUrl).subscribe((res: any) => {
      // this.renewalData = res?.data; // Assign data here
      // return res?.data;
      if (res.data == null) {
        this.openRenewalPopUp()
      }
    })

  }

  openRenewalPopUp() {

    if (this.dialogRef) {
      let confirmDialog: any = this.dialogRef.open(RenewalPopupComponent, {
        width: "40%",
        disableClose: true,
        data: {
          id: "view-status",
          title: "Warning",
          // responseData: data
        }
      });
      confirmDialog.afterClosed().subscribe((result: any) => {
        console.log(result);
      });
    } else {
      console.error("this.dialog is undefined");
    }
  }

  saralTableData() {
    this.spinerLoader = true;
    let request: any = encodeURIComponent(this.activeUser)

    let requestData: any = '?userId=' + request;

    this.service.getDataService(this.apiConstant.dashboardSaralTableData, requestData).subscribe((res: any) => {
      console.log("**************", res.data);
      if (res?.data == null) {
        this.spinerLoader = false;
        return
      } else {
        this.spinerLoader = false;
        this.reports = res?.data;
        this.updateVariables(res?.data)
        this.dataSource = new MatTableDataSource(res?.data);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
        console.log('paginator value is' + this.paginator)
      }
      // this.reports=res.data;
      // this.updateVariables(res.data)

      // this.dataSource = new MatTableDataSource(res.data);
      // this.dataSource.sort = this.sort;
      // this.dataSource.paginator = this.paginator;
    })
  }

  sortChange(event: any) {
    console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }


  updateVariables(data: any) {

    let pendingStatus = [
      'Error',
      'Passed',
      'Permit fee Paid',
      'Refer Back',
      'Under Process'
    ]

    let approvedStatus = ['Plan Fee Paid',
      'Pending for Digital Signaturee',
      'Processing Drawing PDF',
      'Plan Released',
      'Plan Sanction']

    var p = 0;
    var t = 0;
    var f = 0;
    (data as Array<any>).forEach(function (obj) {
      if (!obj.status) return

      t += 1

      if (pendingStatus.some(char => obj.status.endsWith(char))) {
        //console.log("obj.status", obj.status)
        p += 1
      }
      else if (approvedStatus.some(char => obj.status.endsWith(char))) {
        // console.log("obj.status", obj.status)
        f += 1
      }

    })
    this.PENDING_REQUESTS = p;
    this.TOTAL_REQUESTS = t;
    this.FINISHED_REQUESTS = f;
  }

  getRouterLink(moduleType: string, status: string, reqId: string, reqTypes: string, moduleName: string): string {
    // console.warn("reqId ==", reqId + ", moduleType ==" + moduleType + ", moduleName== " + moduleName + ", status ==" + status + ", reqTypes ==" + reqTypes);
    let route = ''

    // SARAL REVISE ROUTES
    if (moduleType == '2') {
      if (status.endsWith('New')) {
        return 'Saral-Revise/success'
      }

      if ((status.endsWith("assed"))) {
        route = 'Revised';
        return 'Saral-Revise/' + route
      }
      if (status.endsWith("Paid") || status.endsWith("Released") || status.endsWith("ReUploaded")) {
        return 'Saral-Revise/' + 'release'
      }
      if ((status.endsWith("Signature ") || status.endsWith("Signature") || status.includes("Rejected"))) {
        return 'Saral-Revise/' + 'fullForm'
      }
      else if (status.endsWith("Validation Error") || status.endsWith("By Law Error")) {
        route = 'error';
        return 'Saral-Revise/' + route
      }



    }
    // revised
    if (moduleName?.includes("Revised")) {
      route = 'revised'
      if (status.endsWith('Back')) {
        return 'revise-dashboard/revise/refer-back'
      }
      if (status.endsWith("rror")) {
        return 'revise-dashboard/revise-error'
      }
      if (status.includes("Uploaded")) {
        return 'revise-dashboard/' + 'drawing-uploaded'
      }
      if (status.includes("Process")) {
        return 'revise-dashboard/' + 'under-process'
      }
      if (status.includes("Plan Fee Paid")) {
        return 'revise-dashboard/' + 'plan-paid'
      }
      if (status.includes("Permit fee Paid")) {
        return 'revise-dashboard/' + 'permit-paid'
      }
      if (status.includes("Initiated")) {
        return 'revise-dashboard/' + 'revised-Initiated'
      }
      if (status.includes("Rejected")) {
        return 'revise-dashboard/' + 'fullForm'
      }
      if (status.includes("Signature")) {
        return 'revise-dashboard/' + 'pending-signature'
      }
      else if (status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied") || status.endsWith("Uploaded")) {
        return 'revise-dashboard/' + 'release'
        // route = 'release'
      }
      if (moduleName.includes("Sanction")) {
        return "sanctionBuildingPlan/" + route
      } else {
        return "upto500BuildingPlan/" + route
      }
    }
    // completion
    if (moduleName?.includes("Completion")) {
      route = 'completion'
      // if (status.endsWith('Completion Certificate - Self Conformity Test Passed')) {
      //   return 'completion-certificates/completionReferback'
      // }
      if (status.endsWith('Back')) {
        return 'completion-certificates/completion/refer-back'
      }
      if (status.endsWith("rror")) {
        return 'completion-certificates/completion-error'
      }
      if (status.includes("Uploaded")) {
        return 'completion-certificates/' + 'drawing-uploaded'
      }
      if (status.includes("Process")) {
        return 'completion-certificates/' + 'under-process'
      }
      if (status.includes("Plan Fee Paid")) {
        return 'completion-certificates/' + 'plan-paid'
      }
      if (status.includes("Permit fee Paid")) {
        return 'completion-certificates/' + 'permit-paid'
      }
      if (status.includes("Initiated")) {
        return 'completion-certificates/' + 'revised-Initiated'
      }
      if (status.includes("Rejected")) {
        return 'completion-certificates/' + 'fullForm'
      }
      if (status.includes("Certificate Issued")) {
        return 'completion-certificates/' + 'certificate-issued'
      }
      if (status.includes("Pending for DS")) {
        return 'completion-certificates/' + 'pending-signature'
      }
      else if (status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied") || status.endsWith("Uploaded")) {
        return 'completion-certificates/' + 'release'
        // route = 'release'
      }
      if (moduleName.includes("Sanction")) {
        return "sanctionBuildingPlan/" + route
      } else {
        return "sanctionBuildingPlan/" + route
      }
    }

    // rejection reaply
    if (moduleName?.includes("Re-Apply")) {
      route = 'reapply';
      if ((status.endsWith("assed"))) {
        return 'rejection-reapply/' + 'formTwo'
      }
      else if (status.endsWith("Validation Error") || status.endsWith("By Law Error")) {
        route = 'error';
        return 'rejection-reapply/' + route + '/' + reqId
      }
      else if (status.endsWith("New")) {
        route = 'viewFormOne/';
        return 'rejection-reapply/' + route + '/' + reqId
      }
      else if (status.endsWith("Refer Back")) {
        return route = 'rejection-reapply/' + 'referBack'
      }
      else if (status.endsWith("Uploaded")) {
        return 'rejection-reapply/' + 'drawing-uploaded'
      }
      else if (status.endsWith("Signature ") || status.endsWith("Signature") || status.endsWith("Approved") || status.includes("Rejected") || status.includes("Initiated") || status.includes("Process")) {
        return 'rejection-reapply/' + 'fullForm'
      }
      else if (status.includes("Permit fee Paid")) {
        // return 'rejection-reapply/' + 'saralSanction'
        return 'rejection-reapply/' + 'permit-paid'
      }
      else if (status.endsWith("anction")) {
        return route = 'rejection-reapply/' + 'saralSanction'
      }
      else if (status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied")) {
        return 'rejection-reapply/' + 'release'
      }
      else {
        return 'rejection-reapply-viewForm'
      }

    }
    // console.log(moduleType);

    if (status.endsWith("New")) {
      route = 'viewFormOne/' + reqId;
    }
    // else if (status.endsWith("Dwg ReUploaded")) {
    //   route = 'DwgReUploaded'
    // } 
    else if (status.endsWith("assed")) {
      route = 'formTwo'
    } else if (status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied") || status.endsWith("Uploaded")) {
      route = 'release'
    } else if (status.endsWith("Signature ") || status.endsWith("Signature")) {
      route = 'fullForm'
    } else if (status.endsWith("anction")) {
      route = 'saralSanction'
    } else if (status.endsWith("Refer Back")) {
      route = 'referBack'
    } else if (status.endsWith("By Law Error")) {
      route = 'error/' + reqId;
    } else if (status.endsWith("Validation Error")) {
      route = 'error/' + reqId;
    } else if (status.endsWith("ReUploaded")) {
      route = 'showReferback/' + reqId
    } else {
      route = 'fullForm'
    }
    if (moduleType == '1') {
      return 'saralBuildingPlan/' + route
    }
    if (moduleType == '3') {
      return 'upto500BuildingPlan/' + route
    }
    if (moduleType == '4') {
      return 'sanctionBuildingPlan/' + route
    }

    //Additon-Alteration 
    if (moduleType === '13') {
      console.log(status,"status.....");
      
      if (status === 'Alteration Request Drawing Uploaded') {
        return "../../main/addition-alteration/form-one-view";
      }else if (status === 'Alteration Permit Fee Paid' || status === 'Alteration Rejection DS pending' || status === 'Alteration Plan Sanction' || status === 'Alteration Request Under Process' || status === 'Alteration Plan Sanction' || status === 'Alteration Building plan DS pending'){
        return "../../main/addition-alteration/form-two-view";
      } else if (status === 'Alteration Self Conformity Test Passed' || status === 'Alteration Plan Fee Paid') {
        return "../../main/addition-alteration/form-two";
      }else if(status === 'Alteration Refer Back'){
        return "../../main/addition-alteration/referBackSubmit";
      }
    }

    if ((moduleType == '8' || moduleName == 'Revise Plinth') &&
      (status.endsWith("assed") ||
        (status.endsWith("Signature ") || status.endsWith("Signature")) ||
        (status.endsWith("anction")) || (status.endsWith("Refer Back")) || (status.endsWith("By Law Error")) ||
        (status.endsWith("Validation Error")) || (status.endsWith("ReUploaded")) ||
        status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied") || status.endsWith("Uploaded") || status.endsWith("uploaded"))) {
      route = 'release';
      return 'revise-dashboard/' + 'reviseApiLink/' + route
    }
    if (moduleName == 'Revise Plinth' && (status.endsWith("Pending for DS") || status.endsWith("Observations"))) {
      route = 'fullForm';
      return 'revise-dashboard/' + route
    }
    // console.log("reqType", reqType)
    let reqType = reqTypes;
    reqType = reqTypes == 'SANCTIONPLAN' ? 'sanctionBuildingPlan/' : 'upto500BuildingPlan/'
    if (moduleType == '6') {
      // console.log("reqType", reqType)
      return reqType + route
    }
    return ''

  }


}

