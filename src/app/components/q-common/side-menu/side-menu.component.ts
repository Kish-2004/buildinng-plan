import { Component, HostBinding, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DownloadServicesService } from 'src/app/services/downloadServices.service';
import { McdService } from 'src/app/services/mcd.service';
import { SharedVariablesService } from 'src/app/services/sharedVariables.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
@Component({
  selector: 'app-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.scss']
})
export class SideMenuComponent {

  FIRST_NAME = '';
  LAST_NAME = '';
  userData: any;
  href: string = '';
  apiConstant = API_PATH;
  dashboardSearch: boolean = false;
  revenueSearchSidebar: boolean = false;
  nocDashboardSearch: boolean = true;
  mcdAdminSearch: boolean = false;
  departmentSearch: boolean = false;
  isFreshSenction: boolean = true;
  sideBarName:any;
  reviseDashboard: boolean = false;
  completionDashboard: boolean = false;
  additionAlterationDashboard: Boolean = false;
  seRegistrationDahboard: boolean =false;
  registrationWorkflowDahboard: boolean =false;
  registrationAAWorkflowDahboard: boolean = false;
  registrationAEWorkflowDahboard: boolean = false;
  registrationEEWorkflowDahboard: boolean = false;
  registrationSEAEWorkflowDahboard: boolean = false;
  registrationSEAAWorkflowDahboard: boolean = false;
  registrationCAWorkflowDahboard = false;
  fireNocDashboard: boolean = false;
  fireNocCofDashboard:boolean =false;
  isUserRegister:boolean=false;
  registrationType:any
  propertyOwner:boolean=false;
  registrationSEWorkflowDahboard: boolean = false;
  debarProfessional: boolean  = false;
  loginId: any;
  renewalData: any;

  constructor(private router: Router, private service: McdService, private sharedServices: SharedVariablesService, private downloadfile: DownloadServicesService,private route: ActivatedRoute) {
    let data: any = localStorage.getItem('userData');
    data = JSON.parse(data);
    this.userData = data?.mcdApplicationUser;
    this.sideBarName = this.userData.loginId == "Railway-deptt" ? 'Railway Dashboard' : (this.userData.loginId == "ce-dmrc" ? 'DMRC Dashboard': 'Dashboard')
    this.FIRST_NAME = this.userData.firstName;
    this.LAST_NAME = this.userData.lastName
    this.loginId = this.userData.loginId
    // this.route.params.subscribe(params => {
    //   this.registrationType=params['userType'];
    // });
    // alert("hello1")
  }
  // @HostBinding('style.backgroundColor') c_colorrr = "red";

  // @HostListener('mouseenter') c_onEnterrr() {
  //   this.c_colorrr = "red";
  // }

  // @HostListener('mouseleave') c_onLeaveee() {
  //   this.c_colorrr = "yellow";
  // }
  userRole:any;
  ngOnInit() {
    this.href = this.router.url;
    console.log("shared services", this.sharedServices.getUserrole.value)
    let checkUserRole: any = localStorage.getItem('userData');
    let localStorageJson = JSON.parse(checkUserRole);
    this.userRole=localStorageJson;
    this.isUserRegister=localStorageJson.role.includes('22-15')?true:false;
    if(localStorageJson.role.includes("33-33")){
      this.propertyOwner=true;
    }
    if (localStorageJson.role.includes("22-76") || localStorageJson.role.includes("22-17") || localStorageJson.role.includes("22-18") || localStorageJson.role.includes("22-19")) {
      this.registrationWorkflowDahboard = true;
    }

    if(localStorageJson.role.includes("22-98") && localStorageJson.role.includes("22-76")){
      this.registrationSEAAWorkflowDahboard = true;
    }

    if(localStorageJson.role.includes('22-6') || localStorageJson.role.includes('22-7') ){
      this.fireNocDashboard=true;
    }

    if(localStorageJson.role.includes('22-30')){
      this.fireNocCofDashboard=true
    }

    if (localStorageJson.role.includes('22-11') 
    
    || localStorageJson.role.includes('22-12')) {
      this.isFreshSenction = false
    }else if(localStorageJson.role.includes('22-99')){
      this.revenueSearchSidebar=true
    }

    console.log("user role", localStorageJson.role)
    if (localStorageJson.role.includes('22-11') 
    || localStorageJson.role.includes('22-12') 
    || localStorageJson.role.includes('22-2')) {
      this.dashboardSearch = true;
    } 
    if(localStorageJson.role.includes('22-97')){
      this.registrationAAWorkflowDahboard = true;
    }
    if(localStorageJson.role.includes('22-96')){
      this.registrationAEWorkflowDahboard = true;
    }
    if(localStorageJson.role.includes('22-17') || localStorageJson.role.includes('22-18') || localStorageJson.role.includes('22-19')){
      this.registrationSEAEWorkflowDahboard = true;
    }
    if(localStorageJson.role.includes('22-95') || localStorageJson.role.includes('22-7')){
      this.registrationEEWorkflowDahboard = true;
    }
    if(localStorageJson.role.includes('22-94')){
      this.registrationCAWorkflowDahboard = true;
    }
    if(localStorageJson.role.includes('22-93')){
      this.registrationSEWorkflowDahboard = true;
    }
   if(localStorageJson.role.includes('22-5') || localStorageJson.role.includes('22-7')){
      this.debarProfessional = true;
    }
    if (localStorageJson.role.includes('22-28')
    || localStorageJson.role.includes('22-29') 
    || localStorageJson.role.includes('22-30') 
    || localStorageJson.role.includes('22-31') 
    || localStorageJson.role.includes('22-32') 
    || localStorageJson.role.includes('22-33') 
    || localStorageJson.role.includes('22-34') 
    || localStorageJson.role.includes('22-35')
    ||  localStorageJson.role.includes('22-36')
    || localStorageJson.role.includes('22-37') 
    || localStorageJson.role.includes('22-38') 
    || localStorageJson.role.includes('22-39') 
    || localStorageJson.role.includes('22-40') 
    || localStorageJson.role.includes('22-41') 
    || localStorageJson.role.includes('22-42') 
    || localStorageJson.role.includes('22-43') 
    || localStorageJson.role.includes('22-44') 
    || localStorageJson.role.includes('22-45') 
    || localStorageJson.role.includes('22-46') 
    || localStorageJson.role.includes('22-47') 
    || localStorageJson.role.includes('22-49') 
    || localStorageJson.role.includes('22-51')
    || localStorageJson.role.includes('22-')) {
      this.nocDashboardSearch = false;
    }

    else if(localStorageJson.role.includes('22-3')
    || localStorageJson.role.includes('22-4') 
    || localStorageJson.role.includes('22-5') 
    || localStorageJson.role.includes('22-6') 
    || localStorageJson.role.includes('22-7') 
    || localStorageJson.role.includes('22-8') 
    || localStorageJson.role.includes('22-13') 
    || localStorageJson.role.includes('22-34')){
      this.departmentSearch = true;
    }
    

    // role  for  revised dash board
    else if(localStorageJson.role.includes('22-2')|| localStorageJson.role.includes('22-11') || localStorageJson.role.includes('22-12') ){
      this.reviseDashboard = true;
      this.completionDashboard=true;
      this.additionAlterationDashboard = true;
    }

    else if(localStorageJson.role.includes('22-98')){
      this.mcdAdminSearch = true;
    }
    else if(localStorageJson.role.includes('25-04')||localStorageJson.role.includes('22-15')){
      if (this.isUserRegister) {
        this.seRegistrationDahboard = false;
        this.dashboardSearch = true;
        this.nocDashboardSearch = true;
        this.reviseDashboard = true;
        this.completionDashboard = true;
      }else{
        this.seRegistrationDahboard = true;
      }
    }else {
      // this.hideSearchUserID = true
      console.log("----*******")
    }

   this.CheckUserExpiry()
   if(this.userData.isActive == 'R'){
   this.checkForRenewalRegistration()
   }
  }

  checkForRenewalRegistration() {
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    let loginId = user?.mcdApplicationUser?.loginId;
    const linkref = `?loginID=${loginId}`;
    
    let apiUrl: string;
    
    if (!loginId.startsWith('se')) {
      apiUrl = `${API_PATH.Registration.checkRenewalRegistration}${linkref}`;
    } else {
      apiUrl = `${API_PATH.Registration.checkSERenewalRegistration}${linkref}`;
    }
  
    return this.service.getViewEng(apiUrl).subscribe((res:any)=>{
        this.renewalData = res?.data; // Assign data here
        return res?.data;
      })
  }
  
  checkExpiry:boolean = true;
  CheckUserExpiry(){
    if(this.userRole.role.includes('22-12') || 
    this.userRole.role.includes('25-03') || 
    this.userRole.role.includes('22-11') || 
    this.userRole.role.includes('25-02') ||
    this.userRole.role.includes('22-2') ||
    this.userRole.role.includes('25-01') ||
    this.userRole.role.includes('22-15')||
    this.userRole.role.includes('25-04')  ){
      const linkref = `?loginId=${this.loginId}`;
     let apiUrl = `${API_PATH.Registration.checkRegistrationExpiry}${linkref}`;
      this.service.getViewEng(apiUrl).subscribe((res:any)=>{
         this.checkExpiry = res.data
      })
    }
  }
  hamburgerToggleClass: boolean = false;
  hamburgerToggle() {
    this.hamburgerToggleClass = !this.hamburgerToggleClass;
    console.log(this.hamburgerToggleClass)
  }

  download(): void {
    this.downloadfile
      .download('assets/DS-Client.zip')
      .subscribe(blob => {
        const a = document.createElement('a')
        const objectUrl = URL.createObjectURL(blob)
        a.href = objectUrl
        a.download = 'DS-Client.zip';
        a.click();
        URL.revokeObjectURL(objectUrl);
      })
  }
  logout(): void {
    // let userID=`?loginId=${this.userData.biometricId}`
    // console.log(this.apiConstant.logout,userID);
    // this.service.getService(this.apiConstant.logout,`?loginId=${this.userData.biometricId}`).subscribe((res: any) =>{
    //   console.log(res)
    //   // console.log(this.apiConstant.logout,userID)
    // })
    // ?loginId=10027053

    localStorage.removeItem('userData');
    this.router.navigate(['login']);
  }
  viewProfile(){
    if(this.userRole.role.includes('22-12')||this.userRole.role.includes('25-03')){
      this.router.navigate(['main/supervisior-registration-dashboard/Supervisor']);
    }else if(this.userRole.role.includes('22-11') || this.userRole.role.includes('25-02')){
      this.router.navigate(['main/engineer-registration-dashboard/Engineer']);
    }else if(this.userRole.role.includes('22-2')||this.userRole.role.includes('25-01')){
      this.router.navigate(['main/architect-registration-dashboard/Architect']);
    }else if(this.userRole.role.includes('22-15')||this.userRole.role.includes('25-04')){
      this.router.navigate(['main/dashboard/se-registration-dashboard/SE']);
    }else if(this.userRole.role.includes('33-33')){
      console.log("login === "+this.userData.loginId);
      this.router.navigate(['main/owner-registration/view']);
    }
  }

  renewalReg(){
    if(this.loginId.startsWith("CA") || this.loginId.startsWith("ca")){
     this.router.navigate(['main/user-renewal/','Architect'])
    }else if(this.loginId.startsWith("e") || this.loginId.startsWith("E")){
      this.router.navigate(['main/user-renewal/','Engineer'])
    }
    // }else if(!(this.loginId.startsWith("se")) || !(this.loginId.startsWith("SE"))){
    //   let daa = !this.loginId.startsWith("se")
    //   this.router.navigate(['main/user-renewal/','Supervisor'])
    // }
    else if (!this.loginId.toLowerCase().startsWith("se")) {
      this.router.navigate(['main/user-renewal/', 'Supervisor']);
    }
    else{
      this.router.navigate(['main/user-renewal/','SE'])
    }
  }
}
