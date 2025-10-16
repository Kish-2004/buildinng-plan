import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { FormBuilder, Validators, FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { CustomValidator } from 'src/app/form/formValidators';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';


import { Workbook, Worksheet } from 'exceljs';
import * as fs from 'file-saver';
import { MatSelectChange } from '@angular/material/select';
@Component({

  selector: 'app-search-by-user',
  templateUrl: './search-by-user.component.html',
  styleUrls: ['./search-by-user.component.scss'],
})
export class SearchByUserComponent {
  searchForm!: FormGroup;
  dataSource!: MatTableDataSource<any>;
  headerName: any;
  activeUser: any;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  @ViewChild('TABLE', { static: false })
  TABLE!: ElementRef;
  currentDate = new Date();

  displayedColumns: string[] =
    ['SNo', 'RequestID', 'PlanType', 'BuildingType', 'BuildingSubtype', 'Zone', 'PlotArea', 'RiskCategory', 'RequestType', 'Status', 'Created Date'];

  reports = [];
  adminSearchResult: any[] = [];
  apiResponseData: any[] = [];
  spinerLoader: boolean = false;
  jsonData = {
    caes_Number: '',
    caes_Name: '',
  };
  noDataFound: boolean = false;






  apiConstant = API_PATH;
  buildingType: any = [];
  zoneData: any = [];
  planTypeData: any = {
    originalList: [{ planTypeId: 1, name: 'Fresh' }],
    selectedOptions: [],
    filteredOptions: [{ planTypeId: 1, name: 'Fresh' }],
  }
  moduleNameData: any = {
    originalList: [{ moduleId: 1, moduleName: 'SARAL' }, { moduleId: 3, moduleName: 'Upto 500 sqm' }, { moduleId: 4, moduleName: 'Fresh Sanction' }],
    selectedOptions: [],
    filteredOptions: [{ moduleId: 1, moduleName: 'SARAL' }, { moduleId: 3, moduleName: 'Upto 500 sqm' }, { moduleId: 4, moduleName: 'Fresh Sanction' }],
  }

  buildingTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  }


  buildingSubTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  }

  riskTypeData: any = {
    originalList: [{ riskTypeId: 1, name: 'High' }, { riskTypeId: 2, name: 'Low' }, { riskTypeId: 3, name: 'Very Low' }, { riskTypeId: 4, name: 'Moderate' }],
    selectedOptions: [],
    filteredOptions: [{ riskTypeId: 1, name: 'High' }, { riskTypeId: 2, name: 'Low' }, { riskTypeId: 3, name: 'Very Low' }, { riskTypeId: 4, name: 'Moderate' }],
  }

  zoneTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  }

  districTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  }

  warrdTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  }

  houseTaxData: any = {
    // = ['A', 'B', 'C', 'D', 'E', 'F']
    originalList: [{ houseTaxId: 1, houseTaxName: 'A' }, { houseTaxId: 2, houseTaxName: 'B' }, { houseTaxId: 3, houseTaxName: 'C' }, { houseTaxId: 4, houseTaxName: 'D' }, { houseTaxId: 5, houseTaxName: 'E' }, { houseTaxId: 6, houseTaxName: 'F' }, { houseTaxId: 7, houseTaxName: 'G' }, { houseTaxId: 8, houseTaxName: 'H' }],
    selectedOptions: [],
    filteredOptions: [{ houseTaxId: 1, houseTaxName: 'A' }, { houseTaxId: 2, houseTaxName: 'B' }, { houseTaxId: 3, houseTaxName: 'C' }, { houseTaxId: 4, houseTaxName: 'D' }, { houseTaxId: 5, houseTaxName: 'E' }, { houseTaxId: 6, houseTaxName: 'F' }, { houseTaxId: 7, houseTaxName: 'G' }, { houseTaxId: 8, houseTaxName: 'H' }],
  }

  nocStatusData: any = {
    originalList: [{ nocStatusId: 1, nocStatus: 'P', name: 'Pending' }, { nocStatusId: 2, nocStatus: 'A', name: 'Approved' }, { nocStatusId: 3, nocStatus: 'R', name: 'Reject' }],
    selectedOptions: [],
    filteredOptions: [{ nocStatusId: 1, nocStatus: 'P', name: 'Pending' }, { nocStatusId: 2, nocStatus: 'A', name: 'Approved' }, { nocStatusId: 3, nocStatus: 'R', name: 'Reject' }],
  }

  requestTypeData: any = {
    originalList: [{ requestTypeId: 1, name: 'Zonal' }, { requestTypeId: 2, name: 'HQ' }],
    selectedOptions: [],
    filteredOptions: [{ requestTypeId: 1, name: 'Zonal' }, { requestTypeId: 2, name: 'HQ' }],
  }

  statusTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  }
  mcdAdminSearch: boolean = false;
  departmentSearch: boolean = false;
  nocDashboardSearch: boolean = false;
  dashboardSearch: boolean = false;
  localStorageJson!: any;
  isBuildingTypeInputDisabled: boolean = false;
  isBuildingSubTypeInputDisabled: boolean = false;
  isWardTypeInputDisabled: boolean = false;
  validationError: boolean = false;
  

  ngOnInit() {

    this.localStorageJson = JSON.parse(localStorage.getItem('userData') || "{}");
    // console.log("user role", this.localStorageJson)
    // console.log("user role", this.localStorageJson.role);

    this.jsonData = {
      caes_Number: this.localStorageJson['mcdApplicationUser']['loginId'],
      caes_Name: this.localStorageJson['mcdApplicationUser']['firstName'] + " " + this.localStorageJson['mcdApplicationUser']['lastName'],
    }





    if (this.localStorageJson.role.includes('22-11') 
    || this.localStorageJson.role.includes('22-12') 
    || this.localStorageJson.role.includes('22-2')) {
      this.dashboardSearch = true
      this.headerName = 'CA/E/S Search';
    } 
      
    if (this.localStorageJson.role.includes('22-28') 
    || this.localStorageJson.role.includes('22-29') 
    || this.localStorageJson.role.includes('22-30') 
    || this.localStorageJson.role.includes('22-31') 
    || this.localStorageJson.role.includes('22-32') 
    || this.localStorageJson.role.includes('22-33') 
    || this.localStorageJson.role.includes('22-34') 
    || this.localStorageJson.role.includes('22-35') 
    || this.localStorageJson.role.includes('22-36') 
    || this.localStorageJson.role.includes('22-37') 
    || this.localStorageJson.role.includes('22-38') 
    || this.localStorageJson.role.includes('22-39') 
    || this.localStorageJson.role.includes('22-40') 
    || this.localStorageJson.role.includes('22-41') 
    || this.localStorageJson.role.includes('22-42') 
    || this.localStorageJson.role.includes('22-43') 
    || this.localStorageJson.role.includes('22-44') 
    || this.localStorageJson.role.includes('22-45') 
    || this.localStorageJson.role.includes('22-46') 
    || this.localStorageJson.role.includes('22-47') 
    || this.localStorageJson.role.includes('22-49') 
    ||this.localStorageJson.role.includes('22-51')) {
      this.nocDashboardSearch = true;
      this.headerName = 'Internal Department/NOC Search';
    }

    else if (this.localStorageJson.role.includes('22-3') 
    || this.localStorageJson.role.includes('22-4') 
    || this.localStorageJson.role.includes('22-5') 
    || this.localStorageJson.role.includes('22-6') 
    || this.localStorageJson.role.includes('22-7') 
    || this.localStorageJson.role.includes('22-8') 
    || this.localStorageJson.role.includes('22-13') 
    || this.localStorageJson.role.includes('22-34')) {
      this.departmentSearch = true;
      this.headerName = 'MCD Department Search';
    }

    else if (this.localStorageJson.role == '22-98') {
      this.mcdAdminSearch = true;
      this.headerName = 'MCD Admin Search';
    }

    this.buildSearchForm();
    this.getBuildingType();
    this.getZone();
    this.getDistrict();
    this.getApplicationStatus();

    if (this.buildingTypeData.selectedOptions.length == 0) {
      this.searchForm.get(['buildingTypeControl'])?.disable();
      this.searchForm.get(['buildingSubTypeControl'])?.disable();
    }

    if (this.zoneTypeData.selectedOptions.length == 0) {
      this.searchForm.get(['wardTypeControl'])?.disable();
    }
    // console.log(this.headerName);
  }

  constructor(private fb: FormBuilder, private mcdService: McdService, public datepipe: DatePipe, private router: Router,
    private activatedRoute: ActivatedRoute,) {

    // this.searchResult = [];
    //  console.log("searchResult.length========", this.searchResult.length);

  }

  buildSearchForm() {
    this.searchForm = this.fb.group({
      requestIdControl: new FormControl(''),
      moduleNameControl: new FormControl(''),
      planTypeControl: new FormControl(''),
      buildingTypeControl: new FormControl(''),
      buildingSubTypeControl: new FormControl(''),
      riskTypeControl: new FormControl(''),
      zoneTypeControl: new FormControl(''),
      districtTypeControl: new FormControl(''),
      wardTypeControl: new FormControl(''),
      houseTaxControl: new FormControl(''),
      propertyNumberControl: new FormControl(''),
      ownerNameControl: new FormControl(''),
      fromDateControl: new FormControl('',),
      toDateControl: new FormControl('',),
      nocStatusControl: new FormControl(''),
      requestTypeControl: new FormControl(''),
      plotAreaControl: new FormControl('', [Validators.pattern(/^\d{1,}(\.\d{0,3})?$/),]),
      statusTypeControl: new FormControl(''),
      caNumberControl: new FormControl(''),
      caNameControl: new FormControl(''),
      loginRole: [this.localStorageJson.role[0], Validators.required],
    }, {
      // validator: CustomValidator.oneFieldMandatory()
    });
  }



  getLoginRole(event: MatSelectChange) {
    const selectedRole: string = event.value;
    this.searchForm.get('loginRole')?.setValue(selectedRole, { emitEvent: false });
    //console.log("LoginRoleOfUser",this.searchForm.get('loginRole'));
  }

  toggleSelection(objectControl: any, controlName: string, option: any, keyName: string): void {
    // console.log(objectControl.selectedOptions);
    let index = objectControl.selectedOptions.findIndex((element: any) => {
      // console.log(element);
      return element[keyName] === option[keyName];
    })

    if (index > -1) {
      objectControl.selectedOptions.splice(index, 1);
    } else {
      objectControl.selectedOptions.push(option);
      //console.log(objectControl.selectedOptions);
      // this.isBuildingTypeInputDisabled = false;
      this.isBuildingSubTypeInputDisabled = false;
    }
    this.searchForm.get(controlName)?.setValue('');
    objectControl.filteredOptions = objectControl.originalList;
    //console.log(controlName);
    // if (controlName === "planTypeControl") {
    //   this.getBuildingType();
    // }
    if (controlName === 'buildingTypeControl') {
      this.getBuildingSubType();
    }
    if (controlName === "zoneTypeControl") {
      this.getWardType();
    }

  }

  getModuleIds(array: any, keyId: string) {
    //   console.log(array);
    //   console.log(keyName);
    return array.map((obj: any) => String(obj[keyId]));
  }

  removeOption(arrayName: any, index: any): void {
    // console.log(arrayName);
    if (index > -1) {
      arrayName.splice(index, 1);
    }

    // if (this.planTypeData.selectedOptions.length === 0) {
    //   this.isBuildingTypeInputDisabled = true;
    //   this.buildingTypeData.selectedOptions = [];
    //   this.buildingTypeData.originalList = [];
    //   this.buildingTypeData.filteredOptions = [];
    //   if (this.isBuildingTypeInputDisabled) {
    //     this.searchForm.get(['buildingTypeControl'])?.disable()
    //   } else {
    //     this.searchForm.get(['buildingTypeControl'])?.enable();
    //   }
    // }

    if (this.buildingTypeData.selectedOptions.length === 0) {
      this.isBuildingSubTypeInputDisabled = true;
      this.buildingSubTypeData.selectedOptions = [];
      this.buildingSubTypeData.originalList = [];
      this.buildingSubTypeData.filteredOptions = [];
      if (this.isBuildingSubTypeInputDisabled) {
        this.searchForm.get(['buildingSubTypeControl'])?.disable()
      } else {
        this.searchForm.get(['buildingSubTypeControl'])?.enable();
      }
    }

    if (this.zoneTypeData.selectedOptions.length === 0) {
      this.isWardTypeInputDisabled = true;
      this.warrdTypeData.selectedOptions = [];
      this.warrdTypeData.originalList = [];
      this.warrdTypeData.filteredOptions = [];
      if (this.isWardTypeInputDisabled) {
        this.searchForm.get(['wardTypeControl'])?.disable()
      } else {
        this.searchForm.get(['wardTypeControl'])?.enable();
      }
    }

  }

  isSelected(selectedOptions: any, optionId: number, keyName: string): boolean {
    let found = selectedOptions.find((element: any) => {
      return element[keyName] === optionId
    })
    return found;
  }




  filterChips(event: any, objectControl: any, name: string): void {
    let filterText: string = event.target.value;
    const filterValue = filterText.toString().toLowerCase();
    objectControl.filteredOptions = objectControl.originalList.filter((option: any) => {
      return option && (option[name].toLowerCase().indexOf(filterValue) != -1);
    });

  }


  // FUNCTION TO GET BUILDING TYPE ACCORDING TO PLAN TYPE
  // getBuildingType() {
  //   const requestIds = this.planTypeData.selectedOptions.map((value: any) => `planTypeIds=${value.planTypeId}`).join('&');
  //   if (requestIds) {
  //     this.mcdService.getSearchData(this.apiConstant.Search.getBuildingType, requestIds)
  //       .subscribe((res: any) => {
  //         // console.log(res.data);
  //         if (res.flag == 200) {
  //           this.searchForm.get(['buildingTypeControl'])?.enable();
  //           //this.searchForm.get(['buildingSubTypeControl'])?.enable();
  //           const buildingType = res.data.filter((obj: any) => obj.buildingTypeName == 'Residential');
  //           this.buildingTypeData.filteredOptions = buildingType;
  //           this.buildingTypeData.originalList = JSON.parse(JSON.stringify(buildingType));
  //         }
  //       })
  //   }
  //   else {
  //     this.searchForm.get(['buildingTypeControl'])?.disable();
  //   }

  // }



  getBuildingType() {
    this.mcdService.getSearchData(this.apiConstant.Search.getBuildingType, null)
      .subscribe((res: any) => {
        // console.log(res.data);
        if (res.flag == 200) {
          this.searchForm.get(['buildingTypeControl'])?.enable();
          //this.searchForm.get(['buildingSubTypeControl'])?.enable();
          const buildingType = res.data.filter((obj: any) => obj.buildingTypeName == 'Residential');
          this.buildingTypeData.filteredOptions = buildingType;
          this.buildingTypeData.originalList = JSON.parse(JSON.stringify(buildingType));
        }
      })
  }

  // FUNCTION TO GET BUILDING SUB-TYPE ACCORDING TO PLAN TYPE
  getBuildingSubType() {
    // console.log(this.buildingTypeData.selectedOptions);
    const requestIds = this.buildingTypeData.selectedOptions.map((value: any) => `buildingTypes=${value.buildingTypeId}`).join('&');
    console.log(requestIds);
    if (requestIds) {
      this.mcdService.getSearchData(this.apiConstant.Search.getBuildingSubType, requestIds)
        .subscribe((res: any) => {
          this.searchForm.get(['buildingSubTypeControl'])?.enable();
          console.log(res.data);
          if (res.flag == 200) {
            this.buildingSubTypeData.filteredOptions = res.data;
            this.buildingSubTypeData.originalList = JSON.parse(JSON.stringify(res.data));
          }
        })
    }
    else {
      this.searchForm.get(['buildingSubTypeControl'])?.disable();
    }

  }

  getZone() {
    this.mcdService
      .getService(this.apiConstant.Search.getZoneType, {})
      .subscribe((res: any) => {
        //console.log(res.data);
        if (res.flag == 200 && res.data) {
          this.zoneTypeData.filteredOptions = res.data;
          //console.log(this.zoneTypeData.filteredOptions);
          this.zoneTypeData.originalList = JSON.parse(JSON.stringify(res.data));
        }
      });

  }

  // FUNCTION TO GET ALL WARDS ON BEHALF OF ZONES
  getWardType() {
    const requestIds = this.zoneTypeData.selectedOptions.map((value: any) => `zoneIds=${value.zoneId}`).join('&');
    if (requestIds) {
      this.mcdService.getSearchData(this.apiConstant.Search.getAllWards, requestIds)
        .subscribe((res: any) => {
          this.searchForm.get(['wardTypeControl'])?.enable();
          // console.log(res.data);
          if (res.flag == 200 && res.data) {
            this.warrdTypeData.filteredOptions = res.data;
            this.warrdTypeData.originalList = JSON.parse(JSON.stringify(res.data));
          }
        })
    }
    else {
      this.searchForm.get(['wardTypeControl'])?.disable();
    }

  }

  getApplicationStatus() {
    this.mcdService
      .getService(this.apiConstant.Search.getApplicationStatus, {})
      .subscribe((res: any) => {
        // console.log(res.data);
        if (res.flag == 200) {
          this.statusTypeData.filteredOptions = res.data;
          //console.log(this.statusTypeData.filteredOptions);
          this.statusTypeData.originalList = JSON.parse(JSON.stringify(res.data));
        }
      });
  }

  getDistrict() {
    this.mcdService.getService(this.apiConstant.Search.getAllDistrict, {})
      .subscribe((res: any) => {
        //console.log(res.data);
        if (res.flag == 200) {
          this.districTypeData.filteredOptions = res.data;
          //console.log(this.districTypeData.filteredOptions);
          this.districTypeData.originalList = JSON.parse(JSON.stringify(res.data));
        }
      });
  }

  ExportToExcel() {

    // Create a new Excel workbook and worksheet
    const workbook = new Workbook();
    const worksheet: Worksheet = workbook.addWorksheet('Sheet1');

    // Define the header row from the provided array
    // const headerRow = ['Request Id', 'Zone', 'Ward', 'Colony', 'Plan Type', 'building Type', 'Building Sub type', 'Module Name', 'Risk Type', 'House Tax Property', 'Property Number', 'UPIC number', 'Plot Area', 'Net Plot Area', 'Permit fee Paid', 'SARAL Plan Fee', 'Levy Charge', 'Additional Levy Charge', '	C & D waste Charge', 'Stacking Charges', 'Betterment Charges', 'Plinth Fee', 'Labour Cess Charges', 'Other Charge 1', 'Other Charge 1 Remark', 'Other Charge 2', 'Other Charge 2 Remark', 'Owner name', 'Address', 'Request Created date'];

    const headerRow = ['Request Id', 'Zone', 'Ward', 'Request Created date', 'Plot Area', 'Request Type', 'Module name', 'Risk Type', 'Status', 'Professional name'];
    worksheet.addRow(headerRow);

    // Add data rows from the JSON data
    this.apiResponseData.forEach((item: any) => {
        //console.log("item", item);
       worksheet.addRow([
        item.buildingPlanReqDetailId,
        item.zoneName,
        item.wardName,
        item.createdDtm,
        item.plotArea,
        item.requestTypeCategory,
        item.moduleTypeName,
        item.riskType,
        item.statusValue,
        item.caesName,
      //   item.buildingPlanReqDetailId,
      //   item.zoneId,
      //   item.wardId,
      //   item.colonyName,
      //   item.planTypeId,
      //   item.buildingTypeName,
      //   item.buildingSubTypeIdName,
      //   item.moduleType,
      //   item.riskType,
      //   item.houseTaxCategory,
      //   item.propertyNo,
      //   item.upicNo,
      //   item.plotArea,
      //   item.netPlotArea,
      //   item.permitFeeDate,
      //   item.saralPlanFee,
      //   item.levy,
      //   item.additionalLevy,
      //   item.wasteCharge,
      //   item.stackingCharge,
      //   item.bettermentCharge,
      //   item.plinthFee,
      //   item.cessCharge,
      //   item.otherCharges1,
      //   item.otherCharges1Remarks,
      //   item.otherCharges2,
      //   item.otherCharges2Remarks,
      //   item.ownerName,
      //   item.address,
      //   item.createdDtm,
       ]);
    });


    // Set the column width for all columns
    worksheet.columns.forEach((column: any) => {
      column.width = 15;
    });

    // Generate the Excel file and save it using file-saver
    workbook.xlsx.writeBuffer().then((buffer: any) => {
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      fs.saveAs(blob, 'Search-Result.xlsx');
    });


  }




  sortChange(event: any) {
    // console.log(event);
    this.dataSource.data = this.dataSource.data.reverse()
  }

  isValidSearchForm: boolean = false
  searchFormSubmit() {
    if(this.searchForm.invalid){
      this.validationError = true;
       return
    }
    this.noDataFound = false;
    //this.searchForm.get('moduleNameControl')?.patchValue(this.moduleNameData.selectedOptions)
    // console.log(this.searchForm.value);
    this.adminSearchResult = [];
    if (this.dashboardSearch) {
      this.searchForm.patchValue({
        caNumberControl: this.jsonData.caes_Number,
        caNameControl: this.localStorageJson['mcdApplicationUser']['firstName'],
      });
    }
    const FINAL_DATA: any = {
      loginId: this.localStorageJson['mcdApplicationUser']['loginId'],
      loginRole: this.searchForm.get(['loginRole'])?.value,

      requestIds: (this.searchForm.get(['requestIdControl'])?.value !== null && this.searchForm.get(['requestIdControl'])?.value !== undefined) ? (this.searchForm.get(['requestIdControl'])?.value).toString() : '',
      //requestIds:this.searchForm.get(['requestIdControl'])?.value,
      moduleIds: this.getModuleIds(this.moduleNameData.selectedOptions, 'moduleId'),
      planTypeIds: this.getModuleIds(this.planTypeData.selectedOptions, 'planTypeId'),
      buildingTypeIds: this.getModuleIds(this.buildingTypeData.selectedOptions, 'buildingTypeId'),
      buildingSubTypeIds: this.getModuleIds(this.buildingSubTypeData.selectedOptions, 'buildingSubTypeNameId'),
      riskTypeIds: this.getModuleIds(this.riskTypeData.selectedOptions, 'name'),
      zoneIds: this.getModuleIds(this.zoneTypeData.selectedOptions, 'zoneId'),
      wardIds: this.getModuleIds(this.warrdTypeData.selectedOptions, 'wardId'),
      districtIds: this.getModuleIds(this.districTypeData.selectedOptions, 'districtId'),
      houseTaxCategory: this.getModuleIds(this.houseTaxData.selectedOptions, 'houseTaxName'),
      propertyNumber: (this.searchForm.get(['propertyNumberControl'])?.value !== null && this.searchForm.get(['propertyNumberControl'])?.value !== undefined) ? String(this.searchForm.get(['propertyNumberControl'])?.value) : '',
      ownerName: (this.searchForm.get(['ownerNameControl'])?.value !== null && this.searchForm.get(['ownerNameControl'])?.value !== undefined) ? this.searchForm.get(['ownerNameControl'])?.value : '',
      fromDate: this.datepipe.transform(this.searchForm.get(['fromDateControl'])?.value, 'dd-MM-yyyy') || '',
      toDate: this.datepipe.transform(this.searchForm.get(['toDateControl'])?.value, 'dd-MM-yyyy') || '',
      nocStatus: this.getModuleIds(this.nocStatusData.selectedOptions, 'nocStatus'),
      requestCategory: this.getModuleIds(this.requestTypeData.selectedOptions, 'name'),
      plotArea: (this.searchForm.get(['plotAreaControl'])?.value !== null && this.searchForm.get(['plotAreaControl'])?.value !== undefined) ? this.searchForm.get(['plotAreaControl'])?.value.toString() : '',
      status: this.getModuleIds(this.statusTypeData.selectedOptions, 'statusId'),
      caesNumber: (this.searchForm.get(['caNumberControl'])?.value !== null && this.searchForm.get(['caNumberControl'])?.value !== undefined) ? this.searchForm.get(['caNumberControl'])?.value : '',
      caesName: (this.searchForm.get(['caNameControl'])?.value !== null && this.searchForm.get(['caNameControl'])?.value !== undefined) ? this.searchForm.get(['caNameControl'])?.value : '',
    };
    //  if (this.dashboardSearch) {
    //   FINAL_DATA['loginId'] = JSON.parse(localStorage.getItem('userData') || "{}")?.userId;

    //  }
    //  else{
    //   FINAL_DATA['caesNumber'] = this.searchForm.get(['caNumberControl'])?.value;
    //   FINAL_DATA['caesName'] = this.searchForm.get(['caNameControl'])?.value;
    //  }
    console.log("FINAL_DATA=============", FINAL_DATA);
    // console.log("Array Value", FINAL_DATA['moduleIds']);
    // console.log("=====", this.dashboardSearch);
    // console.log("['caesNumber']", FINAL_DATA['caesNumber'] !== "");
    // console.log("['caesName']", FINAL_DATA['caesName'] !== "");

    if (
      (FINAL_DATA['requestIds'] == '') &&
      FINAL_DATA['moduleIds']['length'] == 0 &&
      FINAL_DATA['planTypeIds']['length'] == 0 &&
      FINAL_DATA['buildingTypeIds']['length'] == 0 &&
      FINAL_DATA['buildingSubTypeIds']['length'] == 0 &&
      FINAL_DATA['riskTypeIds']['length'] == 0 &&
      FINAL_DATA['zoneIds']['length'] == 0 &&
      FINAL_DATA['wardIds']['length'] == 0 &&
      FINAL_DATA['districtIds']['length'] == 0 &&
      FINAL_DATA['houseTaxCategory']['length'] == 0 &&
      (FINAL_DATA['propertyNumber'] == '') &&
      (FINAL_DATA['ownerName'] == '') &&
      (FINAL_DATA['fromDate'] == '') &&
      (FINAL_DATA['toDate'] == '') &&
      FINAL_DATA['nocStatus']['length'] == 0 &&
      FINAL_DATA['requestCategory']['length'] == 0 &&
      (FINAL_DATA['plotArea'] == '') &&
      FINAL_DATA['status']['length'] == 0 &&
      (FINAL_DATA['caesName'] == '' || (this.dashboardSearch && FINAL_DATA['caesNumber'] !== '')) &&
      (FINAL_DATA['caesNumber'] == '' || (this.dashboardSearch && FINAL_DATA['caesName'] !== ''))
    ) {
      this.noDataFound = false;
      setTimeout(() => {
        alert("At least one input field is required");
      }, 500);
    }

    else {

      this.spinerLoader = true;
      this.validationError = false;
      this.mcdService.postService(this.apiConstant.Search.searchAllByPost, FINAL_DATA)
        .subscribe((res: any) => {
          this.spinerLoader = false;
          console.log("res.data", res.data);
          if (res && res.data !== "No Request Id Found" && res.data.length > 0) {
            this.apiResponseData = res.data;
            if (Array.isArray(res.data)) {
              this.adminSearchResult = res.data.map((item: any) => {
                return {
                  buildingPlanReqDetailGenId: item.buildingPlanReqDetailGenId ? item.buildingPlanReqDetailGenId : 'NA',
                  buildingPlanReqDetailId: item['buildingPlanReqDetailId'] ? item['buildingPlanReqDetailId'] : 'NA',                
                  zone: item.zoneName ? item.zoneName : 'NA',                
                  ward: item.wardName ? item.wardName : 'NA',
                  RequestCreatedDate: item['createdDtm'] ? item['createdDtm'] : 'NA',
                  plotArea: item['plotArea'] ? item['plotArea'] : 'NA',
                  RiskType: item['riskType'] ? item['riskType'] : 'NA',
                  status: item['statusValue'] ? item['statusValue'] : 'NA',
                  proffesionalName: item['caesName'] ? item['caesName'] : 'NA',                
                  moduleTypeId: item.moduleType ? item.moduleType : 'NA',
                  requestType: item['requestTypeCategory'] ? item['requestTypeCategory'] : 'NA',
                  moduleName: item['moduleTypeName'] ? item['moduleTypeName'] : 'NA',
                  houseTaxCategroy: item['houseTaxCategroy'] ? item['houseTaxCategroy'] : 'NA',
                  propetyNumber: item['propetyNumber'] ? item['propetyNumber'] : 'NA',
                  ownerName: item['ownerName'] ? item['ownerName'] : 'NA',
                  nocStatus: item['nocStatus'] ? item['nocStatus'] : 'NA',
                  caesNumber: item['caesNumber'] ? item['caesNumber'] : 'NA',
                  district: item['districtName'] ? item['districtName'] : 'NA',
                  buildingTypeName: item['buildingTypeName'] ? item['buildingTypeName'] : 'NA',
                  buildingSubTypeName: item['buildingSubTypeName'] ? item['buildingSubTypeName'] : 'NA',
                  upicNo: item['upicNo'] ? item['upicNo'] : 'NA',
                };
              });
            }
            else{
              this.noDataFound = true;
            }



            setTimeout(() => {
              this.dataSource = new MatTableDataSource(this.adminSearchResult);
              this.dataSource.sort = this.sort;
              this.dataSource.paginator = this.paginator;
            }, 1000);

          }
          else {
            this.noDataFound = true;
          }
          // console.log(this.adminSearchResult);

        });

    }


  }

  resetSearchForm() {
    this.searchForm.reset();
    // Clear the selectedOptions arrays and filteredOptions lists
    this.moduleNameData.selectedOptions = [];
    this.moduleNameData.filteredOptions = this.moduleNameData.originalList;
    this.planTypeData.selectedOptions = [];
    this.planTypeData.filteredOptions = this.planTypeData.originalList;
    this.buildingTypeData.selectedOptions = [];
    this.buildingTypeData.filteredOptions = this.buildingTypeData.originalList;
    this.buildingSubTypeData.selectedOptions = [];
    this.buildingSubTypeData.filteredOptions = this.buildingSubTypeData.originalList;
    this.riskTypeData.selectedOptions = [];
    this.riskTypeData.filteredOptions = this.riskTypeData.originalList;
    this.zoneTypeData.selectedOptions = [];
    this.zoneTypeData.filteredOptions = this.zoneTypeData.originalList;
    this.warrdTypeData.selectedOptions = [];
    this.warrdTypeData.filteredOptions = this.warrdTypeData.originalList;
    this.districTypeData.selectedOptions = [];
    this.districTypeData.filteredOptions = this.districTypeData.originalList;
    this.houseTaxData.selectedOptions = [];
    this.houseTaxData.filteredOptions = this.houseTaxData.originalList;
    this.nocStatusData.selectedOptions = [];
    this.nocStatusData.filteredOptions = this.nocStatusData.originalList;
    this.statusTypeData.selectedOptions = [];
    this.statusTypeData.filteredOptions = this.statusTypeData.originalList;
    this.requestTypeData.selectedOptions = [];
    this.requestTypeData.filteredOptions = this.requestTypeData.originalList;
  //  console.log(this.searchForm.value);

  }


  getValues(array: any, id: any, objId: any, moduleName: any) {
    array.map((obj: any) => {
      //console.log(obj[objId]);
      if (obj[objId] == id) {
        console.log(obj[moduleName]);
        return obj[moduleName]
      }
    }
    )
  }

  getRouterLink(moduleType: string, status: string, reqId: string, reqGenID: string) {
    let route = ''
    // console.log(moduleType);
    // console.log(status);
    // console.log(reqId);
    //  console.log(this.mcdAdminSearch);
    // console.log(this.dashboardSearch);




    if (status.endsWith("New")) {
      route = 'viewFormOne/' + reqId;
    }
    else if (status.endsWith("assed")) {
      route = 'formTwo'
    } else if ((status.endsWith("aid") || status.endsWith("Released")) && !this.nocDashboardSearch) {
      route = 'release'
    } else if (status.endsWith("Signature ") || status.endsWith("Rejected")) {
      route = 'fullForm'
    } else if (status.endsWith("anction")) {
      route = 'saralSanction'
    } else if (status.endsWith("Refer Back")) {
      route = 'referBack'
    } else if (status.endsWith("By Law Error")) {
      route = 'error/' + reqId;
    } else if (status.endsWith("Validation Error")) {
      route = 'error/' + reqId;
    } else if (status.endsWith("ReUploaded")) {
      route = 'showReferback/' + reqId
    }else if (status.endsWith("aid") && this.nocDashboardSearch) {
      route = 'PermitFeePaid'
    }  else {
      route = 'fullForm'
    }

    if(this.departmentSearch){
      if (moduleType == '4') {
        this.router.navigate(['../pageOne/'], {
          relativeTo: this.activatedRoute,
          queryParams: {
            reqGenID: reqGenID,
            reqId: reqId,
          }
        })
      }
     
    }

    console.log(route);

    if(this.nocDashboardSearch){
      if (moduleType == '4') { 
        this.router.navigate(['/main/noc-dashboard/main-noc-dashboard',route], {
          relativeTo: this.activatedRoute,
           queryParams: {
             reqGenID: reqGenID,
             reqId: reqId,          
           }
        })
      }
     
    }

    if(this.dashboardSearch || this.mcdAdminSearch){
    if (moduleType == '1') {
      this.router.navigate(['/main/dashboard/saralBuildingPlan/' + route], {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: reqGenID,
          reqId: reqId,
        }
      })
    }
    if (moduleType == '3') {
      this.router.navigate(['/main/dashboard/upto500BuildingPlan/' + route], {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: reqGenID,
          reqId: reqId,
        }
      })

    }
    if (moduleType == '4') {
      this.router.navigate(['/main/dashboard/sanctionBuildingPlan/' + route], {
        relativeTo: this.activatedRoute,
        queryParams: {
          reqGenID: reqGenID,
          reqId: reqId,
        }
      })
    }
    }

    return ''

  }

}
