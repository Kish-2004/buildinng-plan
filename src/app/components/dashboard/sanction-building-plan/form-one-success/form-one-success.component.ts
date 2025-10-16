import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-form-one-success',
  templateUrl: './form-one-success.component.html',
  styleUrls: ['./form-one-success.component.scss']
})
export class FormOneSuccessComponent {
  apiConstant = API_PATH;
  saralOneView: any;
  URLData: any;
  urlData: any
  showDynamicID: boolean = true;
  constructor(private activatedRoute: ActivatedRoute, private router: Router) {
    this.urlData = router.url;
    if (this.urlData.includes("error")) {
      this.showDynamicID = false;
    }
  }

  ngOnInit() {
    this.URLData = this.activatedRoute.snapshot.queryParams.reqId;
    console.log("this.URLData", this.activatedRoute.snapshot)
  }


  goToDashboard() {
    this.showDynamicID = false;
  }
}
