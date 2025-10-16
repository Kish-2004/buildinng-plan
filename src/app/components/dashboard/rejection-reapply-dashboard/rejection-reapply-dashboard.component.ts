import { HttpUrlEncodingCodec } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-rejection-reapply-dashboard',
  templateUrl: './rejection-reapply-dashboard.component.html',
  styleUrls: ['./rejection-reapply-dashboard.component.scss']
})
export class RejectionReapplyDashboardComponent {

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
  constructor(private service: McdService, 
    private dialogRef: MatDialog,
    private router: Router,
    private activatedRoute: ActivatedRoute,) { }

  activeUser: any;
  reports = [];
  filteredArray = [];
  spinerLoader: boolean = false;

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
  noRecordsFound:boolean = false;

  ngOnInit() {
    this.dialogRef.closeAll()
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    this.activeUser = data.mcdApplicationUser.biometricId;
    this.getRejection_Reapply_TableData();
  }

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

  getRejection_Reapply_TableData(){
    this.spinerLoader = true;
    let request: any = encodeURIComponent(this.activeUser)

    let requestData: any = '?userId=' + request;

    this.service.getRejectionReapply(this.apiConstant.rejectionReapply.rejectionReapplyDashboardData, requestData).subscribe((res: any) => {
      console.log("**************", res.data);
      if (res?.data.length == 0) {
        this.spinerLoader = false;
        this.noRecordsFound = true;
        return
      } else {
        this.spinerLoader = false;
        this.reports = res?.data;
        this.updateVariables(res?.data)
        this.dataSource = new MatTableDataSource(res?.data);
        console.log(this.dataSource);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
        console.log('paginator value is' + this.paginator)
        this.noRecordsFound = false;
      }
      // this.reports=res.data;
      // this.updateVariables(res.data)

      // this.dataSource = new MatTableDataSource(res.data);
      // this.dataSource.sort = this.sort;
      // this.dataSource.paginator = this.paginator;
    })
  }

  sortChange(event: any) {
    //console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }

  getRouterLink(moduleId:any, moduleName: string, status: string, reqId: string, reqGenID: string,reqModuleType:any) {
    console.log("moduleId", moduleId);
    console.log("moduleName=====", moduleName);
    console.log("status", status);
    console.log(reqId);
    console.log(reqGenID);

    if(moduleId === 'Re-Apply'){
      this.router.navigate(['rejection-reapply'],  {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: reqGenID,
          reqId: reqId,
          modID: reqModuleType
        }
      })
    }
    else{
      this.router.navigate(['rejection-reapply'],  {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: reqGenID,
          reqId: reqId,
          //modID: moduleId
        }
      })
   
    }
  }

}
