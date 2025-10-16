import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-saral-revise-success',
  templateUrl: './saral-revise-success.component.html',
  styleUrls: ['./saral-revise-success.component.scss']
})
export class SaralReviseSuccessComponent {
  apiConstant = API_PATH;
  saralOneView: any;
  URLData: any;
  urlData: any

  URL = ""
  showDynamicID: boolean = true;
  reqGenID: any;
  requestId: any;
  moduleType: any;
  constructor(private activatedRoute: ActivatedRoute, private router: Router) {
    this.urlData = router.url;
    if (this.urlData.includes("error")) {
      this.showDynamicID = false;
    }
  }

  ngOnInit() {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.requestId = queryParams.params.reqId;
    this.reqGenID = queryParams.params.reqGenID;  
    this.URLData = this.activatedRoute.snapshot.queryParams.reqId;
    this.moduleType = queryParams.params.modID

  }


  goToDashboard() {
    this.showDynamicID = false;
    this.router.navigate(['../formSubmitView'], {
      relativeTo: this.activatedRoute,
      queryParams: {
        reqGenID: this.reqGenID,
        reqId: this.requestId, 
       // modID:this.moduleType         
      }
    })
  }

  openRequest() {
    window.open(this.URL, '_blank');
  }

}
