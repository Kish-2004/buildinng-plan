import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ChangeArchitectComponent } from '../change-architect/change-architect.component';

@Component({
  selector: 'app-common-dashboard',
  templateUrl: './common-dashboard.component.html',
  styleUrls: ['./common-dashboard.component.scss']
})
export class CommonDashboardComponent {
  dataSource!: MatTableDataSource<any>;
  dataSource1!: MatTableDataSource<any>;
  activeUser: any;
  apiConstant = API_PATH;
  // @ViewChild(MatPaginator) paginator!: MatPaginator;
  // @ViewChild(MatPaginator) paginator1!: MatPaginator;
  @ViewChild('paginator', {static: true}) paginator!: MatPaginator;
  @ViewChild('paginator1', {static: true}) paginator1!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatSort) sort1!: MatSort;
  spinerLoader: boolean = false;
  displayedColumns: string[] =
  ['SNo', 'RequestID', 'PlanType', 'BuildingType', 'BuildingSubtype', 'Zone', 'PlotArea', 'RiskCategory', 'RequestType', 'Status', 'Created Date'];
  displayedColumns1: string[] =
  ['SNo', 'TempID', 'OwnerType', 'OwnerName', 'Mobile', 'Address', 'action'];
  reports: any;
  public link: any;
  public queryParams: any;
constructor(private service: McdService,private router: Router, public dialog: MatDialog,) { }

ngOnInit() {
  let data: any = localStorage.getItem('userData');
  data = JSON.parse(data);
  this.activeUser = data.mcdApplicationUser.biometricId;
  this.getOwnerMobileno()
  this.getOwnerTempReqDetails()
}

getOwnerMobileno(){
  this.spinerLoader = true;
  let request: any = encodeURIComponent(this.activeUser )
  console.log("")
  let requestData: any = '?loginId=' + request;
  this.service.getDataService(this.apiConstant.propertyOwner.getOwnerMobile, requestData).subscribe((res: any) => {
    console.log("mobile no--------------------->",res)
    this.getRequestDetailData(res.contactNo)
  })
}

getOwnerTempReqDetails(){
  this.spinerLoader = true;
  let request: any = encodeURIComponent(this.activeUser )
  console.log("paginator temp--------------",this.paginator1)
  let requestData: any = '?createdBy=' + request;
  this.service.getDataService(this.apiConstant.propertyOwner.ownerTempReqData, requestData).subscribe((res: any) => {
    console.log("mobile no--------------------->",res)
    this.spinerLoader = false;
    this.reports = res.data;
    //this.updateVariables(res)
    this.dataSource1 = new MatTableDataSource(res.data);
    this.dataSource1.sort = this.sort1;
    this.dataSource1.paginator = this.paginator1;
    console.log('paginator value is' + this.paginator)
  })
}

getRequestDetailData(mobileNo:any){
  console.log("this.paginator--------------------------------->",this.paginator)
  this.service.getRejectionReapplyCAFData(this.apiConstant.propertyOwner.getRequestDetails, mobileNo).subscribe((res: any) => {
    this.spinerLoader = false;
    this.reports = res;
    this.updateVariables(res)
    this.dataSource = new MatTableDataSource(res);
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    console.log('paginator value is' + this.paginator)
  })
    //console.log("**************", res.data);
}

saralTableData() {
  this.spinerLoader = true;
  let request: any = encodeURIComponent(this.activeUser )

  let requestData: any = '?userId=' + request;
   console.log("this.paginator--------------------------------->",this.paginator)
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

sortChangeOther(event: any) {
  console.log(event);
  this.dataSource1.data = this.dataSource1.data.reverse()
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
  // this.PENDING_REQUESTS = p;
  // this.TOTAL_REQUESTS = t;
  // this.FINISHED_REQUESTS = f;
}

getNavigate(tempId:any){
  this.router.navigate(['main/owner-registration/dashboard/temp-view/' + tempId])
}

setLink(element: any): void {
  this.link = this.getRouterLink(element.moduleType, element.status, element.buildingPlanReqDetailGenId, element.obpRequestType, element.moduleName);
  this.queryParams = { reqGenID: element.buildingPlanReqDetailGenId, reqId: element.buildingPlanReqDetailId, modID: element.moduleType };
  this.router.navigate([this.link], { queryParams: { reqGenID: element.buildingPlanReqDetailGenId, reqId: element.buildingPlanReqDetailId, modID: element.moduleType } });
}

getRouterLink(moduleType: string, status: string, reqId: string, reqTypes: string, moduleName: string): string {
   console.log("reqId ==",reqId + ", moduleType ==" + moduleType + ", moduleName== " + moduleName + ", status ==" + status + ", reqTypes ==" + reqTypes);
     let route = ''
 console.log("2-------------------------->",moduleType)
 console.log("sancation ------------>",moduleName)
     // SARAL REVISE ROUTES
     if (moduleType == '2') {
       if (status.endsWith('New')) {
         return 'main/dashboard/' + 'Saral-Revise/success'
       }
 
       if ((status.endsWith("assed"))) {
         route = 'Revised';
         return 'main/dashboard/' + 'Saral-Revise/' + route
       }
       if (status.endsWith("Paid") || status.endsWith("Released") || status.endsWith("ReUploaded")) {
         return 'main/dashboard/' + 'Saral-Revise/' + 'release'
       }
       if ((status.endsWith("Signature ") || status.endsWith("Signature") || status.includes("Rejected"))) {
         return 'main/dashboard/' + 'Saral-Revise/' + 'fullForm'
       }
       else if (status.endsWith("Validation Error") || status.endsWith("By Law Error")) {
         route = 'error';
         return 'main/dashboard/' + 'Saral-Revise/' + route
       }
 
 
 
     }
     // revised
     if (moduleName?.includes("Revised")) {
       route = 'revised'
       if (status.endsWith('Back')) {
         return 'main/dashboard/' + 'revise-dashboard/revise/refer-back'
       }
       if (status.endsWith("rror")) {
         return 'main/dashboard/' + 'revise-dashboard/revise-error'
       }
       if (status.includes("Uploaded")) {
         return 'main/dashboard/' + 'revise-dashboard/' + 'drawing-uploaded'
       }
       if (status.includes("Process")) {
         return 'main/dashboard/' + 'revise-dashboard/' + 'under-process'
       }
       if (status.includes("Plan Fee Paid")) {
         return 'main/dashboard/'+ 'revise-dashboard/' + 'plan-paid'
       }
       if (status.includes("Permit fee Paid")) {
         return 'main/dashboard/' + 'revise-dashboard/' + 'permit-paid'
       }
       if (status.includes("Initiated")) {
         return 'main/dashboard/' + 'revise-dashboard/' + 'revised-Initiated'
       }
       if (status.includes("Rejected")) {
         return 'main/dashboard/' + 'revise-dashboard/' + 'fullForm'
       }
       if (status.includes("Signature")) {
         return 'main/dashboard/' + 'revise-dashboard/' + 'pending-signature'
       }
       else if (status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied") || status.endsWith("Uploaded")) {
         return 'main/dashboard/' + 'revise-dashboard/' + 'release'
         // route = 'release'
       }
       if (moduleName.includes("Sanction")) {
         console.log("route------------------->",route)
         return 'main/dashboard/' + "sanctionBuildingPlan/" + route
       } else {
         return 'main/dashboard/' + "upto500BuildingPlan/" + route
       }
     }
     // completion
     if (moduleName?.includes("Completion")) {
       route = 'completion'
       if (status.endsWith('Back')) {
         return 'main/dashboard/' + 'completion-certificates/completion/refer-back'
       }
       if (status.endsWith("rror")) {
         return 'main/dashboard/' + 'completion-certificates/completion-error'
       }
       if (status.includes("Uploaded")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'drawing-uploaded'
       }
       if (status.includes("Process")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'under-process'
       }
       if (status.includes("Plan Fee Paid")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'plan-paid'
       }
       if (status.includes("Permit fee Paid")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'permit-paid'
       }
       if (status.includes("Initiated")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'revised-Initiated'
       }
       if (status.includes("Rejected")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'fullForm'
       }
       if (status.includes("Certificate Issued")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'certificate-issued'
       }
       if (status.includes("Pending for DS")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'pending-signature'
       }
       else if (status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied") || status.endsWith("Uploaded")) {
         return 'main/dashboard/' + 'completion-certificates/' + 'release'
         // route = 'release'
       }
       if (moduleName.includes("Sanction")) {
         return 'main/dashboard/' + "sanctionBuildingPlan/" + route
       } else {
         return 'main/dashboard/' + "sanctionBuildingPlan/" + route
       }
     }
     // rejection reaply
     if (moduleName?.includes("Re-Apply")) {
       route = 'reapply';
       if ((status.endsWith("assed"))) {
         return 'main/dashboard/'+'rejection-reapply/' + 'formTwo'
       }
       else if (status.endsWith("Validation Error") || status.endsWith("By Law Error")) {
         route = 'error';
         return 'main/dashboard/'+'rejection-reapply/' + route + '/' +  reqId
       }
       else if (status.endsWith("New")) {
         route = 'viewFormOne/';
         return 'main/dashboard/'+'rejection-reapply/' + route + '/' +  reqId
       }
       else if (status.endsWith("Refer Back")) {
         return route = 'rejection-reapply/' + 'referBack'
       }
       // else if (status.endsWith("ReUploaded")) {
       //   return route = 'showReferback/' + reqId
       // }
       else if (status.endsWith("Uploaded")) {
         return 'main/dashboard/'+'rejection-reapply/' + 'drawing-uploaded'
       }
       else if (status.endsWith("Signature ") || status.endsWith("Signature") || status.endsWith("Approved") || status.includes("Rejected") || status.includes("Initiated") || status.includes("Process")) {
         return 'main/dashboard/'+'rejection-reapply/' + 'fullForm'
       } 
       else if (status.includes("Permit fee Paid")) { 
         // return 'rejection-reapply/' + 'saralSanction'
         return 'main/dashboard/'+'rejection-reapply/' + 'permit-paid'
       }
        else if (status.endsWith("anction")) {
         return route = 'main/dashboard/'+'rejection-reapply/' + 'saralSanction'
       }
       else if (status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied")) {
         return 'main/dashboard/'+'rejection-reapply/' + 'release'
       }
       else{
         return 'main/dashboard/'+'rejection-reapply-viewForm'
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
       return 'main/dashboard/'+ 'saralBuildingPlan/' + route
     }
     if (moduleType == '3') {
       return 'main/dashboard/' + 'upto500BuildingPlan/' + route
     }
     if (moduleType == '4') {
       console.log("sancation building plan",route)
       return 'main/dashboard/' + 'sanctionBuildingPlan/' + route
     }
 
     if ((moduleType == '8' || moduleName == 'Revise Plinth') &&
       (status.endsWith("assed") ||
         (status.endsWith("Signature ") || status.endsWith("Signature")) ||
         (status.endsWith("anction")) || (status.endsWith("Refer Back")) || (status.endsWith("By Law Error")) ||
         (status.endsWith("Validation Error")) || (status.endsWith("ReUploaded")) ||
         status.endsWith("aid") || status.endsWith("Released") || status.endsWith("Applied") || status.endsWith("Uploaded") || status.endsWith("uploaded"))) {
       route = 'release';
       return 'main/dashboard/'+'revise-dashboard/' + 'reviseApiLink/' + route
     }
     if (moduleName == 'Revise Plinth' && (status.endsWith("Pending for DS") || status.endsWith("Observations"))){
       route = 'fullForm';
       return 'main/dashboard/'+'revise-dashboard/' + route
     }
     // console.log("reqType", reqType)
     let reqType = reqTypes;
     reqType = reqTypes == 'SANCTIONPLAN' ? 'sanctionBuildingPlan/' : 'upto500BuildingPlan/'
     if (moduleType == '6') {
       // console.log("reqType", reqType)
       console.log(" reqType + route", reqType + route)
         return reqType + route
     }
     return ''
 
   }

   changeArchitect(data:any){
    if (this.dialog) {
      let confirmDialog: any = this.dialog.open(ChangeArchitectComponent, {
        width: "73%",
        disableClose: true,
        data: {
          id: "temp",
          title: "Status Registration",
          responseData: data,
        }
      });
      confirmDialog.afterClosed().subscribe((result: any) => {
        console.log(result);
      });
    } else {
      console.error("this.dialog is undefined");
    }
  }
}
