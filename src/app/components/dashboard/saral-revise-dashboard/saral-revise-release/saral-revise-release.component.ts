import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { McdService } from 'src/app/services/mcd.service';

@Component({
  selector: 'app-saral-revise-release',
  templateUrl: './saral-revise-release.component.html',
  styleUrls: ['./saral-revise-release.component.scss']
})
export class SaralReviseReleaseComponent {
  REQ_GEN_ID: any;
  REQ_ID: any;
  historyOfSaralRevise:boolean = false;

  constructor(
    private activatedRoute: ActivatedRoute,private service: McdService
  ) { }
  ngOnInit(): void {
    const queryParams: any = this.activatedRoute.snapshot.queryParamMap;
    this.REQ_GEN_ID = queryParams.params.reqGenID;
    this.REQ_ID = queryParams.params.reqId;
    this.getSaralReviseVersionHistory();
  }


      getSaralReviseVersionHistory() {
        const linkref = "?genId=";
        const apiUrl = `${API_PATH.SaralRevise.getAllSaralReviseData}${linkref}`;
        console.log("apiUrl=====", apiUrl);
        this.service.getDataService(apiUrl, this.REQ_GEN_ID).subscribe((res: any) => {
          if (res && res?.data) {
            let response = res?.data?.obpRequestVersionHistory;
            console.log("Responseeee=====", response.length);
            if (response.length >= 0 && response.length <= 3) {
              this.historyOfSaralRevise = true;
            }
          }
        });
      }


}
