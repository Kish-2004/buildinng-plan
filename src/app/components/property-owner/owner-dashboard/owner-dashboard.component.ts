import { HttpUrlEncodingCodec } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ChangeArchitectComponent } from '../change-architect/change-architect.component';

@Component({
  selector: 'app-owner-dashboard',
  templateUrl: './owner-dashboard.component.html',
  styleUrls: ['./owner-dashboard.component.scss']
})
export class OwnerDashboardComponent {
  dataSource!: MatTableDataSource<any>;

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
  apiConstant = API_PATH;
  encodeValues: any = new HttpUrlEncodingCodec
  displayedColumns: string[] =
    ['SNo', 'RequestID', 'PlanType', 'buildingType', 'buildingSubType', 'plotArea',  'Status', 'permitFeeDate','action'];
  activeUser: any;
  userData: any;
  reports = [];
  spinerLoader!: boolean;
  headerName!: "Fire NOC";
  data:any
  constructor(
    private mcdService: McdService,
    private router: Router,
    public dialog: MatDialog,
  ) {}
  ngOnInit() {
    this.data = localStorage.getItem('userData');
    this.data = JSON.parse(this.data);
    this.activeUser = this.data.mcdApplicationUser.loginId; 
    this.fireNocOwnerDashboardData()
  }

  fireNocOwnerDashboardData(){
    const apiUrl = API_PATH.propertyOwner.fireNocOwnerDashboard
    let parm = {
      loginId : this.activeUser
    }
    this.mcdService.getService(apiUrl, parm ).subscribe((res: any) => {
      console.log("**************", res.data);
      if(res==null){
        return
      }else{
        this.reports=res?.data;
        this.dataSource = new MatTableDataSource(res?.data);
        console.log("datasource---------------->",this.dataSource)
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
        console.log('paginator value is'+this.paginator)
        this.spinerLoader = false;
      }
    },error=>{
      this.spinerLoader = false;
    });
  }

  sortChange(event: any) {
    this.dataSource.data = this.dataSource.data.reverse()
  }

  getRouterLink(planGenId: any) {
    //this.router.navigate(['fire-noc/fire-noc-dashboard/view/' + planGenId])
   //this.router.navigate(['main/dashboard/fire-noc/fire-noc-dashboard/view/' + planGenId])
   if(this.data.role.includes("33-33")){
   // this.router.navigate(['main/owner-registration/dashboard/fire-noc/view/' + planGenId])
   this.router.navigate(['main/dashboard/fire-noc/fire-noc-dashboard/view/' + planGenId])
   }
  }

  changeArchitect(data:any){
    if (this.dialog) {
      let confirmDialog: any = this.dialog.open(ChangeArchitectComponent, {
        width: "73%",
        disableClose: true,
        data: {
          id: "view-status",
          title: "Status Registration",
          responseData: data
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

