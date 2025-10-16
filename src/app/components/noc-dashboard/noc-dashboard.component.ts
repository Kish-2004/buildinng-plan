import { Component, ViewChild, OnInit, AfterViewInit } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { HttpUrlEncodingCodec } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-noc-dashboard',
  templateUrl: './noc-dashboard.component.html',
  styleUrls: ['./noc-dashboard.component.scss']
})
export class NocDashboardComponent implements OnInit {
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  // TOTAL_REQUESTS = 0;
  // PENDING_REQUESTS = 0;
  // FINISHED_REQUESTS = 0;

  apiConstant = API_PATH;
  encodeValues: any = new HttpUrlEncodingCodec
  displayedColumns: string[] =
    ['SNo', 'RequestID', 'PlanType', 'BuildingType', 'BuildingSubtype', 'Zone', 'PlotArea', 'RiskCategory', 'RequestType', 'Status', 'Created Date'];
  activeUser: any;
  userData: any;
  reports = [];
  spinerLoader!: boolean;
  headerName: any;
  constructor(
    private mcdService: McdService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {
   // console.log("Hello Test");
  }




  ngOnInit() {
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
     //console.log(data);
    this.activeUser = data.mcdApplicationUser.biometricId;
   // console.log(this.activeUser);
    this.headerName = this.activeUser == "Railway-deptt" ? 'Railway' : (this.activeUser == "ce-dmrc" ? 'DMRC': (this.activeUser == "cif-delhi" ? 'CIF Delhi':(this.activeUser == "MEMBERSECYHCC" ? 'HCC Delhi': (this.activeUser == 'djb-water' ? 'DJB':'Dashboard'))))
    this.nocDashboardData(data);
  }

  sortChange(event: any) {
    console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }


  getRouterLink(moduleType: string, status: string, reqId: string, reqGenID:string){
    let route = ''
    if (status.endsWith("Permit fee Paid")) {
      route = "PermitFeePaid";
      if (moduleType == '4' || moduleType == '10') { 
        this.router.navigate(['main-noc-dashboard',route], {
          relativeTo: this.activatedRoute,
           queryParams: {
             reqGenID: reqGenID,
             reqId: reqId,          
           }
        })
      }
    }
    
  }

  // updateVariables(data: any) {

  //   let pendingStatus = [
  //     'Error',
  //     'Passed',
  //     'Permit fee Paid',
  //     'Refer Back',
  //     'Under Process'
  //   ]

  //   let approvedStatus = ['Plan Fee Paid',
  //     'Pending for Digital Signaturee',
  //     'Processing Drawing PDF',
  //     'Plan Released',
  //     'Plan Sanction']

  //   var p = 0;
  //   var t = 0;
  //   var f = 0;
  //   (data as Array<any>).forEach(function (obj) {
  //     if (!obj.status) return

  //     t += 1

  //     if (pendingStatus.some(char => obj.status.endsWith(char))) {
  //       console.log("obj.status", obj.status)
  //       p += 1
  //     }
  //     else if (approvedStatus.some(char => obj.status.endsWith(char))) {
  //       console.log("obj.status", obj.status)
  //       f += 1
  //     }

  //   })
  //   this.PENDING_REQUESTS = p;
  //   this.TOTAL_REQUESTS = t;
  //   this.FINISHED_REQUESTS = f;
  // }


  nocDashboardData(data: any) {    
    let requestData = {
      userId: data.userId,
      role: data.role,
      token: data.jwtToken,
      msg: data.msg,
      status: data.status
    }
    this.spinerLoader = true; 
   // console.log(requestData);
    this.mcdService.postService(API_PATH.nocDashboardLogin_API, requestData).subscribe((res: any) => {
      this.reports = [];
      // console.log("**************", res);
     // const filterepermittedStatus = res;
      const filterepermittedStatus = res.filter((x: any) => {
           console.log(x.status);
          // console.log(x.status.endsWith("Permit fee Paid"));
       return x.statusOfNoc == "P" && x.status.endsWith("Permit fee Paid");
      // return x.status.endsWith("Permit fee Paid")
        //return x.moduleType == 4;
      });
      //console.log(filterepermittedStatus);
      this.reports = filterepermittedStatus;
      // this.updateVariables(filterepermittedFee)
      this.dataSource = new MatTableDataSource(filterepermittedStatus);
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
      this.spinerLoader = false; 

    })
  }





}
