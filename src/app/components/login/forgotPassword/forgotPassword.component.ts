import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth.service';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-forgotPassword',
  templateUrl: './forgotPassword.component.html',
  styleUrls: ['./forgotPassword.component.scss', '../../../shared-styles/saral-form-one.scss'],

})
export class ForgotPasswordComponent implements OnInit {

  forgotPassword!: FormGroup;
  isMessage: boolean = false
  apiConstant: any = API_PATH;
  isSpinner: boolean = false
  responseMessage = ''
  constructor(
    private router: Router,
    private service: McdService,
    private fb: FormBuilder
  ) {
  }
  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.forgotPasswordForm()
  }

  forgotPasswordForm() {
    this.forgotPassword = this.fb.group({
      loginId: ['', [Validators.required]]
    });
  }

  filterEmail:any
  submitForgot() {
    this.isSpinner = true
    let userreq = `?loginId=${this.forgotPassword.value.loginId}`
    if (this.forgotPassword.invalid) {
      alert("Please Enter Your ID")
      this.isSpinner = false
      return;
    } else {
      this.service.getServe(this.apiConstant.forgotPassword + userreq).subscribe(
        (res: any) => {
          this.isMessage = true;
          this.isSpinner = false
          if (res.flag == 200) {
            // this.responseMessage=res.flag
            this.responseMessage = res.message
            const colonIndex = this.responseMessage.indexOf(':');
            // Extract the text after the colon
            const afterColon:any = colonIndex !== -1 ? this.responseMessage.substring(colonIndex + 1).trim() : null;
            this.filterEmail=afterColon
            console.log('afterColon', this.filterEmail);
            // originalEmail: any = "testingnewgenobps@gmail.com";
            // this.maskedEmail = this.maskEmail(afterColon);
            // console.log('maskedEmail', this.maskedEmail);


            // setTimeout(() => {
            //   this.router.navigate(['/login/changePassword']);
            // }, 3000);
          } else {
            this.responseMessage = res.message
          }
        },
        (error) => {
          // this.isMessage=false;
          // this.isMessage=false;
          this.responseMessage = 'Please Wait....'
        }
      );
    }




    // this.authService.login(this.loginForm.value).subscribe((res: any) => {
    // console.log('Respone in login component is ---->', res);
    // if (res.jwtToken) {
    //   const user = JSON.parse(localStorage.getItem('userData') || "{}");

    //   const MCD_Employee = !isNaN(parseFloat(user?.mcdApplicationUser?.biometricId))

    //   if (MCD_Employee) {
    //     this.router.navigate(['/main/department']);
    //     return
    //   }
    //   this.router.navigate(['/main']);
    //   return
    // }
    // });
  }


}
