import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';

@Component({
  selector: 'app-change-architect',
  templateUrl: './change-architect.component.html',
  styleUrls: ['./change-architect.component.scss']
})
export class ChangeArchitectComponent {
  spinerLoader: boolean = true;
  architectLoginId: any;
  clubbedProfiles: any=[];
  filteredArchitect:any;
  archiectDetailsForm!:FormGroup;
  ownerTempview: any;

  constructor(@Inject(MAT_DIALOG_DATA) public modalData: any,
  public dialog: MatDialog,
  private mcdService: McdService,
  private fb: FormBuilder
  ){

  }

  ngOnInit(){
    if(this.modalData.id == 'temp'){
    this.getOwnerTempViewData()
    }else{
    this.ownersData(this.modalData.responseData)
    }
    this.buildArchitectDetailsForm();
    this.getArchitectList()
  }

  getOwnerTempViewData(){
    let requestData: any = '?tempId=' + this.modalData.responseData;
  
    this.mcdService.getDService(API_PATH.propertyOwner.ownerTempView,requestData).subscribe((res:any)=>{
       this.ownerTempview = res.data
       this.getArchitectDetails()
    })
  
  }

  archiectTempDetailSubmit(){
    if(this.archiectDetailsForm.invalid){
      return
    }
    else{
    let urlparams = {
      'tempId':this.modalData.responseData,
      'updatedBy':this.archiectDetailsForm.get('COARegistrationNo')?.value

    }
    this.spinerLoader = true;
    let url=API_PATH.propertyOwner.tempArchUpdate;
    this.mcdService. postParamService(url,'',urlparams).subscribe((res: any) => {
      console.log('successfull--res', res);
      this.spinerLoader = false;
      this.getClose()
    })
  }
  }

  getArchitectDetails(){

    if(this.ownerTempview.individualOwner.length>0){
     let licenceNo = this.ownerTempview.individualOwner[0].updated_by
     this.architectLoginId = licenceNo
     this.architectDetail(licenceNo)
    }
    else if(this.ownerTempview.privateCompany.length>0){
      let licenceNo = this.ownerTempview.privateCompany[0].updated_by
      this.architectLoginId = licenceNo
     this.architectDetail(licenceNo)
    }
    else if(this.ownerTempview.partnership.length>0){
      let licenceNo = this.ownerTempview.partnership[0].updated_by
      this.architectLoginId = licenceNo
      this.architectDetail(licenceNo)
    }
    else if(this.ownerTempview.otherOwner.length>0){
      let licenceNo = this.ownerTempview.otherOwner[0].updated_by
      this.architectLoginId = licenceNo
      this.architectDetail(licenceNo)
    }
    
  }

  getClose() {
    this.dialog?.closeAll();
  }

  ownersDetails: any;
  ownersData(genId: any) {
    let url = API_PATH.fireNOC.ownerData;
    let parms = {
      "planGenId": genId
    }
    //console.log(url);
    this.mcdService.getService(url, parms)
      .subscribe(
        (res: any) => {
          // console.log(res);
          setTimeout(() => {
            this.spinerLoader = false;
          }, 1000);
          const splitdob = res[0].ownerDob.split('T')
          res[0].ownerDob = splitdob[0]
          this.ownersDetails = res[0];
          this.architectLoginId = this.ownersDetails?.['createdBy'];
          this.architectDetail(this.architectLoginId);
          this.spinerLoader = false;
          console.log("data we got:   " + this.ownersDetails);
        }
      )
  }

  archDetail:any
  archName:any
  architectDetail(licenceNo:any){
    let requestData: any = '?licenceNo=' + licenceNo;

    this.mcdService.getDataService(API_PATH.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data;
        this.archDetail = res.data
        this.archName = (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName)
        console.log("res.data[0]", res.data);
      }
    })
  }


  changeArchitectDetail(licenceNo:any){
    let requestData: any = '?licenceNo=' + licenceNo.value[0];
    this.mcdService.getDataService(API_PATH.supervisor2LicenceNoshowData, requestData).subscribe((res: any) => {
      if (res.flag == 200) {
        const data = res.data;
        // this.archDetail = res.data
        // this.archName = (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName)
        console.log("res.data[0]", res.data);
        this.archiectDetailsForm.patchValue({
          nameArchitect: (data.firstName + ((data.middleName)?" "+data.middleName+" ":" ") + data.lastName),
          COARegistrationNo: licenceNo.value[0],
          mobileNumberArchitect: Number(data.mobileNo) || 0,
          landLineNo:Number(data.landlineNo) || "NA",
          emailIdArchitect: data.email || "NA",
          alternateEmail:data.alternateEmail || "NA",
          address: data.address || "NA",
          validation:(data.validMonth+"/"+data.validYear) || "NA",
          regValidMonth: data.validMonth || "NA",
          regValidYear: data.validYear || "NA",
        });
      }
    })
  }

  getArchitectList(){
    this.spinerLoader = true;
    this.mcdService.getServe(API_PATH.propertyOwner.getArchitect).subscribe((res: any) => {
      if(res){
        this.spinerLoader = false;
        this.clubbedProfiles = res.data;
        this.filteredArchitect = this.clubbedProfiles.slice();      
      }
    },(error) => {
      this.spinerLoader = true;
    })
  }

  buildArchitectDetailsForm() {
    this.archiectDetailsForm = this.fb.group({
        architectNo: ['',[Validators.required]],
        nameArchitect: ['', [Validators.required]],
        COARegistrationNo: ['', [Validators.required]],
        mobileNumberArchitect: [''],
        landLineNo:[''],
        emailIdArchitect: ['', [Validators.required]],
        alternateEmail:[''],
        address:[''],
        regValidMonth:[''],
        regValidYear:[''],
        validation:['',[Validators.required]]

      })  
  }

  archiectDetailSubmit(){
    if(this.archiectDetailsForm.invalid){
      return
    }
    else{
    let urlparams = {
      'planGenId':this.modalData.responseData,
      'newArchitectId':this.archiectDetailsForm.get('COARegistrationNo')?.value

    }
    this.spinerLoader = true;
    let url=API_PATH.propertyOwner.updateArchitect;
    this.mcdService. postParamService(url,'',urlparams).subscribe((res: any) => {
      console.log('successfull--res', res);
      this.spinerLoader = false;
      this.getClose()
    })
  }
  }
  changeArch = false
  updateArch(){
     this.changeArch = true;
  }

  cancel(){
    this.archiectDetailsForm.reset()
    this.changeArch = false
  }
}
