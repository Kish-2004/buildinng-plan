import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-owner-view',
  templateUrl: './owner-view.component.html',
  styleUrls: ['./owner-view.component.scss']
})
export class OwnerViewComponent {
  showHeaderAndFooter:boolean = false;
  spinerLoader: boolean = false;
  loginId: any;
  allStoredData: any;

  constructor(private mcdService: McdService){
      let userData: any = localStorage?.getItem('userData');
      this.loginId = JSON.parse(userData)?.mcdApplicationUser?.biometricId;
    }

  ngOnInit() {
    this.viewRegisteredUser(this.loginId);
  }


  downloadPdfFile(ev: any, name: string, uuid: string, contentType: string) {
    ev.preventDefault();
    const request = {  
      "docContentType": contentType,
      "docName": "",
      "docByteStream": "",
      "docFileName": name,
      "docUUID": uuid,
      "docId": null

    }
    this.mcdService.getIValue(API_PATH.downloadFromUUID, request).subscribe((res: any) => {
      console.log("API_PATH.downloadFromUUID", res);
      var a = document.createElement("a");  
      a.href = `data:application/${contentType};base64,` + res?.data?.docByteStream
      a.download = `${name}.${contentType}`
      a.click();
    })
  }
  //API CALL TO SHOW THE Registered User Data
  viewRegisteredUser(loginId: any) {
    let url ='?loginId='+loginId
    this.mcdService.viewOwnerRegisterData(url).subscribe((res: any) => {
           console.log("viewRegisteredUser",res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          this.allStoredData = res['data'];
          
        }
      )
  }
}

