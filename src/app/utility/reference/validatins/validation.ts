import { ErrorStateMatcher } from '@angular/material/core';
import { FormControl, AbstractControl, FormArray, FormGroupDirective, NgForm, FormGroup } from '@angular/forms';

export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
    
  }
}









