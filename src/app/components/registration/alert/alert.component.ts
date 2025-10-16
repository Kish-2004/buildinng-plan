import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';

@Component({
  selector: 'app-alert-aes',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss']
})
export class AlertComponent implements OnInit {

  templateId: any;
  statusRegistrationForm!: FormGroup;
  constructor(private service: McdService,
    private route: ActivatedRoute,
    public dialog: MatDialog,
    private router: Router,
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public modalData: any) {

  }
  ngOnInit() {
    
    if(this.modalData.id=="view-status"){
      this.statusRegistrationForm = this.fb.group({
        registrationNumber: ["", Validators.required],
        requestId: ["", Validators.required]
      });
  
      this.patchValue(this.modalData.responseData);
    }

  }



  patchValue(data: any) {
    let formDataEng: any = data['AES Deatils 0'];
    this.statusRegistrationForm.controls["registrationNumber"].setValue(data.councilArchRegNo);
    this.statusRegistrationForm.controls["requestId"].setValue(data.status);
    this.statusRegistrationForm.disable();
  }
  goToLogin() {
    this.dialog?.closeAll();
    this.router.navigate(['/login']);
  }

  getClose() {
    this.dialog?.closeAll();
  }
}
