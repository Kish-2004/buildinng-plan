import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth.service';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';


@Component({
  selector: 'app-changePassword',
  templateUrl: './changePassword.component.html',
  styleUrls: ['./changePassword.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class ChangePasswordComponent implements OnInit {

  changePasswordForm!: FormGroup;
  isMessage: boolean = false
  apiConstant: any = API_PATH;
  showPassword: boolean = false
  constructor(
    private router: Router,
    private service: McdService,
    private fb: FormBuilder
  ) {
  }
  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.changePasswordFormBuild()
  }

  changePasswordFormBuild() {
    this.changePasswordForm = this.fb.group({
      loginId: ['', [Validators.required]],
      secretkey: ['', [Validators.required, Validators.minLength(6)]],
      // password: ['', [Validators.required]],
      // confirmPassword: ['', [Validators.required]],
      password: ['', [
        Validators.required,
        Validators.minLength(6), // Adjust the minimum length as needed
        this.customPasswordValidator
      ]],
      confirmPassword: ['', [Validators.required]],
    });
  }
  passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { 'passwordMismatch': true };
    }

    return null;
  }

  customPasswordValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.value;

    // Regular expressions for the password requirements
    const uppercaseRegex = /[A-Z]/;
    const specialCharRegex = /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/;
    const numberRegex = /\d/;

    // Check if the password meets the criteria
    if (!uppercaseRegex.test(password) || !specialCharRegex.test(password) || !numberRegex.test(password)) {
      return { 'invalidPassword': true };
    }

    return null;
  }

  passwordHideShow() {
    console.log(this.showPassword)
    this.showPassword = !this.showPassword
    // let pass=this.changePassword.value.controls('password')
    // console.log("event", data)
  }
  submitChangePassword() {
    console.log(this.changePasswordForm.value)
    if (this.changePasswordForm.invalid) {
      return;
    }else{
      console.log(this.changePasswordForm.value)
      this.service.postService(this.apiConstant.changePassword, this.changePasswordForm.value).subscribe(
        (res: any) => {
          // if(res.flag==200){
          //   this.router.navigate(['..']);
          // }
          console.log(res)      
          this.isMessage=true;
        },
        (error) => {
          this.isMessage=false;
        }
      );
    }


  }

}
