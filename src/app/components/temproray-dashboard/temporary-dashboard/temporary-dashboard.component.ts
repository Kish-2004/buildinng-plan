import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { TempDashboardPopupComponent } from '../temp-dashboard-popup/temp-dashboard-popup.component';

@Component({
  selector: 'app-temporary-dashboard',
  templateUrl: './temporary-dashboard.component.html',
  styleUrls: ['./temporary-dashboard.component.scss']
})
export class TemporaryDashboardComponent {

  dataSource!: MatTableDataSource<any>;
  activeUser: any;
  apiConstant = API_PATH;
  reports: any;
  data: any;
  @ViewChild(MatPaginator, {static: false})
  set paginator(value: MatPaginator) {
    if (this.dataSource){
      this.dataSource.paginator = value;
    }
  }
  @ViewChild(MatSort, {static: false})
  set sort(value: MatSort) {
    if (this.dataSource){
      this.dataSource.sort = value;
    }
  }
  spinerLoader: boolean = false;
  displayedColumns: string[] =
  ['SNo', 'TempID', 'OwnerType', 'OwnerName', 'Mobile', 'Address'];
  
  constructor(
    private mcdService: McdService,
    private router: Router,
    public dialog: MatDialog,
  ) {}
  ngOnInit() {
     this.data = localStorage.getItem('userData');
     this.data = JSON.parse(this.data);
     this.activeUser = this.data.mcdApplicationUser.loginId; 
    this.getOwnerTempReqDetails()
  }

  openDialog(tempId:any){
    if (this.dialog) {
      let confirmDialog: any = this.dialog.open(TempDashboardPopupComponent, {
        width: "73%",
        disableClose: true,
        data: {
          id: "view-status",
          title: "Select Request Type",
          responseData: tempId
        }
      });
      confirmDialog.afterClosed().subscribe((result: any) => {
        console.log(result);
      });
    } else {
      console.error("this.dialog is undefined");
    }
  }
  

  
  getOwnerTempReqDetails(){
    this.spinerLoader = true;
    let request: any = encodeURIComponent(this.activeUser )
    console.log("")
    let requestData: any = '?updatedBy=' + request;
    this.mcdService.getDataService(this.apiConstant.propertyOwner.archTempReqData, requestData).subscribe((res: any) => {
      console.log("mobile no--------------------->",res)
      this.spinerLoader = false;
      this.reports = res.data;
      //this.updateVariables(res)
      this.dataSource = new MatTableDataSource(res.data);
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
      console.log('paginator value is' + this.paginator)
    })
  }

  sortChange(event: any) {
    this.dataSource.data = this.dataSource.data.reverse()
  }
}
