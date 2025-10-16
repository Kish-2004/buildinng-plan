import { Component, ViewChild} from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { HttpUrlEncodingCodec } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-plinth-dashboard',
  templateUrl: './plinth-dashboard.component.html',
  styleUrls: ['./plinth-dashboard.component.scss']
})
export class PlinthDashboardComponent {
 


  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  apiConstant = API_PATH;
  encodeValues: any = new HttpUrlEncodingCodec
  displayedColumns: string[] =
    ['SNo', 'RequestID', 'PlanType', 'BuildingType', 'BuildingSubtype', 'Zone', 'PlotArea', 'RiskCategory', 'RequestType', 'Status', 'Letter Release Date', 'Created Date'];
  activeUser: any;
  userData: any;
  reports = [];
  spinerLoader!: boolean;
  headerName!: "Plinth";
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
    this.plinthDashboardData(String(this.activeUser));
  }

  sortChange(event: any) {
    //console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }





  getRouterLink(moduleType: string, status: string, reqId: string, reqGenID: string) {
    // console.log("moduleType", moduleType);
    // console.log("status", status);
    // console.log(reqId);
    // console.log(reqGenID);

    if (status.endsWith("Plan Released")) {
      this.router.navigate(['Plinth-Details/' + moduleType], {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: reqGenID,
          reqId: reqId,
          modID:moduleType
        }
      })
    }


  }





  
  plinthDashboardData(userDetails: string) {
    console.log("userDetails===", userDetails);
    this.spinerLoader = true;
    const linkref = "?createdBy="
    const formattedUserDetails = "" + userDetails + "";

    const apiUrl = `${API_PATH.Plinth.plinthDashboardData}${linkref}${formattedUserDetails}`;
    //console.log(apiUrl);
    this.mcdService.postService(apiUrl, null).subscribe((res: any) => {
      // console.log("plinthDashboardData", res?.data);
      this.dataSource = new MatTableDataSource(res?.data as Array<any>);
       //console.log("this.dataSource=======", this.dataSource);  
       setTimeout(()=> {
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
      },100);
  
      this.spinerLoader = false;
    });
  }

}
