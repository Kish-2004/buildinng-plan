import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth.service';
import { CustomValidator } from 'src/app/form/formValidators';

@Component({
  selector: 'app-registrationform',
  templateUrl: './registrationform.component.html',
  styleUrls: ['./registrationform.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class RegistrationformComponent implements OnInit {
  selectedIndex: number = 0;
  // trackByFn: TrackByFunction<any>;
  startDate = new Date(1950, 0, 1);
  ragistrationForm!: FormGroup
  constructor(private router: Router,
    private authService: AuthService,
    private fb: FormBuilder) { }

  ngOnInit() {

    this.generateForm()
  }
  generateForm() {
    this.ragistrationForm = this.fb.group({
      // userName: ['', [Validators.required]],
      firstname: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      middleName: ['', [Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      dateOfBirth: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      landlineNumber: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(15)]],
      // mobileNumber: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(10)]],
      mobileNumber: ['', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]],
      emailID: ['', [Validators.required, Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      AlternetEmail: ['', [Validators.email, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      adharNumber: ['', [Validators.required, Validators.minLength(12), Validators.maxLength(12)]],
      eAdhar: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(16)]],
      panNumber: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      ePan: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    });
  }
  public tabChanged(tabChangeEvent: MatTabChangeEvent): void {
    this.selectedIndex = tabChangeEvent.index;
  }

  public nextStep() {
    this.selectedIndex += 1;
  }

  public previousStep() {
    this.selectedIndex -= 1;
  }
  uploadFile(event: any, parentIndex: number, childIndex: number, arrList: string) {
    if (!this.checkFileType(event)) {
      event.target.value = "";
      return
    }
    var fileData = event.target.files[0]
    let reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    var inputValue = ""
    reader.onload = (event: any) => {
      // inputValue = event.target.result;
      // ((this.architectureDetailsModel.get([arrList]) as FormArray).at(parentIndex).get(['photoProoffileDoc']) as FormArray)?.at(childIndex).patchValue({
      //   "docFileName": fileData.name.split(".")[1],
      //   "docContentType": fileData.name.split(".")[1],
      //   "docByteStream": inputValue.split(",")[1],
      //   "docName": fileData.name.split(".")[0]
      // })
      // console.log("in onload function", (this.architectureDetailsModel.value));

    }
  }
  checkFileType(event: any, extensions = ['pdf', 'PDF']) {
    var fileData = event.target.files[0];
    if (!fileData) return false;
    var ext = fileData.name.split('.').slice(-1)[0];

    if (!extensions.includes(ext)) {
      alert('File type is incorrect.');
      return false;
    }
    if (fileData.size > 15728640) {
      alert('File Size must be below 15MB.');
      return false;
    }
    return true;
  }
}
