import { Component, ViewChild, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { ChangeArchitectComponent } from '../../property-owner/change-architect/change-architect.component';

@Component({
  selector: 'app-addition-alteration-dashboard',
  templateUrl: './addition-alteration-dashboard.component.html',
  styleUrls: ['./addition-alteration-dashboard.component.scss']
})
export class AdditionAlterationDashboardComponent implements OnInit {
  dataSource = new MatTableDataSource<any>();
  displayedColumns: string[] = [
    'SNo',
    'RequestID',
    'PlanType',
    'buildingType',
    'buildingSubType',
    'plotArea',
    'Status',
    'permitFeeDate'
  ];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  userData: any;
  activeUserId!: string;
  spinerLoader: boolean = false;

  constructor(
    private mcdService: McdService,
    private router: Router,
    public dialog: MatDialog,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const localData = localStorage.getItem('userData');
    this.userData = localData ? JSON.parse(localData) : null;
    this.activeUserId = this.userData?.mcdApplicationUser?.loginId;
    if (this.activeUserId) {
      this.fetchDashboardData();
    }
  }

  fetchDashboardData(): void {
    this.spinerLoader = true;
    const apiUrl = API_PATH.additionAlteration.additionAlterationDashboard;
    const params = { createdBy: this.activeUserId };

    this.mcdService.getService(apiUrl, params).subscribe(
      (response: any) => {
        const data = response?.data || [];
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.spinerLoader = false;
      },
      (error) => {
        console.error('Error fetching dashboard data', error);
        this.spinerLoader = false;
      }
    );
  }

getRouterLink(reqId: string, reqGenID: string, moduleType: string): void {
  this.router.navigate(['main/addition-alteration/form-one'], {
    queryParams: {
      reqId: reqId,
      reqGenID: reqGenID,
      module:moduleType
    }
  });
}

}
