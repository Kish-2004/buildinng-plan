import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { AlertComponent } from '../alert/alert.component';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-status-aes',
  templateUrl: './status.component.html',
  styleUrls: ['./status.component.scss']
})
export class StatusComponent implements OnInit {

  apiConstant = API_PATH;
  statusRegistrationForm!: FormGroup;
  templateId: any;
  constructor(private service: McdService,
    private route: ActivatedRoute,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder) {
 
  }

  ngOnInit() {
    this.statusRegistrationForm = this.fb.group({
      registrationNumber: ["", Validators.required],
      requestId: [""]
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
      const apiUrl = `${API_PATH.Registration.AESstatus}${linkref}`;
      this.service.getViewEng(apiUrl).subscribe((res: any) => {
        let data = res;
        this.openPopup(data);
      });
     
    }
  }
  clearForm() {
    this.statusRegistrationForm.reset();
  }

  openPopup(data:any) {
    if (this.dialog) {
      let confirmDialog: any = this.dialog.open(AlertComponent, {
        width: "73%",
        data: {
          id: "view-status",
          title: "Status Registration",
          responseData: data
        }
      });
      confirmDialog.afterClosed().subscribe((result: any) => {
        console.log(result);
      });
    } else {
      console.error("this.dialog is undefined");
    }
  }

  goToLogin() {
    this.dialog?.closeAll();
    this.router.navigate(['/login']);
  }


}
