import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { API_PATH } from 'src/app/utility/reference/api-constant';


//dommy table
interface dropdown {
  value: string;
  viewValue: string;
}
export interface DummyTable {
  position: number;
  undertakings: string;
}

const ELEMENT_DATA: DummyTable[] = [
  { position: 1, undertakings: 'Hydrogen' },
  { position: 2, undertakings: 'Helium' },
  { position: 3, undertakings: 'Lithium' },
  { position: 4, undertakings: 'Beryllium' },
  { position: 5, undertakings: 'Boron' },
  { position: 6, undertakings: 'Carbon' },
  { position: 7, undertakings: 'Nitrogen' },
  { position: 8, undertakings: 'Oxygen' },
  { position: 9, undertakings: 'Fluorine' },
  { position: 10, undertakings: 'Neon' },
];
//dommy table
@Component({
  selector: 'app-saral-building-plan2',
  templateUrl: './saral-building-plan2.component.html',
  styleUrls: ['./saral-building-plan2.component.scss']
})
export class SaralBuildingPlan2Component {

  //dommy table
  displayedColumns: string[] = ['position', 'undertakings'];
  // dataSource = this.underTackingData;
  clickedRows = new Set<DummyTable>();
  city: dropdown[] = [
    { value: 'Central', viewValue: 'Central' },
    { value: 'East', viewValue: 'East' },
    { value: 'New Delhi', viewValue: 'New Delhi' },
    { value: 'North', viewValue: 'North' },
    { value: 'North East', viewValue: 'North East' },
    { value: 'North West', viewValue: 'North West' },
    { value: 'South', viewValue: 'South' },
    { value: 'South West', viewValue: 'South West' },
    { value: 'West', viewValue: 'West' },
    { value: 'Delhi	Union', viewValue: 'Delhi	Union' }
  ];
  month: dropdown[] = [
    { value: "January", viewValue: "January" },
    { value: "February", viewValue: "February" },
    { value: "March", viewValue: "March" },
    { value: "April", viewValue: "April" },
    { value: "May", viewValue: "May" },
    { value: "June", viewValue: "June" },
    { value: "July", viewValue: "July" },
    { value: "August", viewValue: "August" },
    { value: "September", viewValue: "September" },
    { value: "October", viewValue: "October" },
    { value: "November", viewValue: "November" },
    { value: "December", viewValue: "December" }
  ];
  salutation: any = ['Mr', 'Mrs', 'Ms', 'Miss', 'M/S']
  userIdProf: any = ['Aadhar Card', 'Voter ID Card', 'Passport', 'Driving Licence']
  ownershipDocumenttyp = [
    'Perpetual Lease Dead',
    'Lease Dead',
    'Conveyance Dead',
    'Sale Dead',
    'Relinquishment Dead',
    'Gift Dead',
    'Will',
    'Mutation from DDA/L&DO',
    'GPS/SPA',
    'NOC from lessor',
    'Other ownership Document',
    'Resolution in favour of Signatory',
    'Other',
  ]
  numberOfConnectionArray=[1,2,3,4,5,6,7,8,9,10]
  individualOwner: boolean = false;
  pvtLtdCompany: boolean = false;
  addNewRowData:any=[];
  individualOwnerfun() {
    this.individualOwner = !this.individualOwner;
  }
  pvtLtdCompanyfun() {
    this.pvtLtdCompany = !this.pvtLtdCompany;
  }
  addNewRow(){
    this.addNewRowData.push(+1)
    console.log(this.addNewRowData)
    // alert("hello")
  }
  connectionNumber:boolean=false;
  numberOfConnection:boolean=false;
  haveConnection(data:any){
    if (data === "haveConnections") {
      this.connectionNumber=true;
      this.numberOfConnection=false;
    }
    else if (data === "numberOfConnections") {
      this.connectionNumber=false;
      this.numberOfConnection=true;
      
    }
  }



  //dommy table
  apiConstant = API_PATH;
  planType: any = [{ 'id': 1, 'name': 'Fresh' }];
  buildingType: any = [];
  buildingSubType: any = [];
  underTackingData: any = [];
  zoneData: any = [];
  wardData: any = [];
  houseTax = ['A', 'B', 'C', 'D', 'E', 'F']
  planDetailForm!: FormGroup;
  planDetailShow: boolean = false;
  showUndertaking: boolean = false;

  undertakingForm!: FormGroup;
  showTabs: boolean = false;

  propertyDetailForm!: FormGroup;
  siteLocationForm!: FormGroup;
  public selectedIndex: number = 0;

  siteLocation = true;
  areaDetails = true;
  floorWiseArea = true;
  pvcdetail = true;
  attachedDrwing = true;
  constructor(
    private service: McdService,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.buildPlanDetailForm();
    this.buildundertakingForm();
    this.buildpropertyDetailForm();
    this.getDropdown();
    this.getUnderTackingData();
    this.getZone();
    // this.showUndertaking=true;
    // this.planDetailShow=false;
  }
  buildPlanDetailForm() {
    this.planDetailForm = this.fb.group({
      planType: [''],
      buildingType: [''],
      subBuildingType: ['']
    })
  }
  buildundertakingForm() {
    this.undertakingForm = this.fb.group({
      agree: [''],

    })
  }
  buildpropertyDetailForm() {
    this.propertyDetailForm = this.fb.group({
      zone: [''],
      ward: [''],
      colony: [''],
      locality: [''],
      houseTaxCategory: [''],
      block: [''],
      propertyNumber: [''],
      address: [''],
      fallsOnNotifiedRoad: [''],
      notifiedRoad: [''],
      nameOfTheRoad: [''],
      stretch: [''],
      row: [''],

      upino: [''],
      district: [''],
    })
  }
  getDropdown() {
    let request = {}
    this.service.getService(this.apiConstant.getAllBuildingType, request).subscribe((res: any) => {
      console.log(res);
      if (res.flag == 200) {
        this.buildingType = res.data;
      }
    })
  }
  getUnderTackingData() {
    let request = {}
    this.service.getService(this.apiConstant.undertaking, request).subscribe((res: any) => {
      this.underTackingData = res.data;
    })
  }
  getZone() {
    let request = {}
    this.service.getService(this.apiConstant.saralZone, request).subscribe((res: any) => {
      this.zoneData = res.data;
    })
  }
  getWard(id: any) {
    let request = id;
    this.service.getDService(this.apiConstant.saralWard, request).subscribe((res: any) => {
      if (res.flag == 200) {
        this.wardData = res.data;
      }
    })
  }

  showSubBuildingType(id: any) {
    let request = id;
    this.service.getDService(this.apiConstant.buildingSubType, request).subscribe((res: any) => {
      console.log(res);
      if (res.flag == 200) {
        this.buildingSubType = res.data;
      }
    })
  }

  planDetailSubmit() {
    console.log(this.planDetailForm.value)
    if (this.planDetailForm.invalid) {
      // this.toaster.showError(this.utility.errorMsg);
    } else {
      this.showUndertaking = true;
      this.showTabs = true;
      this.planDetailShow = false;


    }
  }

  undertakingFormSubmit() {
    console.log(this.undertakingForm.value)
    if (this.undertakingForm.invalid) {
      // this.toaster.showError(this.utility.errorMsg);
    } else {
      this.showUndertaking = true;
      this.planDetailShow = true;
      this.showTabs = false;
    }
  }
  onTabChanged(event: any) {
    console.log(event)
  }
  propertyDetailSubmit() {
    console.log(this.propertyDetailForm.value)
    if (this.propertyDetailForm.invalid) {
      // this.toaster.showError(this.utility.errorMsg);
    } else {

      this.selectedIndex = 1;
      this.siteLocation = false;
    }
  }
  siteLocationSubmit() {
    console.log("hello")
  }

}
