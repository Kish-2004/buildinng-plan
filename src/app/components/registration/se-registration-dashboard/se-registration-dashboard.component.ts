import { Component } from '@angular/core';
import { RegistrationService } from '../registration.service';
import { McdService } from 'src/app/services/mcd.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-se-registration-dashboard',
  templateUrl: './se-registration-dashboard.component.html',
  styleUrls: ['./se-registration-dashboard.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class SERegistrationDashboardComponent {
  spinerLoader!: boolean;
  SeRegistrationStatus:any;
  allStoredData:any;
  loginId: any;
  registrationType:any;
  isRenewal:boolean = false;
  user = JSON.parse(localStorage.getItem('userData') || "{}");
  constructor(public registrationService:RegistrationService,
              private mcdService: McdService,
              private route: ActivatedRoute
  ) {
    this.route.params.subscribe(params => {
      this.registrationType=params['userType'];
    });
    let userData: any = localStorage?.getItem('userData');
    this.loginId = JSON.parse(userData)?.mcdApplicationUser?.biometricId;
    this.isRenewal = (this.user?.mcdApplicationUser?.isActive=='R')?true:false;
  }

  userData:any;
  ngOnInit(): void {
    //this.viewRegisteredUser(this.loginId)
    this.userData = localStorage?.getItem('userData');
  }
  getPaymentStatus: boolean = false;
  paymentStatus(value: string) {
    console.log("value====",value);
    if (value == null || value == '111' || value == '127' || value == '140') {
      this.getPaymentStatus = true;
      this.registrationService.setPaymentStatus(value)
    }
    if(JSON.parse(this.userData)?.mcdApplicationUser?.isActive == 'R'){
    this.registrationService.setPaymentStatus('111')
    }
    console.log("getPaymentStatus=====", this.getPaymentStatus)
  }
  //API CALL TO SHOW THE Registered User Data
  // viewRegisteredUser(loginId: any) {
  //   let url = "?loginId="+loginId;
  //   if (this.registrationType == "SE") {
  //     this.mcdService.viewRegisterUserData(url)
  //       .subscribe(
  //         (res: any) => {
  //           console.log("viewRegisteredUser", res);
  //           setTimeout(() => {
  //             this.spinerLoader = false;
  //           }, 1000);
  //           this.allStoredData = res['data'];
  //           // if(this.allStoredData.seDeatils.obpSeRegistrationStatusId=='143'){
  //           //   this.isDisable=true;
  //           // }
  //         })
  //   }
  //   }
  // }

}
