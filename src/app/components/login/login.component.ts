import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { map, of, switchMap, throwError } from 'rxjs';
import { AuthService } from 'src/app/auth.service';
import { DownloadServicesService } from 'src/app/services/downloadServices.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import * as fs from 'file-saver';
import { Workbook, Worksheet } from 'exceljs';
import { McdService } from 'src/app/services/mcd.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss', '../../shared-styles/saral-form-one.scss'],

})
export class LoginComponent {
  loginForm!: FormGroup;
  apiConstant: any = API_PATH;
  userIdValid: boolean = false
  userPassValid: boolean = false
  isRoleID: boolean = false;
  regArchitectureArr = ["22-2", "22-11", "22-12",'25-04']
  errorStatus: string = '';
  isUserRegister:boolean=false;
  apiResponseData: any[] = [];
  spinerLoader: boolean = false;
  showOptions: boolean = false;
  renewalData: any;
  // userName: any;
  constructor(
    private router: Router,
    private service: McdService,
    private authService: AuthService,
    private fb: FormBuilder,
    private downloadfile: DownloadServicesService
  ) {
    // localStorage.clear()
    // this.router.navigate(['/login']);
    const user = JSON.parse(localStorage.getItem('userData') || "{}");
    console.log("user check", user)
    if (user && user?.jwtToken) {
      const MCD_Employee = !isNaN(parseFloat(user?.mcdApplicationUser?.biometricId))
      if (MCD_Employee) {
        this.router.navigate(['/main/department']);
        return
      }
      this.router.navigate(['/main']);
      return
    }
    this.generateForm();
  }
  generateForm() {
    this.loginForm = this.fb.group({
      userName: ['', [Validators.required]],
      userPassword: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  get userName() {
    return this.loginForm.get('userName')
  }
  get userPassword() {
    return this.loginForm.get('userPassword')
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
  ReleasePlan(): void {
    this.downloadfile
      .download('assets/NexgenOBPSReleaseReport.pdf')
      .subscribe(blob => {
        const a = document.createElement('a')
        const objectUrl = URL.createObjectURL(blob)
        a.href = objectUrl
        a.download = 'NexgenOBPSReleaseReport';
        a.click();
        URL.revokeObjectURL(objectUrl);
      })
  }

  ExportToExcel(){

    this.spinerLoader = true;
    this.service.getServe(API_PATH.debarProfessional.debarProfessionalList).subscribe((res: any) => {
      if(res){
        this.apiResponseData = res.data
        this.downloadExcel()
      }
    },(error) => {
      this.spinerLoader = true;
    })

  }

  downloadExcel() {
    // Create a new Excel workbook and worksheet
    const workbook = new Workbook();
    const worksheet: Worksheet = workbook.addWorksheet('Sheet1');

    // Define the header row
    const headerRow = ['Professional License No.', 'Name', 'Mobile Number', 'Email Id', 'Zone Name', 'Date of start', 'Date of end', 'Number Of Years', 'Remarks'];
    const header = worksheet.addRow(headerRow);

    header.eachCell((cell) => {
      cell.font = { bold: true };
  });

    // Add data rows from the JSON data
    this.apiResponseData.forEach((item: any) => {
        const newRow = worksheet.addRow([
            item.licenceNo,
            item.name,
            item.mobileNumber,
            item.emailId,
            item.zoneName,
            item.debarStartDate,
            item.debarEndDate,
            item.noOfYrs,
            item.remark,
        ]);

        // Set the row color based on a condition
        if (item.debarRevokeStatus == "R") { 
            newRow.eachCell((cell) => {
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'FF00FF00' } // Green color
                };
            });
        } else if (item.debarRevokeStatus == "D") { 
            newRow.eachCell((cell) => {
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'C7FF1200' } // Red color
                };
            });
        }
    });

    // Set the column width for all columns
    worksheet.columns.forEach((column: any) => {
        column.width = 15;
    });

    // Generate the Excel file and save it using file-saver
    workbook.xlsx.writeBuffer().then((buffer: any) => {
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        fs.saveAs(blob, 'Debarr-Professional.xlsx');
    });
}

// async checkForRenewalRegistration(){
//   const user = JSON.parse(localStorage.getItem('userData') || "{}");
//   let loginId = user?.mcdApplicationUser?.loginId
//     const linkref = `?loginID=${loginId}`;
//     if(!loginId.startsWith('se')){
//     // const linkref = `?loginId=${statusRegistrationForm}`;
//    // console.log(this.statusRegistrationForm.value.registrationNumber);
//    // console.log(this.statusRegistrationForm.value.requestId);
//     // let url = `http://111.93.47.75:9014/registration/getAESDetails?loginID=${encodeURIComponent("e/00967")}`; // ${this.loginID}
//     const apiUrl = `${API_PATH.Registration.checkRenewalRegistration}${linkref}`;
//     this.service.getViewEng(apiUrl).subscribe((res: any) => {
//       this.renewalData = res.data;
//       // console.log(data)
//       // this.dataSource = new MatTableDataSource([res.data]);;
//       // this.dataSource .paginator = this.paginator;
//       //  this.dataSource.sort = this.sort;
//     });
  
//   }else{
//     const apiUrl = `${API_PATH.Registration.checkSERenewalRegistration}${linkref}`;
//     this.service.getViewEng(apiUrl).subscribe((res: any) => {
//       this.renewalData = res.data;
//       // console.log(data)
//       // this.dataSource = new MatTableDataSource([res.data]);;
//       // this.dataSource .paginator = this.paginator;
//       //  this.dataSource.sort = this.sort;
//     });
//   }
// }

//  submitLogin() {
//     if (this.loginForm.invalid) {
//       return;
//     }

//     this.authService.login(this.loginForm.value).subscribe(async (res: any) => {
//       // console.log('Respone in login component is ---->', res);
//       // if (this.regArchitectureArr.indexOf(res.role) == null || this.regArchitectureArr.indexOf(res.role) == -1) {
//       //   console.log("sorry")
//       // } else {

//       // }
//       // if( res.role=="22-2" || res.role=="22-11" || res.role=="22-12"){
//       //   // this.router.navigate(['']);
//       //   console.log("welcome")
//       //   // localStorage.clear();

//       // }
//       // else {
//       //   console.table("sorry")
//       //   console.table("sorry")
//       //   console.table("sorry")
//       // }


//       if (res.jwtToken) {
//         this.isUserRegister=res.role.includes('22-15')?true:false;
//         const user = JSON.parse(localStorage.getItem('userData') || "{}");
//         // console.log(user);
//         const MCD_Employee = !isNaN(parseFloat(user?.mcdApplicationUser?.biometricId))
//          this.checkForRenewalRegistration()
//         // console.log(MCD_Employee);
//         // if(res.role.includes("22-98") && res.role.includes("22-76")){
//         //   this.router.navigate(['main/mcd-admin/workflow-dashboard']);
//         // }
//         if (MCD_Employee && !res.role.includes("22-17") && !res.role.includes("22-18") && !res.role.includes("22-19")) {
//           this.router.navigate(['/main/department']);
//           return
//         }
//         else {
//           // console.log(user.mcdApplicationUser.biometricId);
//           if (user.mcdApplicationUser.biometricId == "Railway-deptt" || user.mcdApplicationUser.biometricId == "ce-dmrc" || user.mcdApplicationUser.biometricId == "cif-delhi" || user.mcdApplicationUser.biometricId=="cfo-dfs" || user.mcdApplicationUser.biometricId=="MEMBERSECYHCC" || user.mcdApplicationUser.biometricId=="djb-water") {
//             //console.log(user.mcdApplicationUser.biometricId);
//             this.router.navigate(['/main/noc-dashboard']);
//             return;
//           }

//           else {
//             if (res.role.includes("22-62") 
//             || res.role.includes("22-52")) {
//               alert("user role not allowed")
//               this.router.navigate(['']);
//               localStorage.clear();
//             }
//             else if (res.role.includes("22-98")) {
//               this.router.navigate(['main/mcd-admin']);
//             }
//             else if ((res.role.includes("25-04")||res.role.includes("22-15")) && !this.isUserRegister && user?.mcdApplicationUser?.isActive != 'R' ) {
//               this.router.navigate(['main/se-registration-dashboard/SE']);
//             }else if(res.role.includes('25-01') && user?.mcdApplicationUser?.isActive != 'R'){
//               this.router.navigate(['main/architect-registration-dashboard/Architect']);
//             }
//             else if(res.role.includes("25-03") && user?.mcdApplicationUser?.isActive != 'R'){
//               this.router.navigate(['main/supervisior-registration-dashboard/Supervisor']);
//             }else if(res.role.includes("25-02") && user?.mcdApplicationUser?.isActive != 'R'){
//               this.router.navigate(['main/engineer-registration-dashboard/Engineer']);
//             }else if(res.role.includes("22-97") || res.role.includes("22-96") || res.role.includes("22-95") || res.role.includes("22-94")|| res.role.includes("22-93")){
//               this.router.navigate(['main/'+res.mcdApplicationUser.type+'/dashboard']);
//             }
//             else if(res.role.includes("33-33")){
//               this.router.navigate(['main/owner-registration/dashboard']);
//            }
//            else if(user?.mcdApplicationUser?.loginId.startsWith("se") && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData == null){
//             this.router.navigate(['main/user-renewal/','SE']);
//            }
//            else if((user?.mcdApplicationUser?.loginId.startsWith("ca") || user?.mcdApplicationUser?.loginId.startsWith("CA")) && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData == null){
//             this.router.navigate(['main/user-renewal/','Architect']);
//            }
//            else if((user?.mcdApplicationUser?.loginId.startsWith("e") || user?.mcdApplicationUser?.loginId.startsWith("E") )  && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData == null){
//             this.router.navigate(['main/user-renewal/','Engineer']);
//            }
//            else if(!user?.mcdApplicationUser?.loginId.startsWith("se") && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData == null){
//             this.router.navigate(['main/user-renewal/','Supervisor']);
//            }
//            else if ((res.role.includes("25-04")||res.role.includes("22-15")) && !this.isUserRegister && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData != null ) {
//             this.router.navigate(['main/renewal-registration-dashboard/SE']);
//           }else if(res.role.includes('25-01') && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData != null){
//             this.router.navigate(['main/renewal-registration-dashboard/Architect']);
//           }
//           else if(res.role.includes("25-03") && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData != null){
//             this.router.navigate(['main/renewal-registration-dashboard/Supervisor']);
//           }else if(res.role.includes("25-02") && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData != null){
//             this.router.navigate(['main/renewal-registration-dashboard/Engineer']);
//           }
//             // else if(res.role.includes("22-17") || res.role.includes("22-18") || res.role.includes("22-19")){
//             //   this.router.navigate(['main/mcd-admin/workflow-dashboard']);
//             // }
//             else {
//               console.log("welcome")
//               console.log("main");
//               this.router.navigate(['/main']);
//               return
//             }
//           }


//         }

//       }
//       if (res.jwtToken == null) {
//         console.error(">>>>>>>>", res.error.search("username"))
//         if (res.error.search("username") > 0) {
//           console.log('please enter your email')
//           this.userIdValid = true;
//           this.errorStatus = res.error
//         } else {
//           console.log('please enter your password')
//           this.userPassValid = true;
//         }
//       }
//     });
//   }
submitLogin() {
  if (this.loginForm.invalid) {
    return;
  }

  this.authService.login(this.loginForm.value).pipe(
    switchMap((res: any) => {
      if (res.jwtToken) {
        this.isUserRegister = res.role.includes('22-15') ? true : false;

        // Chain checkForRenewalRegistration here
        return this.checkForRenewalRegistration().pipe(
          map(() => res) // Pass the login response forward
        );
      }

      return of(res);
    })
  ).subscribe((res:any) => {
    if (res.jwtToken) {
              this.isUserRegister=res.role.includes('22-15')?true:false;
              const user = JSON.parse(localStorage.getItem('userData') || "{}");
              // console.log(user);
              const MCD_Employee = !isNaN(parseFloat(user?.mcdApplicationUser?.biometricId))
               this.checkForRenewalRegistration()
              // console.log(MCD_Employee);
              // if(res.role.includes("22-98") && res.role.includes("22-76")){
              //   this.router.navigate(['main/mcd-admin/workflow-dashboard']);
              // }
              if (MCD_Employee && !res.role.includes("22-17") && !res.role.includes("22-18") && !res.role.includes("22-19")) {
                this.router.navigate(['/main/department']);
                return
              }
              else {
                // console.log(user.mcdApplicationUser.biometricId);
                if (user.mcdApplicationUser.biometricId == "Railway-deptt" || user.mcdApplicationUser.biometricId == "ce-dmrc" || user.mcdApplicationUser.biometricId == "cif-delhi" || user.mcdApplicationUser.biometricId=="cfo-dfs" || user.mcdApplicationUser.biometricId=="MEMBERSECYHCC" || user.mcdApplicationUser.biometricId=="djb-water") {
                  //console.log(user.mcdApplicationUser.biometricId);
                  this.router.navigate(['/main/noc-dashboard']);
                  return;
                }
      
                else {
                  if (res.role.includes("22-62") 
                  || res.role.includes("22-52")) {
                    alert("user role not allowed")
                    this.router.navigate(['']);
                    localStorage.clear();
                  }
                  else if (res.role.includes("22-98")) {
                    this.router.navigate(['main/mcd-admin/admin-search']);
                  }
                  else if ((res.role.includes("25-04")||res.role.includes("22-15")) && !this.isUserRegister && user?.mcdApplicationUser?.isActive != 'R' ) {
                    this.router.navigate(['main/se-registration-dashboard/SE']);
                  }else if(res.role.includes('25-01') && user?.mcdApplicationUser?.isActive != 'R'){
                    this.router.navigate(['main/architect-registration-dashboard/Architect']);
                  }
                  else if(res.role.includes("25-03") && user?.mcdApplicationUser?.isActive != 'R'){
                    this.router.navigate(['main/supervisior-registration-dashboard/Supervisor']);
                  }else if(res.role.includes("25-02") && user?.mcdApplicationUser?.isActive != 'R'){
                    this.router.navigate(['main/engineer-registration-dashboard/Engineer']);
                  }else if(res.role.includes("22-97") || res.role.includes("22-96") || res.role.includes("22-95") || res.role.includes("22-94")|| res.role.includes("22-93")){
                    this.router.navigate(['main/'+res.mcdApplicationUser.type+'/dashboard']);
                  }
                  else if(res.role.includes("33-33")){
                    this.router.navigate(['main/owner-registration/dashboard']);
                 }
                //  else if(user?.mcdApplicationUser?.loginId.startsWith("se") && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData == null){
                //   this.router.navigate(['main/user-renewal/','SE']);
                //  }
                //  else if((user?.mcdApplicationUser?.loginId.startsWith("ca") || user?.mcdApplicationUser?.loginId.startsWith("CA")) && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData == null){
                //   this.router.navigate(['main/user-renewal/','Architect']);
                //  }
                //  else if((user?.mcdApplicationUser?.loginId.startsWith("e") || user?.mcdApplicationUser?.loginId.startsWith("E") )  && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData == null){
                //   this.router.navigate(['main/user-renewal/','Engineer']);
                //  }
                //  else if(!user?.mcdApplicationUser?.loginId.startsWith("se") && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData == null){
                //   this.router.navigate(['main/user-renewal/','Supervisor']);
                //  }
                 else if ((res.role.includes("25-04")||res.role.includes("22-15"))  && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData != null ) {
                  this.router.navigate(['main/renewal-registration-dashboard/SE']);
                }else if(res.role.includes('22-2') && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData != null){
                  this.router.navigate(['main/renewal-registration-dashboard/Architect']);
                }
                else if(res.role.includes("22-12") && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData != null){
                  this.router.navigate(['main/renewal-registration-dashboard/Supervisor']);
                }else if(res.role.includes("22-11") && user?.mcdApplicationUser?.isActive == 'R' && this.renewalData != null){
                  this.router.navigate(['main/renewal-registration-dashboard/Engineer']);
                }
                  // else if(res.role.includes("22-17") || res.role.includes("22-18") || res.role.includes("22-19")){
                  //   this.router.navigate(['main/mcd-admin/workflow-dashboard']);
                  // }
                  else {
                    console.log("welcome")
                    console.log("main");
                    this.router.navigate(['/main']);
                    return
                  }
                }
      
      
              }
      
            }
            if (res.jwtToken == null) {
              console.error(">>>>>>>>", res.error.search("username"))
              if (res.error.search("username") > 0) {
                console.log('please enter your email')
                this.userIdValid = true;
                this.errorStatus = res.error
              } else {
                console.log('please enter your password')
                this.userPassValid = true;
              }
            }
          });
  //});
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

  return this.service.getViewEng(apiUrl).pipe(
    map((res: any) => {
      this.renewalData = res?.data; // Assign data here
      return res?.data;
    })
  );
}



  // timeCalculateJWT(token:any){
  //   const jwtToken=JSON.parse(atob(token.split('.')[1]))
  //   const expireJWT=new Date(jwtToken.exp*1000)
  //   console.log("token************** ", expireJWT)
  // }
  onMouseEnter() {
    this.showOptions = true;
  }

  onMouseLeave() {
    this.showOptions = false;
  }
}
