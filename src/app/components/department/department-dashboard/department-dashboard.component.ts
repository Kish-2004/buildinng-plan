import { Component, ViewChild, OnInit, AfterViewInit } from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { HttpUrlEncodingCodec } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { combineLatest } from 'rxjs';
//import {MatSort, Sort} from '@angular/material/sort';

@Component({
  selector: 'app-department-dashboard',
  templateUrl: './department-dashboard.component.html',
  styleUrls: ['./department-dashboard.component.scss']
})
export class DepartmentDashboardComponent implements AfterViewInit {
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  TOTAL_REQUESTS = 0;
  PENDING_REQUESTS = 0;
  FINISHED_REQUESTS = 0;

  apiConstant = API_PATH;
  encodeValues: any = new HttpUrlEncodingCodec
  displayedColumns: string[] =
    ['SNo', 'RequestID', 'PlanType', 'BuildingType', 'BuildingSubtype', 'Zone', 'PlotArea', 'RiskCategory', 'RequestType', 'Status', 'Permit Fee Date', 'Created By'];
  constructor(private service: McdService) { }
  
  reports = [];
  filterRequests(type:string){
    console.log("report", this.reports);
    let filteredArray = [];
    const pendingStatus = ['Under Process', 'Permit fee Paid', 'Refer Back']

    if (type==='pending'){
      filteredArray = this.reports.filter((report:any)=>{
       return pendingStatus.some(char => report.status.endsWith(char))
     })
    } else{
      filteredArray = this.reports;
    }
    console.log("filteredArray", filteredArray);
    this.dataSource = new MatTableDataSource(filteredArray as Array<any>);
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  activeUser: any;
  ngOnInit() {

    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    this.activeUser = data.mcdApplicationUser.biometricId;
    this.saralTableData();
  }
  ngAfterViewInit(): void {
    // this.sortChange(event);

  }


  saralTableData() {
    let request: any =
      { "loginId": this.activeUser }


    // encodeURIComponent(this.activeUser)

    this.service.getDeptDashboard(this.apiConstant.dashboardSaralTableDataDep, request).subscribe((res: any) => {
      console.log("**************", res);
      this.reports = res;
      this.updateVariables(res)
      this.dataSource = new MatTableDataSource(res);
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
      this.sortChange(res)
    })
  }
  sortChange(event: any) {
    this.dataSource.data = this.dataSource.data.reverse()
  }


  updateVariables(data: any) {

    let pendingStatus = ['Under Process', 'Permit fee Paid', 'Refer Back']

    var p = 0;
    var t = 0;
    var f = 0;
    (data as Array<any>).forEach(function (obj) {
      if (!obj.status) return

      t += 1

      if (pendingStatus.some(char => obj.status.endsWith(char))) {
        console.log("obj.status", obj.status)
        p += 1
        // console.log("56465465",p)
      }
      // else if (.some(char => obj.status.endsWith(char))){
      //   console.log("obj.status", obj.status)
      //   f += 1
      // } 

    })
    this.PENDING_REQUESTS = p;
    this.TOTAL_REQUESTS = t;
    this.FINISHED_REQUESTS = f;

  }


  getRouterLink(moduleType: string, status: string, reqId: string): string {
    let route = ''
    if (status.endsWith("New")) {
      route = 'viewFormOne/' + reqId;
    }
    else if (status.endsWith("assed")) {
      route = 'formTwo'
    } else if (status.endsWith("aid")) {
      route = 'release'
    }
    // route = 'viewFormOne/' + reqId;
    // else if (status == '20') {
    //   route = 'formTwo'
    // }
    // route = 'formTwo/' + '';
    if (moduleType == '1') {
      return 'saralBuildingPlan/' + route
    }
    if (moduleType == '3') {
      return 'upto500BuildingPlan/' + route
    }
    if (moduleType == '4') {
      return 'sanctionBuildingPlan/' + route
    }
    return ''

  }
}

