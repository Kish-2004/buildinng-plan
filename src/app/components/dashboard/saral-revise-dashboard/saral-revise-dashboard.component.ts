import { Component, ViewChild} from '@angular/core';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { HttpUrlEncodingCodec } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';


@Component({
  selector: 'app-saral-revise-dashboard',
  templateUrl: './saral-revise-dashboard.component.html',
  styleUrls: ['./saral-revise-dashboard.component.scss']
})
export class SaralReviseDashboardComponent {
 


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
  spinerLoader: boolean = false;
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
    this.saralReviseDashboardData(String(this.activeUser));
  }

  sortChange(event: any) {
    //console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }





  getRouterLink(moduleId:any, moduleName: string, status: string, reqId: string, reqGenID: string) {
    console.log("moduleId", moduleId);
    console.log("moduleName=====", moduleName);
    console.log("status", status);
    console.log(reqId);
    console.log(reqGenID);

    if (status.endsWith("Plan Released")) {
     // this.router.navigate(['release/' + moduleType], {
      this.router.navigate(['revise-details'],  {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: reqGenID,
          reqId: reqId,
          //modID: moduleId
        }
      })
    }


  }




  dashboardDataDetails:boolean = false;
  
  saralReviseDashboardData(userDetails: string) {
   // console.log("userDetails===", userDetails);
    this.spinerLoader = true;
    const linkref = "?createdBy="
    const userDetail = "'" + userDetails + "'";
    const apiUrl = `${API_PATH.SaralRevise.saralReviseDashboardData}${linkref}${userDetail}`;
    //console.log(apiUrl);
    this.mcdService.postService(apiUrl, null).subscribe((res: any) => {
      // console.log("saralReviseDashboardData===",  res);
      this.spinerLoader = false;
      if(res?.data == null){
        this.dashboardDataDetails = true;
       // console.log("saralReviseDashboardData",  this.dashboardDataDetails);
      }
      else{
        this.dataSource = new MatTableDataSource(res?.data as Array<any>);
        //console.log("this.dataSource=======", this.dataSource);  
        setTimeout(()=> {
         this.dataSource.sort = this.sort;
         this.dataSource.paginator = this.paginator;
        
       },200);
      }     

    });
  }
}
