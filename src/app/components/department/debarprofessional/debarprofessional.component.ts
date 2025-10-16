import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { UserProfileComponent } from './user-profile/user-profile.component';

@Component({
  selector: 'app-debarprofessional',
  templateUrl: './debarprofessional.component.html',
  styleUrls: ['./debarprofessional.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class DebarprofessionalComponent {
  debarForm!:FormGroup;
  spinerLoader: boolean = false;
  clubbedProfiles: any=[];
  allZones: any;
  todayDate=new Date();
  noOfYrs:any;
  fileSizeValidate: boolean = false;
  fileNotFound: boolean = false;
  fileTypeValidate: boolean = false;
  DebarLetter: any;
  DebarOtherDocument1: any;
  DebarOtherDocument2: any;
  data:any;
  success:boolean=true;
  apiConstant = API_PATH;
  isStartDate:boolean=false;
  filteredLicence:any;
  filteredZone:any;
  archiectDetailsForm!:FormGroup;
  selectedIndex: number = 0;
  userDetailsFlag:boolean = false;
  constructor(private service: McdService,
    private fb: FormBuilder,
    private router: Router,
    private dialog: MatDialog
    ) {
      this.noOfYrs=Array.from({length:20},(_,i)=>i+1);
  }
  
  ngOnInit() {
    this.builddebarForm();
    this.getClubbedProfList();
    this.getallZoneList();
    this.buildArchitectDetailsForm()
  }

  buildArchitectDetailsForm() {
    this.archiectDetailsForm = this.fb.group({
        architectNo: [''],
        nameArchitect: ['', [Validators.required]],
        COARegistrationNo: ['', [Validators.required]],
        mobileNumberArchitect: [''],
        landLineNo:[''],
        emailIdArchitect: ['', [Validators.required]],
        alternateEmail:[''],
        address:[''],
        regValidMonth:[''],
        regValidYear:[''],
        validation:['',[Validators.required]],
        panNumber:[''],
        loginId:[''],
        seLogin : [false],
        architectLogin : [false],
        engineerLogin : [false],
        supervisorLogin : [false]
      })  
  }

  onInputChange(event: any): void {
    const inputValue = event.target.value.toUpperCase();
  }

  checkpanExist() {
    //http://111.93.47.75:9012/SE/registration/SEcheckpanNumber?panNumber=BEIPK3418P 
     const panNumber = this.archiectDetailsForm.get('panNumber')?.value;
    if (panNumber.length === 10) {
      const linkref = "?panNumber=";
      const apiUrl = `${API_PATH.debarProfessional.logiIdByPanNumber}${linkref}`;
      this.service.getDataService(apiUrl, panNumber).subscribe((res: any) => {
        console.log("responseData======", res);
        const data = res.data;
        this.professionalRegistrationDetail(data)
        // if (res.message.includes("TRUE")) {
        //   this.ownerDetailsForm.get('panNumber')?.setErrors({ 'panExists': true });
        // } else {
        //   this.ownerDetailsForm.get('panNumber')?.setErrors(null);
        // }
      });
    }
  }

  professionalRegistrationDetail(data:any){
   
  }

  checkLoginId(){
    const linkref = "?loginID=";
    const loginId = this.archiectDetailsForm.get('loginId')?.value;
    let apiUrl = ``;
    if(loginId.startsWith("CA") || loginId.startsWith("e") || loginId.startsWith("s")){
      apiUrl = `${API_PATH.debarProfessional.debarLoginId}${linkref}`;
    }else{
      apiUrl = `${API_PATH.debarProfessional.debarSeLoginId}${linkref}`;
    }
   if(apiUrl)
    this.service.getDataService(apiUrl,loginId).subscribe((res: any) => {
      console.log(JSON.stringify(res));
      if(res?.flag==220 && Object.keys(res.data).length>0){
        this.debarForm.controls['licenceNo'].setValue(loginId);
        const data = res.data["AES Deatils "];
        this.userDetailsFlag = true;
        this.archiectDetailsForm.patchValue({
         nameArchitect: (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName),
         COARegistrationNo:loginId,
         mobileNumberArchitect: Number(data.mobileNo) || 0,
         landLineNo:Number(data.landLineNo) || "NA",
         emailIdArchitect: data.emailId || "NA",
         alternateEmail:data.altEmailId || "NA",
         address: data.officeAddressId || "NA",
         validation:(data.validMonth+"/"+data.validYear) || "NA",
         regValidMonth: data.validMonth || "NA",
         regValidYear: data.validYear || "NA",
         panNumber: data.panNumber || "NA",
       });
      }
    })
  }

  viewProfile(userType:any){
   if(userType === 'SE'){
    let loginId= "se/1154"
 // this.router.navigate(['/user-registration/SE/view?user=se/1154'])
//  const base_url = window.location.href.replace(/\/login$/, '/');
//  const URL = `${base_url}/view?user=${loginId}`;  
//  window.open(URL, '_blank');
let URL = `user-registration/SE/view?user=${loginId}`;
//this.router.navigate(['user-registration/SE/view?user=' +loginId])
   this.router.navigate([URL]);
   }
  }


  debarFormSubmit(){
    if (this.debarForm.invalid) {
      this.fileNotFound = true;
      console.log("dnjdjdj========="+this.debarForm.value.debaredOrderLetterUUID['docUUID'])
      return
    } else {
      let json={
        "name": this.debarForm.value['name'],
        "licenceNo": this.debarForm.value['licenceNo'],
        "zoneId": this.debarForm.value['zoneId'],
        // "zoneName": this.debarForm.value('licenceNo'),
        "debarReferenceNo": this.debarForm.value['debarReferenceNo'],
        "orderDate": this.debarForm.value['orderDate'],
        "debarStartDate": this.debarForm.value['debarStartDate'],
        "debarEndDate": this.debarForm.value['debarEndDate'],
        "noOfYrs": this.debarForm.value['noOfYrs'],
        "debaredOrderLetterUUID": this.debarForm.value['debaredOrderLetterUUID']?.['docUUID'],
        "debarOtherDoc1UUID": this.debarForm.value['debarOtherDoc1UUID']?.['docUUID'],
        "debarOtherDoc2UUID": this.debarForm.value['debarOtherDoc2UUID']?.['docUUID'],
        "debarOtherRemarks": this.debarForm.value['debarOtherRemarks'],
        "remark": this.debarForm.value['remark']
      }
      this.spinerLoader = true;
      this.service.postService(API_PATH.debarProfessional.saveDebaredProfessionalsDetails, json)
      .subscribe(
        (res: any) => {
          console.log('successfull--res', res);
          this.data=res.data;
          this.success=false;
          // this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Data Save Successfully' });
          this.spinerLoader = false;
        });
    }

  }

  reset(){
    this.fileNotFound = false;
    this.debarForm.get('debarOtherRemarks')?.setValidators(null);
    this.debarForm.get('debarOtherRemarks')?.updateValueAndValidity();
    this.debarForm.patchValue({
      name: '',
      licenceNo : '',
      zoneId : '',
      debarReferenceNo : '',
      orderDate : '',
      debarStartDate : '',
      debarEndDate : '',
      noOfYears : '',
      debaredOrderLetterUUID : '',
      remark : '',
      debarOtherDoc1UUID : '',
      debarOtherDoc2UUID : '',
      debarOtherRemarks : ''
    })
  }
  
  valiReq() {
    return [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/)]
  }
  
  builddebarForm() {
    this.debarForm = this.fb.group({
      name: this.fb.control(""),
      licenceNo : ["",[Validators.required]],
      zoneId : ["",[Validators.required]],
      debarReferenceNo : ["",[Validators.required,Validators.maxLength(50)]],
      orderDate : ["",[Validators.required]],
      debarStartDate : ["",[Validators.required]],
      debarEndDate : ["",[Validators.required]],
      noOfYears : ["",[Validators.required]],
      debaredOrderLetterUUID : this.documentForm(),
      remark : ["",[Validators.required, Validators.minLength(100)]],
      debarOtherDoc1UUID : this.fb.group({
        docName: ['',[Validators.required]],
        docContentType: ['',[Validators.required]],
        docFileName: ['',[Validators.required]],
        docByteStream: [''],
        docUUID: ['' ]
      }),
      debarOtherDoc2UUID : this.fb.group({
        docName: [''],
        docContentType: [''],
        docFileName: [''],
        docByteStream: [''],
        docUUID: ['']
      }),
      debarOtherRemarks : [""],
    
    })
    this.debarForm.controls['noOfYears'].disable();
  }

  getClubbedProfList(){
    this.spinerLoader = true;
    this.service.getServe(API_PATH.debarProfessional.getUserData).subscribe((res: any) => {
      if(res){
        this.clubbedProfiles = res.data;
        this.filteredLicence = this.clubbedProfiles.slice();
      }
    },(error) => {
      this.spinerLoader = true;
    })
  }

  getallZoneList(){
    this.spinerLoader = true;
    this.service.getServe(API_PATH.debarProfessional.allZoneList).subscribe((res: any) => {
      if(res){
        this.allZones = res.data;
        this.filteredZone = this.allZones.slice();
      }
    },(error) => {
      this.spinerLoader = true;
    })
  }

  uploadFile(event: any, formNames: any, formControlNames: any, fileName: any) {
    //this.fileTypeValidate = false;
    this.fileSizeValidate = false;
    var fileData = event.target.files[0];
    if (!fileData) {
      this.fileNotFound = true;
      formNames.get([formControlNames]).reset();
      return;
    }
    let extensions = ['pdf', 'gif', 'jpg', 'jpeg', 'png'];
    var ext = fileData.name.split('.').pop().toLowerCase();
    console.log("extensions===", ext);
    if (!extensions.includes(ext)) {
      event.target.value = '';
      formNames.get([formControlNames]).reset();
      this.fileTypeValidate = true;
      this.fileSizeValidate = false;
      console.log('File type is incorrect.');
      return;
    }
    // Checking File Size of 5 Mb
    if (fileData.size > 5242880) {
      event.target.value = '';
      formNames.get([formControlNames]).reset();
      // this.fileTypeValidate = false;
      this.fileSizeValidate = true;
      console.log('File Size is more than 5 MB');
      return;
    }

    let reader = new FileReader();
    reader.readAsDataURL(fileData);
    var inputValue = ""
    reader.onload = (event: any) => {
      let jsonData = ({
          docFileName: fileData.name.split('.')[0],
          docContentType: fileData.name.split(".")[1],
          docByteStream: event.target.result.split(',')[1],
          docName: fileName
        })

      let apiUrl =  API_PATH.Plinth.byteStreamToUuid;
      this.service.postService(apiUrl, jsonData).subscribe((res: any) => {
        setTimeout(() => {
          if((formControlNames=='debarOtherDoc1UUID')||(formControlNames=='debarOtherDoc2UUID')){
            this.debarForm.get('debarOtherRemarks')?.setValidators([Validators.required, Validators.minLength(100)]);
            this.debarForm.get('debarOtherRemarks')?.updateValueAndValidity();
          }
          else {
            this.debarForm.get('debarOtherRemarks')?.setValidators(null);
            this.debarForm.get('debarOtherRemarks')?.updateValueAndValidity();
          }
          (formNames.get([formControlNames]).patchValue({
            docFileName: res.docFileName,
            docContentType: res.docContentType,
            docUUID: res.docUUID,
            docName: res.docName
          }))
        }, 500);

      });
    };
  }
  documentForm() {
    return (this.fb.group({
        docName: ['', [Validators.required]],
        docContentType: ['', [Validators.required]],
        docFileName: ['', [Validators.required]],
        docByteStream: [''],
        docUUID: ['']
      }))
  }

  getLoginId(){
    debugger
    const panNumber = this.archiectDetailsForm.controls['panNumber'].value;
    if(panNumber!= "NA"){
    console.log(this.apiConstant);
    const params=`?panNumber=${panNumber}`;
    const url=this.apiConstant.debarLoginIdData;

    setTimeout(()=>{
      this.service.getDataService(url, params).subscribe((res: any) => {
        const isLoginId=this.isLogin(res);
        this.archiectDetailsForm.controls['seLogin'].setValue(isLoginId.isStructuralEng);
        this.archiectDetailsForm.controls['engineerLogin'].setValue(isLoginId.isEngneer);
        this.archiectDetailsForm.controls['supervisorLogin'].setValue(isLoginId.isSuppervisor);
        this.archiectDetailsForm.controls['architectLogin'].setValue(isLoginId.isArchitect);
      });
    }, 500);
  }
  }

  submitForm(){
    if(this.debarForm.valid){
      this.fileNotFound=false;
      const formData=this.archiectDetailsForm.getRawValue();
      let data={
        "name": formData.nameArchitect,
        "licenceNo": this.debarForm.controls['licenceNo'].value,
        // "licenceNo": formData.COARegistrationNo,
        "zoneId": this.debarForm.controls["zoneId"].value,
        "debarReferenceNo": this.debarForm.controls["debarReferenceNo"].value,
        "orderDate":this.debarForm.controls["orderDate"].value,
        "debarStartDate": this.debarForm.controls["debarStartDate"].value,
        "debarEndDate":  this.debarForm.controls["debarEndDate"].value,
        "debaredOrderLetterUUID": this.debarForm.value['debaredOrderLetterUUID']?.['docUUID'],
        "debarOtherDoc1UUID": this.debarForm.value['debarOtherDoc1UUID']?.['docUUID'],
        "debarOtherDoc2UUID": this.debarForm.value['debarOtherDoc2UUID']?.['docUUID'],
        "debarOtherRemarks": this.debarForm.value['debarOtherRemarks'],
        "remark": this.debarForm.value['remark']
      }

        const url=this.apiConstant.debarSubmit;

        this.service.postDebarSubmit(url, data).subscribe((resp: any)=>{
          console.log(JSON.stringify(resp))
          if(resp?.flag==300){
            this.success=false;
          }
        });
    }else{
      this.fileNotFound=true;
    }
  }

//   isLogin(data:any){
//     let structuralEng=false;
//     let engneer=false;
//     let suppervisor=false;
//     let architect=false;
//     if(data.flag==200){
//         data.data.forEach((element: any[])=>{
//             if(element.length>0 && element[0].startsWith("se/")){
//                 structuralEng=true;
//             }
//             if(element.length>0 && element[0].startsWith("e/")){
//                 engneer=true;
//             }
//             if(element.length>0 && element[0].startsWith("s/")){
//                 suppervisor=true;
//             }
//             if(element.length>0 && element[0].startsWith("ca/")){
//                 architect=true;
//             }
//         })
//     }
//     return {
//         isStructuralEng: structuralEng,
//         isEngneer: engneer,
//         isSuppervisor: suppervisor,
//         isArchitect: architect
//     }
// }
structuralEng = true;
engineer = true;
supervisor = true;
architect = true;
seLogin:any="";
eLogin:any="";
sLogin:any="";
aLogin:any="";
isLogin(data: any) {
  this.structuralEng = false;
  this.engineer = false;
  this.supervisor = false;
  this.architect = false;

  if (data.flag === 200) {
      data.data.forEach((element: any[]) => {
          if (element.length > 0 && element[0] !== null) {
              let role = element[0].toLowerCase(); // Convert to lowercase
              
              if (role.startsWith("se/")) {
                this.seLogin=element[0];
                this.structuralEng = true;
              }
              if (role.startsWith("e/")) {
                this.eLogin=element[0];
                this.engineer = true;
              }
              if (role.startsWith("s/")) {
                this.sLogin=element[0];
                this.supervisor = true;
              }
              if (role.startsWith("ca/")) {
                this.aLogin=element[0];
                this.architect = true;
              }
          }
      });
  }

  return {
      isStructuralEng: this.structuralEng,
      isEngneer: this.engineer,
      isSuppervisor: this.supervisor,
      isArchitect: this.architect
  };
}


  userDetail(licenceNo:any){
    this.debarForm.controls['name'].setValue("")
    let requestData: any = '?licenceNo=' + licenceNo.value;
    
    this.debarForm.controls['licenceNo']?.setValue(licenceNo.value);
    this.service.getDataService(this.apiConstant.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
     // this.debarForm.controls['name'].setValue(res?.data?.firstName+" "+(res.data.middleName?res.data.middleName+" ":"")+res?.data?.lastName)
     const data = res.data;
     this.userDetailsFlag = true;
     this.archiectDetailsForm.patchValue({
      nameArchitect: (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName),
      COARegistrationNo: licenceNo.value,
      mobileNumberArchitect: Number(data.mobileNo) || 0,
      landLineNo:Number(data.landLineNo) || "NA",
      emailIdArchitect: data.email || "NA",
      alternateEmail:data.alternateEmail || "NA",
      address: data.address || "NA",
      validation:(data.validMonth+"/"+data.validYear) || "NA",
      regValidMonth: data.validMonth || "NA",
      regValidYear: data.validYear || "NA",
      panNumber: data.panNumber || "NA",
    });
    })
  }

  durationYear(noYear:any){
    console.log("start date===="+((this.debarForm.controls['debarStartDate'].value().getDate()+"/"+(this.debarForm.controls['debarStartDate'].value().getMonth()+1)+"/"+(this.debarForm.controls['debarStartDate'].value().getFullYear()+noYear.value))))
  }

  startDate(date:any){
    this.isStartDate=true;
    this.debarForm.controls['noOfYears'].enable();
    const dt=new Date(date.value);
    this.getYearsDif()
    // console.log("start date===="+((date.value.getDate()+"/"+(date.value.getMonth()+1)+"/"+(date.value.getFullYear()+1))))
    // this.debarForm.controls['debarEndDate'].setValue()
  }

  getYearsDif() {
    let yearDifference: number | null = null;
    let monthDifference: number | null = null;
    let dayDifference: number | null = null;
  
    const startDate = this.debarForm.get('debarStartDate')?.value;
    const endDate = this.debarForm.get('debarEndDate')?.value;
  
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
  
      // Calculate year difference
      yearDifference = end.getFullYear() - start.getFullYear();
  
      // Adjust if the end date's month/day is earlier than start date's
      if (end.getMonth() < start.getMonth() || 
          (end.getMonth() === start.getMonth() && end.getDate() < start.getDate())) {
        yearDifference--;
      }
  
      // Calculate the month difference
      monthDifference = end.getMonth() - start.getMonth();
      if (monthDifference < 0) {
        monthDifference += 12;
      }
  
      // Calculate the day difference
      dayDifference = end.getDate() - start.getDate();
      if (dayDifference < 0) {
        // Get the last day of the previous month
        const lastDayOfPreviousMonth = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
        dayDifference += lastDayOfPreviousMonth;
        monthDifference--;
  
        // If monthDifference went negative, adjust
        if (monthDifference < 0) {
          monthDifference += 12;
          yearDifference--;
        }
      }
  
      // Update the "noOfYears" control value
     
      if(yearDifference !== null && monthDifference !== null && dayDifference !== null){
        const difference=`Year: ${yearDifference}, Month: ${monthDifference}, Day: ${dayDifference}`;
        this.debarForm.controls["noOfYears"].setValue(difference);
      }
    }
  }
  debarProfessionalSubmit(){
    if(this.archiectDetailsForm.invalid){
      return
    }
    else{
      this.selectedIndex = 1;
    }
  }

  previousStep(){
    this.selectedIndex = 0;
  }

  viewUser(userType:any,loginId:any){
    // if(userType=='SE'){
    //   this.router.navigate([`main/department/debar-professional/SE/+${loginId}`]);
    // }else if(userType=='S'){
    //   this.router.navigate([`main/department/debar-professional/Supervisor/+{$loginId}`]);
    // }else if(userType=='E'){
    //   this.router.navigate(['main/department/debar-professional/Engineer/'+''+loginId]);
    // }else if(userType=='A'){
    //   this.router.navigate([`main/department/debar-professional/Architect?loginId=${loginId}`]);
    // }
    const dialogConfig = new MatDialogConfig();

    // dialogConfig.disableClose = true;
    // dialogConfig.autoFocus = true;

    dialogConfig.data = {
        loginId: loginId,
        userType: ((userType=='SE')?"SE":(userType=='S')?"Supervisor":(userType=='E')?"Engineer":(userType=='A')?"Architect":"")
    };

    this.dialog.open(UserProfileComponent,{
      autoFocus: false,
      maxHeight: '99vh',
      data:{
        loginId: loginId,
        userType: ((userType=='SE')?"SE":(userType=='S')?"Supervisor":(userType=='E')?"Engineer":(userType=='A')?"Architect":"")
      }
    });

  }


}
