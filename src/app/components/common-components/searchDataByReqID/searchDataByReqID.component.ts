import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';

import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { DatePipe } from '@angular/common'
import { Router } from '@angular/router';


import { HttpUrlEncodingCodec } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
// import { LoadingPopupComponent } from '../common-components/loading-popup/loading-popup.component';
import { MatDialog } from '@angular/material/dialog';

import { SARALJSON } from 'src/app/CONSTANTS/cosntant';
import { NotifyRoadModalPopupComponent } from '../../dashboard/notify-road-modal-popup/notify-road-modal-popup.component';

@Component({
  selector: 'app-searchDataByReqID',
  templateUrl: './searchDataByReqID.component.html',
  styleUrls: ['./searchDataByReqID.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class SearchDataByReqIDComponent implements OnInit {
  hideSearchUserID: boolean = true
  searchByUserForm!: FormGroup;
  spinerLoader: boolean = false;
  isTable: boolean = false;
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog,
    private router: Router,
    public datepipe: DatePipe,
  ) { }
  ngOnInit() {
    this.dialogRef.closeAll()
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    this.activeUser = data.mcdApplicationUser.biometricId;
    // this.saralTableData();
    this.buildSearchByUserForm();

    let checkUserRole: any = localStorage.getItem('userData');
    let localStorageJson = JSON.parse(checkUserRole)
    console.log("user role", localStorageJson.role)
    if (localStorageJson.role.includes('2-11') 
    || localStorageJson.role.includes('22-12') 
    || localStorageJson.role.includes('22-2')) {
      // if (localStorageJson.role == '22-2') {
      // alert()
      this.hideSearchUserID = false
    } else {
      // this.hideSearchUserID = true
      console.log("----*******")
    }
  }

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


  activeUser: any;
  reports = [];
  filteredArray = [];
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


  saralTableData() {
    // let request: any = encodeURIComponent(this.activeUser)

    // let requestData: any = '?userId=' + request;

    // this.service.getDataService(this.apiConstant.dashboardSaralTableData, requestData).subscribe((res: any) => {
    //   console.log("**************", res.data);
    //   this.reports=res.data;
    //   this.updateVariables(res.data)

    //   this.dataSource = new MatTableDataSource(res.data);
    //   this.dataSource.sort = this.sort;
    //   this.dataSource.paginator = this.paginator;
    // })
  }

  sortChange(event: any) {
    console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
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
    if (moduleType == '1') {
      return '../searchById/' + route
    }
    if (moduleType == '3') {
      return '../searchById/' + route
    }
    if (moduleType == '4') {
      return '../searchById/' + route
    }
    return ''

  }

  buildSearchByUserForm() {
    this.searchByUserForm = this.fb.group({
      searchByUser: ['', [Validators.required]],
      searchByRequstID: ['', [Validators.required]],
      // buildingType: ['', [Validators.required]],
      // buildingSubTypeId: ['', [Validators.required]],
    });
  }
  searchByUserSubmit() {
    let approvedStatus = ["New", "Error", "Self Confirmatory Test Passed"]
    let user = `?userId=${this.searchByUserForm.value.searchByUser}`
    let hideArrData = [
      "Paid", "Refer Back", "Under Process", "Plan Sanction", "Plan Fee Paid", "Pending for Digital Signature ", "Processing Drawing PDF", "Plan Released",
      "Rejection Initiated",  "Rejection Under Process", "Rejection Pending for Digital Signature", "Rejected",
    ]
    console.log("search user", user)
     
     
     
     
     
     
     
     
     
     
    
    if (this.searchByUserForm.value.searchByUser.length <= 0) {
      alert("Please Enter User Search ID")
      return
    } else {
      this.spinerLoader = true;
      this.service.getDataService(API_PATH.dashboardSaralTableData, user).subscribe((res: any) => {
        this.spinerLoader = false;
        this.isTable = true
        console.log("**************", res.data);
        this.reports = res.data;


        this.filteredArray = this.reports.filter((report: any) => {
          // console.log( hideArrData.some(char => report.status.endsWith(char)))
          return hideArrData.some(char => report.status.endsWith(char))
        })

        
        console.log("filteredArray", this.filteredArray )
        this.dataSource = new MatTableDataSource(this.filteredArray as Array<any>);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
        // this.updateVariables(res.data)
        // this.dataSource = new MatTableDataSource(res.data);
        // this.dataSource.sort = this.sort;
        // this.dataSource.paginator = this.paginator;

      })
    }
  }
  searchByReqSubmit() {
    let user = `?requestId=${this.searchByUserForm.value.searchByRequstID}`
    this.spinerLoader = true;
    this.service.getDataService(API_PATH.showSaralForm1, user).subscribe((res: any) => {
      this.spinerLoader = false;
      console.log("--------------------------", res.data);
      let genId = res.data.buildingPlanReqDetailGenId
      let reqId = res.data.buildingPlanReqDetailId
      console.log("genID", genId)
      console.log("reqId", reqId)
      if (this.hideSearchUserID) {
        // alert("helloDepartment")
        this.router.navigate(
          ['main/department/searchById'],
          {
            queryParams: { reqGenID: genId, reqId: reqId },
          }
        )
        this.spinerLoader = false;
      } else {
        this.router.navigate(
          ['main/dashboard/searchById'],
          {
            queryParams: { reqGenID: genId, reqId: reqId },
          }
        )
        this.spinerLoader = false;
        // alert("helloArchitech")
      }
      // this.router.navigate(
      //   ['main/department/searchById'],
      //   {
      //     queryParams: { reqGenID: genId, reqId: reqId },
      //   }
      // )
      // this.spinerLoader = false;
    })
  }
  // clear

  clearInput() {
    // Clear the input field
    this.searchByUserForm.get('searchByUser')?.reset();
    this.searchByUserForm.get('searchByRequstID')?.reset();
  }

}
