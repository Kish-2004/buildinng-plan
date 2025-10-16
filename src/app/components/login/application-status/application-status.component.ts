import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
@Component({
  selector: 'app-applicationStatus',
  templateUrl: './application-status.component.html',
  styleUrls: ['./application-status.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class ApplicationStatusComponent implements OnInit {

  applicationForm!: FormGroup;
  apiConstant: any = API_PATH;
  inputFieldEditable: boolean = false;
  viewData: any
  spinerLoader: boolean = false;
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private service: McdService,
  ) {
  }
  ngOnInit(): void {
    this.generateForm();
  }
  generateForm() {
    this.applicationForm = this.fb.group({
      requestId: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  clearForm() {
    this.applicationForm.reset()
    this.inputFieldEditable = false;
    this.viewData = null;
    this.notValidReq=false
  }
  notValidReq:boolean=false;
  submitApplicaitonStatus() {
    if (this.applicationForm.invalid) {
      return;
    }
    this.spinerLoader=false
    this.service.postService(this.apiConstant.applicaitonStatus.submitForm, this.applicationForm.value).subscribe((res: any) => {
      this.inputFieldEditable = true;
      if(res[0].statusApplicationModel!=null){
        this.viewData = res
        this.spinerLoader=false
        this.notValidReq=false
      }
      else{
        this.notValidReq=true
      }
    })
  }
}

