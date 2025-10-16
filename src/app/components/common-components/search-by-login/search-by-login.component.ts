import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

interface RegistrationData {
  SNo: number;
  userId: string;
  name: string;
  status: string;
  registrationAppliedDate: string;
  registrationStatusDate: string;
  renewalDate: string;
  registrationStatus: string;
  viewRequest: string;
  actionRequired: string;
}

@Component({
  selector: 'app-search-by-login',
  templateUrl: './search-by-login.component.html',
  styleUrls: ['./search-by-login.component.scss']
})
export class SearchByLoginComponent {
  apiConstant = API_PATH;
  statusRegistrationForm!: FormGroup;
  templateId: any;
  dataSource!: MatTableDataSource<any>;
  headerName: any;
  activeUser: any;
  @ViewChild('TABLE', { static: false })
  TABLE!: ElementRef;
  currentDate = new Date();
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['SNo', 'userId', 'name', 'status', 'registrationAppliedDate', 'registrationStatusDate', 'renewalDate', 'registrationStatus', 'viewRequest'];
  // activatedRoute: ActivatedRoute | null | undefined;
  constructor(private service: McdService,
    private route: ActivatedRoute,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,) {
 
  }

  ngOnInit() {
    // Initialize form controls
    this.statusRegistrationForm = this.fb.group({
      registrationNumber: ["", Validators.required],
      name: [""]
    });
  }

  submitResigration() {
    const statusRegistrationForm = this.statusRegistrationForm.get('registrationNumber')?.value;
    if (this.statusRegistrationForm.valid) {
      const encodedLoginId = encodeURIComponent(statusRegistrationForm);
      const linkref = `?loginId=${encodedLoginId}`;
      // const linkref = `?loginId=${statusRegistrationForm}`;
      console.log(this.statusRegistrationForm.value.registrationNumber);
      console.log(this.statusRegistrationForm.value.requestId);
      // let url = `http://111.93.47.75:9014/registration/getAESDetails?loginID=${encodeURIComponent("e/00967")}`; // ${this.loginID}
      const apiUrl = `${API_PATH.Registration.AESgetRegDetails}${linkref}`;
      this.service.getViewEng(apiUrl).subscribe((res: any) => {
        let data = res;
        console.log(data)
        this.dataSource = new MatTableDataSource([res.data]);;
        this.dataSource.paginator = this.paginator;
         this.dataSource.sort = this.sort;
      });
    }
  }
 
  getRouterLink(seRegUserLoginId: string, seRegUserGenId: string): void {
    let checkUserRole: any = localStorage.getItem('userData');
    let localStorageJson = JSON.parse(checkUserRole);
    this.service.disableButton = true;
    if(seRegUserLoginId.startsWith('se')){
    this.router.navigate(['/main/mcd-admin/workflow-dashboard/aa-dashboard'], {
  //  this.router.navigate(['aa-dashboard'],{
      relativeTo: this.activatedRoute,
      queryParams: {
          loginId: seRegUserLoginId,
          genId: seRegUserGenId,
      }
    })
  }
  else if(seRegUserLoginId.startsWith('CA') || seRegUserLoginId.startsWith('ca')){
    this.router.navigate(['/main/MCD_EMPLOYEE/dashboard/aa-dashboard'], {
      //  this.router.navigate(['aa-dashboard'],{
          relativeTo: this.activatedRoute,
          queryParams: {
              loginId: seRegUserLoginId,
              genId: seRegUserGenId,
          }
        })
  }
  else if((seRegUserLoginId.startsWith('s') || seRegUserLoginId.startsWith('S')) && (!seRegUserLoginId.startsWith('se') || seRegUserLoginId.startsWith('SE'))){
    this.router.navigate(['/main/MCD_EMPLOYEE/dashboard/aa-dashboard'], {
      //  this.router.navigate(['aa-dashboard'],{
          relativeTo: this.activatedRoute,
          queryParams: {
              loginId: seRegUserLoginId,
              genId: seRegUserGenId,
          }
        })
  }
  else if(seRegUserLoginId.startsWith('e') || seRegUserLoginId.startsWith('E')){
    this.router.navigate(['/main/MCD_EMPLOYEE/dashboard/aa-dashboard'], {
      //  this.router.navigate(['aa-dashboard'],{
          relativeTo: this.activatedRoute,
          queryParams: {
              loginId: seRegUserLoginId,
              genId: seRegUserGenId,
          }
        })
  }
  }

  sortChange(event: any) {
    this.dataSource.data = this.dataSource.data.reverse()
  }
  
  clearForm() {
    this.statusRegistrationForm.reset();
  }
}