import { HttpUrlEncodingCodec } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-completion-certificate',
  templateUrl: './completion-certificate.component.html',
  styleUrls: ['./completion-certificate.component.scss']
})
export class CompletionCertificateComponent {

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
    ['SNo', 'RequestID', 'PlanType', 'BuildingType', 'BuildingSubtype', 'Zone', 'PlotArea', 'RiskCategory', 'RequestType', 'Status', 'Letter Release Date', 'Created Date'];
  activeUser: any;
  userData: any;
  reports = [];
  spinerLoader!: boolean;
  headerName!: "Revise";
  constructor(
    private mcdService: McdService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {


  }
  ngOnInit() {
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    // console.log(data);
    this.activeUser = data.mcdApplicationUser.biometricId;
    // console.log(this.activeUser);  
    this.reviseDashboardData(String(this.activeUser));
  }

  reviseDashboardData(userDetails: string){
    console.log("userDetails===", userDetails);
    this.spinerLoader = true;
    const linkref = "?userId="
    const formattedUserDetails = "" + userDetails + "";

    const apiUrl = `${API_PATH.completionCertificate.completionDashboard}${linkref}${formattedUserDetails}`;
    console.log(apiUrl);
    this.mcdService.postService(apiUrl, null).subscribe((res: any) => {
      console.log("**************", res.data);
      if(res?.data==null){
        return
      }else{
        this.reports=res?.data;
        this.dataSource = new MatTableDataSource(res?.data);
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
    //console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }

  getRouterLink(moduleType: string,reqId: string, reqGenID: string) {
    console.log("moduleType", moduleType);
   // console.log("status", status);
    console.log(reqId);
    console.log(reqGenID);
    this.router.navigate(['completion-Details/' + moduleType], {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: reqGenID,
          reqId: reqId,
        }
      })
  }

}
