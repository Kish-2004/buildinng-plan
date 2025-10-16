import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { MatDialog } from '@angular/material/dialog';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { Router } from '@angular/router';
// import { McdService } from 'src/app/services/mcd.service';



@Component({
  selector: 'app-chnagePassword',
  templateUrl: './chnagePassword.component.html',
  styleUrls: ['./chnagePassword.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class ChangePasswordComponent implements OnInit {
  constructor(
    private service: McdService,
    private fb: FormBuilder,
    private dialogRef: MatDialog,
    private router: Router,
  ) { }
  changepassword!: FormGroup;
  showPass: boolean = false;
  activeUser = '';
  apiConstant = API_PATH;
  // values = JSON.parse(localStorage.getItem("store_owner_ad_contacts"));
  ngOnInit() {
    this.changepasswordForm()
    var values: any = localStorage.getItem('userData')
    var result = JSON.parse(values);
    this.activeUser = result["userId"]
    // console.log("chenge password active user", this.activeUser)

  }
  changepasswordForm() {
    this.changepassword = this.fb.group({
      loginId: ['', [Validators.required]],
      password: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]],
      securityQuestion: ['yes', [Validators.required]],
      answer: ['', [Validators.required]],
    });
  }

  showPassword() {
    this.showPass = !this.showPass;
  }
  submitChangePass() {
    this.changepassword.patchValue({ loginId: `${this.activeUser}` })
    console.log(this.changepassword.value)
    // if (this.changepassword.invalid) {
    //   return
    // } else {
    // this.service.getDataService(this.apiConstant.changePassword,this.changepassword.value).subscribe((res:any)=>{
    //   // if (res.flag == 200) {
    //   // }
    // })
  }
}

