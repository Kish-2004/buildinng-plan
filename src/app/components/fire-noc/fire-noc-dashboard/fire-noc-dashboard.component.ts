import { HttpUrlEncodingCodec } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-fire-noc-dashboard',
  templateUrl: './fire-noc-dashboard.component.html',
  styleUrls: ['./fire-noc-dashboard.component.scss']
})
export class FireNocDashboardComponent {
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
    ['SNo', 'RequestID', 'PlanType', 'buildingType', 'buildingSubType', 'plotArea',  'Status', 'permitFeeDate', 'inspectionDate'];
  activeUser: any;
  userData: any;
  reports = [];
  spinerLoader!: boolean;
  headerName!: "Fire NOC";
  data:any
  constructor(
    private mcdService: McdService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {


  }
  ngOnInit() {
    this.data = localStorage.getItem('userData');
    this.data = JSON.parse(this.data);
    // console.log(data);
    this.activeUser = this.data.mcdApplicationUser.loginId;
    // console.log(this.activeUser);  
    if(!this.data.role.includes("22-30")){
    this.fireNOCDashboardData(this.activeUser,this.data);
    }
    else{
      this.fireNocDfsDashboardData()
    }
  }

  fireNocDfsDashboardData(){
    const apiUrl = API_PATH.fireNOC.fireNocDfsdashboard
    let parm = {
      roleId : '22-30'
    }
    this.mcdService.getService(apiUrl, parm ).subscribe((res: any) => {
      console.log("**************", res.data);
      if(res==null){
        return
      }else{
        this.reports=res;
        this.dataSource = new MatTableDataSource(res);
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


  fireNOCDashboardData(userDetails: string,localStorageJson:any){
    console.log("userDetails===", userDetails);
    this.spinerLoader = true;
    
    // const apiUrl = (localStorageJson.role.includes("22-6") || localStorageJson.role.includes("22-7"))?API_PATH.fireNOC.fireNocAEDashboard:API_PATH.fireNOC.fireNocDashboard;
    // let parm = (localStorageJson.role.includes("22-6") || localStorageJson.role.includes("22-7") || localStorageJson.role.includes("22-30"))?{"loginId": this.activeUser,"roleId":(localStorageJson.role.includes("22-6"))?"22-6":((localStorageJson.role.includes("22-7"))?"22-7":"22-30")}:{"loginId": this.activeUser };
    const apiUrl = (localStorageJson.role.includes("22-4") || localStorageJson.role.includes("22-12"))?API_PATH.fireNOC.fireNocAEDashboard:((localStorageJson.role.includes("22-2"))?API_PATH.propertyOwner.fireNocOwnerDashboard:"");
    let parm = (localStorageJson.role.includes("22-4") || localStorageJson.role.includes("22-30") || localStorageJson.role.includes("22-12"))?{"loginId": this.activeUser,"roleId":(localStorageJson.role.includes("22-4"))?"22-4":(localStorageJson.role.includes("22-12") ? "22-12":"22-30")}:{"loginId": "ca"+this.activeUser.toString().substring(2) };
    console.log("parm-------------------------------->",parm)
    console.log(apiUrl);
    this.mcdService.getService(apiUrl, parm ).subscribe((res: any) => {
      console.log("**************", res.data);
      if(res==null){
        return
      }else{
        this.reports=res?.data;
        if(localStorageJson.role.includes("22-4")){
        this.dataSource = new MatTableDataSource(res);
        }else{
          this.dataSource = new MatTableDataSource(res?.data);
        }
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
    //console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }

  getRouterLink(planGenId: any,status:any) {
    //this.router.navigate(['fire-noc/fire-noc-dashboard/view/' + planGenId])
   //this.router.navigate(['main/dashboard/fire-noc/fire-noc-dashboard/view/' + planGenId])
   if(this.data.role.includes("22-6")){
    this.router.navigate(['main/department/fire-noc/fire-noc-dashboard/view/' + planGenId])
   }else if(this.data.role.includes("22-30")){
    this.router.navigate(['main/dashboard/fire-noc/fire-noc-dashboard/view/' + planGenId])
   }
   else{
    if(status=='Fire NOC - Owner Submitted'){
      this.router.navigate(['main/dashboard/fire-noc/fire-noc/'+planGenId], {
        state: {
          planGenId:planGenId,
          status:status
        }
    })
    }else{
      this.router.navigate(['main/dashboard/fire-noc/fire-noc-payment/' + planGenId])
    }
   }
  }


}
