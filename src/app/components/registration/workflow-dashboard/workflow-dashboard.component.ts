import { Component, ViewChild} from '@angular/core';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { HttpUrlEncodingCodec } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-workflow-dashboard',
  templateUrl: './workflow-dashboard.component.html',
  styleUrls: ['./workflow-dashboard.component.scss']
})
export class WorkflowDashboardComponent {
 

  dataSource!: MatTableDataSource<any>;
  showDashboardLabel: boolean = false;
  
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
    ['SNo', 'LoginId', 'Name', 'AppliedFor', 'RegistrationDate', 'Status'];
  activeUser: any;
  userData: any;
  reports = [];
  spinerLoader!: boolean;
  isESRegistration: boolean=false;
  registrationType:any;

  constructor(
    private mcdService: McdService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {
    // console.log("Hello Test");
    this.activatedRoute.params.subscribe(params => {
      this.registrationType=params['userType'];
      if(this.registrationType){
        this.isESRegistration=true;
      }
    });
  }




  ngOnInit() {
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    this.activeUser = data.mcdApplicationUser.biometricId;
    console.log(this.activeUser);
    this.viewRegistrationDashboard(this.activeUser);

    if(data.role.includes('22-94')){
      this.showDashboardLabel = true;
    }
  }
  viewRegistrationDashboard(user: any) {
    if (this.isESRegistration) {
      let parms = {
        "loginId": user
      }
      this.spinerLoader = true;
      this.mcdService.postService(API_PATH.Registration.ASEDashboard, parms).subscribe((res: any) => {
        console.log("**************", res);
        this.spinerLoader = false;
        this.dataSource = new MatTableDataSource(res as Array<any>);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;

      }) 
        
    } else {
      let requestData = {
        deptLoginId: user,
      }
      this.spinerLoader = true;
      this.mcdService.postService(API_PATH.Registration.registrationDashboard, requestData).subscribe((res: any) => {
        console.log("**************", res);
        this.spinerLoader = false;
        this.dataSource = new MatTableDataSource(res as Array<any>);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;

      })
    }
  }

  sortChange(event: any) {
    console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }


  getRouterLink(userType: string, status: string, seRegUserLoginId: string, seRegUserGenId: string) {
    // console.log("userType",userType);
    // console.log("status",status);
    // console.log("seRegUserLoginId",seRegUserLoginId);
    // console.log("seRegUserGenId",seRegUserGenId);
    // if (status.endsWith("SE.Reg.-Submitted")|| status.endsWith("SE.Reg.-Under Process") || status.endsWith("Eng.Reg.-Rejection Under Process") || status.endsWith("SE Reg. – Rework")) { 
      this.router.navigate(['aa-dashboard'], {
        relativeTo: this.activatedRoute,
        queryParams: {
            loginId: seRegUserLoginId,
            genId: seRegUserGenId,
        }
      })
    // }
   

    // if (status.endsWith("SE.Reg.-Submitted")) {
    //   route = "PermitFeePaid";
    //   if (moduleType == '4' || moduleType == '8') {
    //     this.router.navigate(['/aaDashboard', route], {
    //       relativeTo: this.activatedRoute,
    //       queryParams: {
    //         reqGenID: reqGenID,
    //         reqId: reqId,
    //       }
    //     })
    //   }
    // }

  }



}
