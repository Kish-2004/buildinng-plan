import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { RegistrationService } from '../registration.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-renewal-registration-dashboard',
  templateUrl: './renewal-registration-dashboard.component.html',
  styleUrls: ['./renewal-registration-dashboard.component.scss']
})
export class RenewalRegistrationDashboardComponent {
  spinerLoader!: boolean;
  SeRegistrationStatus:any;
  allStoredData:any;
  loginId: any;
  registrationType:any;
  renewalData: any;
  constructor(public registrationService:RegistrationService,
              private mcdService: McdService,
              private route: ActivatedRoute
  ) {
    this.route.params.subscribe(params => {
      this.registrationType=params['userType'];
    });
    let userData: any = localStorage?.getItem('userData');
    this.loginId = JSON.parse(userData)?.mcdApplicationUser?.biometricId;
  }

  userData:any;
  ngOnInit(): void {
    //this.viewRegisteredUser(this.loginId)
    this.userData = localStorage?.getItem('userData');
    this.checkForRenewalRegistration()

  }
  getPaymentStatus: boolean = false;
  paymentStatus() {
    //console.log("value====",value);
    // if (value == null || value == '111' || value == '127' || value == '140') {
    //   this.getPaymentStatus = true;
    // }
    // if(JSON.parse(this.userData)?.mcdApplicationUser?.isActive == 'R'){
     // this.registrationService.setPaymentStatus('111')
    // }
    if((this.renewalData.obpRegistrationStatusId == null || this.renewalData.obpRegistrationStatusId == '') && !this.loginId.startsWith('se')){
   
      this.getPaymentStatus = true;
      this.registrationService.setPaymentStatus('111')
     
    }
    else if((this.renewalData.obpSeRegistrationStatusId == null || this.renewalData.obpRegistrationStatusId == '') && this.loginId.startsWith('se')){
      this.getPaymentStatus = true;
      this.registrationService.setPaymentStatus('111')
    }
    console.log("getPaymentStatus=====", this.getPaymentStatus)
  }
  checkForRenewalRegistration(){
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    let loginId = user?.mcdApplicationUser?.loginId
      const linkref = `?loginID=${loginId}`;
      if(!loginId.startsWith('se')){
      const apiUrl = `${API_PATH.Registration.checkRenewalRegistration}${linkref}`;
      this.mcdService.getViewEng(apiUrl).subscribe((res: any) => {
        this.renewalData = res.data['AES Deatils '];
        this.paymentStatus()
      });
    
    }else{
      const apiUrl = `${API_PATH.Registration.checkSERenewalRegistration}${linkref}`;
      this.mcdService.getViewEng(apiUrl).subscribe((res: any) => {
        this.renewalData = res.data['se Deatils '];
        this.paymentStatus()
      });
    }
  }
}
