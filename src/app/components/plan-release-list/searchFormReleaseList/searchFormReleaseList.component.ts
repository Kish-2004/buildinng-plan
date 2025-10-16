import { Component, ElementRef, OnInit, ViewChild, inject, AfterViewInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { McdService } from 'src/app/services/mcd.service';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { API_PATH } from 'src/app/utility/reference/api-constant';
import { CustomValidator } from 'src/app/form/formValidators';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource, } from '@angular/material/table';
import { PlanReleasePopupComponent } from '../plan-release-popup/plan-release-popup.component';


import { Workbook, Worksheet } from 'exceljs';
import * as fs from 'file-saver';
import { MatSelectChange } from '@angular/material/select';
import { Paginator } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-searchFormReleaseList',
  templateUrl: './searchFormReleaseList.component.html',
  styleUrls: ['./searchFormReleaseList.component.scss', '../../../shared-styles/saral-form-one.scss']
})
export class SearchFormReleaseListComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  @ViewChild('TABLE', { static: false })
  TABLE!: ElementRef;
  searchForm: FormGroup;
  apiConstant = API_PATH;
  buildingType: any = [];
  zoneData: any = [];
  today = new Date();
  dataSource: any;
  COLUMNS: any;
  displayedColumns: string[] =
    ['SNo', 'RequestID', 'zoneName', 'BuildingType', 'BuildingSubtype', 'plotArea', 'status','ownerName', 'address', 'releaseDate', 'architectName', 'aesLicencesNumber', 'stuctureEng','download'];
  apiResponseData: any;
  spinerLoader: boolean = true;
  error: any;
  ngOnInit() {
    this.getBuildingType();
    this.getZone();
    this.getModuleType();
    this.getApplicationStatus()
    this.spinerLoader=false;
  }

  constructor(
    private fb: FormBuilder,
    private mcdService: McdService,
    public datepipe: DatePipe,
    public dialog: MatDialog,
  ) {
    this.searchForm = this.fb.group({
      // "requestId" : "20001418",
      // "moduleIdList" : ["1"],
      // "planTypeMap" : ["1"],
      // "buildingTypeIdList" : ["1"],
      // "buildingSubTypeIdList" : ["1"],
      // "riskTypeList" : ["Low"],
      // "zoneIdList" : ["10003"],
      // "createdBy" : "CA/1973/00002",
      // "statusList" : ["433"],
      // "reqCategoryList" : ["HQ"],
      // "startDate" : "01-01-2023",
      // "endDate" : "31-01-2024",

      requestId: new FormControl(''),
      moduleIdList: this.fb.control([]),
      planTypeMap: new FormControl(''),
      buildingTypeIdList: new FormControl(''),
      buildingSubTypeIdList: new FormControl(''),
      buildingSubTypeControl: new FormControl(''),
      riskTypeList: new FormControl(''),
      zoneIdList: new FormControl(''),
      createdBy: new FormControl(''),
      statusList: new FormControl(''),
      reqCategoryList: new FormControl(''),
      startDate: new FormControl(''),
      endDate: new FormControl(''),
      // startDate: this.fb.control(['', [Validators.required]]),
      // endDate: this.fb.control(['', [Validators.required]]),
      // requestIdControl: new FormControl(''),
      // moduleNameControl: this.fb.control([]),
      // planTypeControl: new FormControl(''),
      // categoryType: new FormControl(''),
      // buildingTypeControl: new FormControl(''),
      // buildingSubTypeControl: new FormControl(''),
      // zoneTypeControl: new FormControl(''),
      // fromDateControl: this.fb.control(['', [Validators.required]]),
      // toDateControl: this.fb.control(['', [Validators.required]]),
      // requestTypeControl: new FormControl(''),
    });
  }
  ngAfterViewInit(): void {
    // this.dataSource=Paginator;
  }

  toggleSelection(
    objectControl: any,
    controlName: string,
    option: any,
    keyName: string
  ): void {
    // alert()
    console.log("objectControl", objectControl);
    console.log("controlName", controlName);
    console.log("option", option);
    console.log("keyName", keyName);
    let index = objectControl.selectedOptions.findIndex((element: any) => {
      return element[keyName] === option[keyName];
    });

    if (index > -1) {
      objectControl.selectedOptions.splice(index, 1);
    } else {
      objectControl.selectedOptions.push(option);
    }
    this.searchForm.get(controlName)?.setValue('');
    objectControl.filteredOptions = objectControl.originalList;

    if (controlName === 'buildingTypeIdList') {
      this.getBuildingSubType();
    }
  }

  removeOption(arrayName: any, index: any, type = 'na'): void {
    if (index > -1) {
      arrayName.splice(index, 1);
    }
    if (type === 'buildingTypeControl') {
      this.buildingSubTypeData.selectedOptions = [];

      this.getBuildingSubType();
    }
  }

  isSelected(selectedOptions: any, optionId: number, keyName: string): boolean {
    let found = selectedOptions.find((element: any) => {
      return element[keyName] === optionId;
    });
    return found;
  }

  filterChips(event: any, objectControl: any): void {
    event.target.value = '';
  }

  filterChip(event: any, objectControl: any, name: string): void {
    let filterText: string = event.target.value;
    const filterValue = filterText.toString().toLowerCase();
    objectControl.filteredOptions = objectControl.originalList.filter((option: any) => {
      return option && (option[name].toLowerCase().indexOf(filterValue) != -1);
    });

  }

  getBuildingType() {
    this.mcdService
      .postService(this.apiConstant.RevenueReport.getBuildingType, {})
      .subscribe((res: any) => {
        this.buildingTypeData.originalList = res;
        this.buildingTypeData.filteredOptions = res;
      });
  }
  getModuleType() {
    this.mcdService
      .postService(this.apiConstant.RevenueReport.getModuleType, {})
      .subscribe((res: any) => {
        this.moduleNameData.originalList = res;
        this.moduleNameData.filteredOptions = res;
      });
  }

  getBuildingSubType() {
    this.mcdService
      .postService(this.apiConstant.RevenueReport.getBuildingSubType, {
        buildingTypeIdList: this.buildingTypeData.selectedOptions.map(
          (obj: any) => obj.id
        ),
      })
      .subscribe((res: any) => {
        console.log("getBuildingSubType", res);

        this.buildingSubTypeData.originalList = res;
        this.buildingSubTypeData.filteredOptions = res;
      });
  }
  clearForm() {
    // this.searchForm.reset()
    this.searchForm.get('requestId')?.reset()
    this.searchForm.get('riskTypeList')?.reset()
    this.searchForm.get('createdBy')?.reset()
    this.searchForm.get('startDate')?.reset()
    this.searchForm.get('endDate')?.reset()


    this.moduleNameData.selectedOptions = [];
    this.moduleNameData.filteredOptions = this.moduleNameData.originalList;

    this.buildingTypeData.selectedOptions = [];
    this.buildingTypeData.filteredOptions = this.buildingTypeData.originalList;
    this.buildingSubTypeData.selectedOptions = [];
    this.buildingSubTypeData.filteredOptions = this.buildingSubTypeData.originalList;
    this.zoneTypeData.selectedOptions = [];
    this.zoneTypeData.filteredOptions = this.zoneTypeData.originalList;
    this.statusTypeData.selectedOptions = [];
    this.statusTypeData.filteredOptions = this.statusTypeData.originalList;
  }
  getApplicationStatus() {
    this.mcdService
      .getService(this.apiConstant.Search.getApplicationStatus, {})
      .subscribe((res: any) => {
        console.log("getApplicationStatus", res);
        if (res.flag == 200) {
          // this.statusTypeData.filteredOptions = res.data;
          let data = res.data
          // Array of statusId values you want to include
          const includedStatusIds = [8, 16, 28, 100, 126, 80];

          // Filter data array to include only objects with statusId present in includedStatusIds
          const filteredData = data.filter((obj: { statusId: number; }) => includedStatusIds.includes(obj.statusId));

          console.log("filteredData", filteredData);

          const updateDate = filteredData.map((obj: any) => {
            const { statusId, ...rest } = obj
            return { id: statusId, ...rest }
          })
          this.statusTypeData.originalList = updateDate;
          this.statusTypeData.filteredOptions = updateDate;
          // console.log("getApplicationStatus", this.statusTypeData);
          this.statusTypeData.originalList = JSON.parse(JSON.stringify(updateDate));
        }
      });
  }

  getZone() {
    this.mcdService
      .postService(this.apiConstant.RevenueReport.getZoneType, {})
      .subscribe((res: any) => {
        this.zoneTypeData.originalList = res;
        this.zoneTypeData.filteredOptions = res;
      });
  }

  ExportToExcel() {
    // if (!this.dataSource || !this.response[0]?.zoneChargesModel) return;
    this.generateExcel();
  }

  formatString(input: any) {
    if (!input) return 0;
    if (typeof input === 'number') {
      return input;
    }

    const output = input.replace(/([A-Z])/g, ' $1').trim();
    const capitalizedOutput = output.charAt(0).toUpperCase() + output.slice(1);

    return capitalizedOutput;
  }

  moduleNameData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  };

  buildingTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  };

  buildingSubTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  };

  zoneTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  };

  statusTypeData: any = {
    originalList: [],
    selectedOptions: [],
    filteredOptions: [],
  }

  categoryTypeData = [
    { id: 'zonal', name: 'Zonal' },
    { id: 'HQ', name: 'HQ' },
    { id: '', name: 'All' },
  ];
  planTypeData = [
    // { id: 'zonal', name: 'Zonal' },
    // { id: 'HQ', name: 'HQ' },
    { id: '', name: 'Fresh' },
  ];
  riskTypeData = [
    { id: 'high', name: 'High' },
    { id: 'low', name: 'Low' },
    { id: 'veryLow', name: 'Very Low' },
    { id: 'moderate', name: 'Moderate' },
    // { id: '', name: 'All' },
  ];

  finalData: any = {
    moduleIdList: this.moduleNameData.selectedOptions,
    buildingTypeIdList: this.buildingTypeData.selectedOptions,
    buildingSubTypeIdList: this.buildingSubTypeData.selectedOptions,
    zoneIdList: this.zoneTypeData.selectedOptions,
    statusList: this.statusTypeData.selectedOptions,
    // planTypeData: this.planTypeData.selectedOptions,
  };
  async generateExcel() {
    // const result = this.response;
    // // Excel Title, Header, Data
    // const title = 'Revenue Report';
    // // const zones = result.zoneName.split(", ")
    // const header = this.COLUMNS;
    // const data = this.generateData(this.response);

    // // Create workbook and worksheet
    // const workbook = new Workbook();
    // const worksheet = workbook.addWorksheet('Revenue Report');
    // // Add Row and formatting
    // const titleRow = worksheet.addRow([title]);
    // titleRow.font = {
    //   name: 'Corbel',
    //   family: 4,
    //   size: 16,
    //   underline: 'double',
    //   bold: true,
    // };
    // worksheet.addRow([]);
    // const subTitleRow = worksheet.addRow([
    //   'Date',
    //   `From ${result.fromDate} to ${result.toDate}`,
    // ]);
    // const subTitleRow0 = worksheet.addRow([
    //   'Module Name',
    //   result.moduleTypeName,
    // ]);
    // const subTitleRow01 = worksheet.addRow([
    //   'Building Type/s',
    //   result.buildingTypeName,
    // ]);
    // const subTitleRow1 = worksheet.addRow([
    //   'Building Subtype/s',
    //   result.buildingSubTypeName,
    // ]);
    // const subTitleRow3 = worksheet.addRow([
    //   'Zone Name',
    //   result.zoneName,
    // ]);
    // const subTitleRow4 = worksheet.addRow([
    //   'Request Category',
    //   result.requestCategory || "All",
    // ]);
    // worksheet.mergeCells('A1:D2');
    // // Blank Row
    // worksheet.addRow([]);
    // // Add Header Row
    // const headerRow = worksheet.addRow(header);
    // // Cell Style : Fill and Border
    // headerRow.eachCell((cell: any, number: any) => {
    //   cell.fill = {
    //     type: 'pattern',
    //     pattern: 'solid',
    //     fgColor: {
    //       // argb: 'FFFFFF00'
    //     },
    //     bgColor: {
    //       argb: 'FF0000FF',
    //     },
    //   };
    //   cell.border = {
    //     top: {
    //       style: 'thin',
    //     },
    //     left: {
    //       style: 'thin',
    //     },
    //     bottom: {
    //       style: 'thin',
    //     },
    //     right: {
    //       style: 'thin',
    //     },
    //   };
    // });
    // // Add Data and Conditional Formatting
    // data.forEach((d) => {
    //   const row = worksheet.addRow(d);
    // });
    // worksheet.getColumn(3).width = 30;
    // worksheet.getColumn(4).width = 30;
    // worksheet.addRow([]);
    // // Footer Row
    // const footerRow = worksheet.addRow([
    //   'This is as system generated excel sheet.',
    // ]);
    // footerRow.getCell(1).fill = {
    //   type: 'pattern',
    //   pattern: 'solid',
    //   fgColor: {
    //     // argb: 'FFFFFF00'
    //   },
    // };
    // footerRow.getCell(1).border = {
    //   top: {
    //     style: 'thin',
    //   },
    //   left: {
    //     style: 'thin',
    //   },
    //   bottom: {
    //     style: 'thin',
    //   },
    //   right: {
    //     style: 'thin',
    //   },
    // };

    // // Merge Cells
    // worksheet.mergeCells(`A${footerRow.number}:F${footerRow.number}`);

    // // Generate Excel File with given name
    // workbook.xlsx.writeBuffer().then((data: any) => {
    //   const blob = new Blob([data], {
    //     type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    //   });
    //   fs.saveAs(blob, 'RevenueReport.xlsx');
    // });

    // Create a new Excel workbook and worksheet
    const workbook = new Workbook();
    const worksheet: Worksheet = workbook.addWorksheet('Sheet1');

    const headerRow = ['Request Id', 'Zone', ' Building Type', ' Building Subtype', ' Plot Area', 'Status', ' Owner Name','Address', '  Release Date', 'Architect Name', ' A/E/S Licences Number', 'Structure Engineer '];
    worksheet.addRow(headerRow);

    // Add data rows from the JSON data
    this.apiResponseData.forEach((item: any) => {
      //console.log("item", item);
      worksheet.addRow([
        item.requestId,
        item.zone,
        item.buildingTypeName,
        item.buildingSubTypeName,
        item.plotArea,
        item.status,
        item.ownerName,
        item.propertyAddress,
        item.releaseDate,
        item.architectName,
        item.architectId,
        item.structEnggName,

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

  generateData(response: any) {
    const result = response;
    const totalCharges = result;
    const status = Object.keys(result);
    const zones = result?.zoneChargesModel;

    const data = [];

    for (const [index, value] of status.entries()) {
      var row = [];
      row.push(value);
      for (var i = 0; i < result.zoneChargesModel.length; i++) {
        row.push(result.zoneChargesModel[i][value]);
      }
      // row.push(totalCharges[value]);
      data.push(row);
    }
    console.log("generateData", data);
    return data.map((row) => row.map((cell) => this.formatString(cell)));
  }
  sortChange(event: any) {
    // console.log(event);
    this.dataSource = this.dataSource.reverse()
  }
  response: any;
  searchFormSubmit() {
    if (this.searchForm.invalid) return;
    this.dataSource=''
    console.log("createdBy", this.searchForm.value);
    console.log("finalData", this.finalData);
    this.spinerLoader=true
    const FINAL_DATA: any = {
      // loginId: JSON.parse(localStorage.getItem('userData') || "{}")?.userId,
      startDate:
        this.datepipe.transform(
          this.searchForm.get(['startDate'])?.value,
          'dd-MM-yyyy'
        ) || '',
      endDate:
        this.datepipe.transform(
          this.searchForm.get(['endDate'])?.value,
          'dd-MM-yyyy'
        ) || '',
      reqCategoryList: [this.searchForm.get(['reqCategoryList'])?.value],
      requestId: this.searchForm.get('requestId')?.value,
      createdBy: this.searchForm.get('createdBy')?.value,
      // reqCategoryList: [this.searchForm.get(['categoryType'])?.value],

    };
    // console.log("FINAL_DATA", FINAL_DATA);
    // console.log("FINAL_DATA befor:-", FINAL_DATA);

    console.log("[this.searchForm.get(['categoryType'])?.value]", [this.searchForm.get(['reqCategoryList'])?.value]);
    const keys = Object.keys(this.finalData);
    console.log("FINAL_DATA key", keys);

    // console.log('keys', keys);
    for (var i = 0; i < keys.length; i++) {
      FINAL_DATA[keys[i]] = this.finalData[keys[i]].map((obj: any) => obj.id);
      // console.log("FINAL_DATA[keys[i]]", FINAL_DATA[keys[i]]);
    }
    console.log('FINAL_DATA after:-', FINAL_DATA);
    this.mcdService
      .postService(this.apiConstant.planReleaseLists.submitForm, FINAL_DATA)
      .subscribe((res: any) => {
        this.response = res[0].planReleasedListModel;
        this.apiResponseData = this.response;
        console.log(res);
        this.spinerLoader=false;
        if (!this.response) {
          this.dataSource = null;
          this.COLUMNS = null;
        }
        // console.log('FINAL_DATA res--', res[0].planReleasedListModel);
        // const data = this.generateData(this.response);
        // const header = [
        //   'Charges',
        //   ...this.response[0].planReleasedListModel.map((obj: any) => obj.zoneName),
        //   'Total',
        // ];
        // console.log("header", header);


        // this.COLUMNS = header;
        // const newData: any[][] = data.map((row) =>
        //   header.reduce((obj: any, col: any, index: any) => {
        //     obj[col] = row[index];
        //     return obj;
        //   }, {})
        // );
        this.dataSource = this.response;
        setTimeout(() => {
          this.dataSource = new MatTableDataSource(this.dataSource);
          this.dataSource.sort = this.sort;
          this.dataSource.paginator = this.paginator;
        }, 100);
        // this.dataSource=this.paginator;
        console.log('this.dataSource', this.dataSource);
      },error=>{
        this.error=error
        console.log(error);
        
      }
      );
  }


  response1: any = [
    {
      moduleTypeName: 'All',
      zoneId: null,
      zoneName: 'All',
      buildingTypeName: 'All',
      buildingSubTypeName: 'All',
      requestCategory: 'All',
      fromDate: '10-11-2022',
      toDate: '28-06-2023',
      zoneChargesModel: null,
      zoneChargesModel1: [
        {
          zoneName: 'Central',
          zoneId: '10003',
          permitFee: 209290,
          saralPlanFee: 3165000,
          cessCharge: 115222,
          levy: 216451,
          additionalLevy: 5920161,
          bettermentCharge: 72151,
          stackingCharge: 95000,
          wasteCharge: 550819.76,
          compensatoryAndRegulatoryCharge: 1000,
          plinthFee: 5000,
          adminITCharges: 36000,
          conversionCharge: 203,
          parkingCharge: 202,
          developmentCharge: 14400,
          revalidationCharges: null,
          compoundingCharge: null,
          preOccupancyCharge: null,
          djbWaterInfrastructureCharges: 101,
          djbSewerInfrastructureCharges: 0,
          interestCharges: 41841,
          infrastructureUpgradationCharges: 150,
          externalDevelopmentCharges: 200,
          otherCharge: 0,
          otherCharges1: 190,
          otherCharges2: 80,
          otherChargesNocAgency1: 0,
          otherChargesNocAgency2: 0,
          totalAmount: 10443461.76,
        },
        {
          zoneName: 'City S.P.',
          zoneId: '10002',
          permitFee: 42724.66,
          saralPlanFee: null,
          cessCharge: 10001,
          levy: 54001,
          additionalLevy: 1,
          bettermentCharge: 18001,
          stackingCharge: 20101,
          wasteCharge: 29186.2,
          compensatoryAndRegulatoryCharge: 153447.4,
          plinthFee: 1000,
          adminITCharges: 20000,
          conversionCharge: 1,
          parkingCharge: 1,
          developmentCharge: 1,
          revalidationCharges: null,
          compoundingCharge: null,
          preOccupancyCharge: null,
          djbWaterInfrastructureCharges: 1,
          djbSewerInfrastructureCharges: 1,
          interestCharges: 1,
          infrastructureUpgradationCharges: 1,
          externalDevelopmentCharges: 1,
          otherCharge: 0,
          otherCharges1: 1,
          otherCharges2: 1,
          otherChargesNocAgency1: 1,
          otherChargesNocAgency2: 1,
          totalAmount: 348475.26,
        },
        {
          zoneName: 'Karol Bagh',
          zoneId: '10005',
          permitFee: null,
          saralPlanFee: 250000,
          cessCharge: 90909090,
          levy: null,
          additionalLevy: null,
          bettermentCharge: null,
          stackingCharge: null,
          wasteCharge: 36300,
          compensatoryAndRegulatoryCharge: 25574.4,
          plinthFee: 500,
          adminITCharges: 2000,
          conversionCharge: null,
          parkingCharge: null,
          developmentCharge: 5000,
          revalidationCharges: null,
          compoundingCharge: null,
          preOccupancyCharge: null,
          djbWaterInfrastructureCharges: null,
          djbSewerInfrastructureCharges: null,
          interestCharges: 22200,
          infrastructureUpgradationCharges: null,
          externalDevelopmentCharges: null,
          otherCharge: null,
          otherCharges1: 0,
          otherCharges2: 0,
          otherChargesNocAgency1: 0,
          otherChargesNocAgency2: 0,
          totalAmount: 91599139.66,
        },
        {
          zoneName: 'Narela',
          zoneId: '10011',
          permitFee: null,
          saralPlanFee: 500000,
          cessCharge: 10000,
          levy: null,
          additionalLevy: null,
          bettermentCharge: null,
          stackingCharge: null,
          wasteCharge: 1932466.8,
          compensatoryAndRegulatoryCharge: 123840,
          plinthFee: 500,
          adminITCharges: 2000,
          conversionCharge: null,
          parkingCharge: null,
          developmentCharge: 0,
          revalidationCharges: null,
          compoundingCharge: null,
          preOccupancyCharge: null,
          djbWaterInfrastructureCharges: null,
          djbSewerInfrastructureCharges: null,
          interestCharges: 0,
          infrastructureUpgradationCharges: null,
          externalDevelopmentCharges: null,
          otherCharge: null,
          otherCharges1: 0,
          otherCharges2: 0,
          otherChargesNocAgency1: 0,
          otherChargesNocAgency2: 0,
          totalAmount: 94167946.46,
        },
        {
          zoneName: 'South',
          zoneId: '10004',
          permitFee: 51066,
          saralPlanFee: 500000,
          cessCharge: 1026000,
          levy: 64800,
          additionalLevy: 5008528,
          bettermentCharge: 21600,
          stackingCharge: 135380,
          wasteCharge: 385331.76,
          compensatoryAndRegulatoryCharge: 0,
          plinthFee: 1500,
          adminITCharges: 14000,
          conversionCharge: null,
          parkingCharge: null,
          developmentCharge: 10000,
          revalidationCharges: null,
          compoundingCharge: null,
          preOccupancyCharge: null,
          djbWaterInfrastructureCharges: null,
          djbSewerInfrastructureCharges: null,
          interestCharges: 44400,
          infrastructureUpgradationCharges: 0,
          externalDevelopmentCharges: 0,
          otherCharge: null,
          otherCharges1: 0,
          otherCharges2: 0,
          otherChargesNocAgency1: 0,
          otherChargesNocAgency2: 0,
          totalAmount: 7262605.76,
        },
      ],
      totalCharges: [
        {
          permitFee: 303080.66,
          saralPlanFee: 500000,
          cessCharge: 1026000,
          levy: 335252,
          additionalLevy: 10928690,
          bettermentCharge: 21600,
          stackingCharge: 135380,
          wasteCharge: 385331.76,
          compensatoryAndRegulatoryCharge: 0,
          plinthFee: 1500,
          adminITCharges: 14000,
          conversionCharge: 1,
          parkingCharge: 1,
          developmentCharge: 10000,
          revalidationCharges: 0,
          compoundingCharge: 0,
          preOccupancyCharge: 0,
          djbWaterInfrastructureCharges: 1,
          djbSewerInfrastructureCharges: 1,
          interestCharges: 44400,
          infrastructureUpgradationCharges: 0,
          externalDevelopmentCharges: 0,
          otherCharge: 0,
          otherCharges1: 0,
          otherCharges2: 0,
          otherChargesNocAgency1: 0,
          otherChargesNocAgency2: 0,
          totalAmount: 13705238.42,
        },
      ],
    },
  ];

  openPopup(data:any) {
    if (this.dialog) {
      let confirmDialog: any = this.dialog.open(PlanReleasePopupComponent, {
        width: "73%",
        data: {
          id: "view-status",
          title: "Status Registration",
          responseData: data
        }
      });
      confirmDialog.afterClosed().subscribe((result: any) => {
        console.log(result);
      });
    } else {
      console.error("this.dialog is undefined");
    }
  }
}
