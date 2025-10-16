import { Component } from '@angular/core';
import { FormGroup, FormGroupDirective } from '@angular/forms';

@Component({
  selector: 'app-other-documents',
  templateUrl: './other-documents.component.html',
  styleUrls: ['./other-documents.component.scss']
})
export class OtherDocumentsComponent {

  form!: FormGroup;
  constructor(private rootFormGroup: FormGroupDirective) { }

  ngOnInit() {
    this.form = this.rootFormGroup.control;
    console.log("fkjdsaklfjsdlakfjasdl;fkdas", this.form.value);

  }




  uploadBuildingPlan(event: any) {
    console.log(event);

  }
}
