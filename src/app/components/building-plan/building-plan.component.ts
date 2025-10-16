import { Component } from '@angular/core';

// INTERFACES FOR TYPE SAFETY
interface FloorData {
  sNo: number; floor: string; areaSanctioned: string; newlyConstructedArea: string; differenceArea: string;
}
interface Supervisor {
  type: string; role?: string; regValidMonth?: string; regValidYear?: string; licenseNo: string; name: string; mobile: string; email: string;
}
interface OwnershipDocument {
  type: string;
}
interface BuildingDetails {
  proposedHeight: string; mechVentilation: string; setbackBenefit: string; farBenefit: string; dateOfCompletion: string;
}
interface CompletionDocument {
  type: string; fileName: string;
}

interface DrawingDocument {
  type: string;
  fileName: string;
}

@Component({
  selector: 'app-building-plan',
  templateUrl: './building-plan.component.html',
  styleUrls: ['./building-plan.component.scss'],
})
export class BuildingPlanComponent {

  // --- DATA FOR FLOOR WISE TABLES ---
  floorDataDisplayedColumns: string[] = ['sNo', 'floor', 'areaSanctioned', 'newlyConstructedArea', 'differenceArea'];
  floorData: FloorData[] = [
    { sNo: 1, floor: 'Basement 1', areaSanctioned: '965.054', newlyConstructedArea: '965.054', differenceArea: '0.000' },
    { sNo: 2, floor: 'Stilt', areaSanctioned: '323.322', newlyConstructedArea: '323.906', differenceArea: '0.584' },
    { sNo: 3, floor: 'Ground Floor', areaSanctioned: '815.875', newlyConstructedArea: '816.459', differenceArea: '0.584' },
    { sNo: 4, floor: 'Floor 1', areaSanctioned: '815.875', newlyConstructedArea: '816.459', differenceArea: '0.584' },
    { sNo: 5, floor: 'Floor 2', areaSanctioned: '815.875', newlyConstructedArea: '816.459', differenceArea: '0.584' },
    { sNo: 6, floor: 'Floor 3', areaSanctioned: '815.875', newlyConstructedArea: '816.459', differenceArea: '0.584' },
  ];

  // --- DATA FOR SUPERVISION SECTION ---
  supervisors: Supervisor[] = [
    { type: 'Engineer or Supervisor', role: 'Plumber', regValidMonth: 'December', regValidYear: '2022', licenseNo: 'E/00081', name: 'UMESH CHAND SHARMA', mobile: '9810315228', email: 'GULZAR_ARCH@YAHOO.CO.IN' },
    { type: 'Structural Engineer', licenseNo: 'se/0637', name: 'RAVINDER KUMAR', mobile: '9990786108', email: 'sandeep.udc@gmail.com' }
  ];

  // --- DATA FOR OWNERSHIP DOCUMENTS TABLE ---
  documentsDisplayedColumns: string[] = ['documentType', 'view'];
  ownershipDocuments: OwnershipDocument[] = [
    { type: 'Sale Deed' }, { type: 'Other-P. D. SAHNI DEATH CERTIFICATE' }, { type: 'Relinquishment Deed' }, { type: 'Other-RAJINDER PAL SAWHNEY DEATH CERTIFICATE' }, { type: 'Other-PARTITION DEED' }, { type: 'Other-SITE PLAN' }, { type: 'Other-YASH PAL SAHNI DEATH CERTIFICATE' }, { type: 'GPA/SPA' }, { type: 'Other-KAMLA SAHNI DEATH CERTIFICATE' }, { type: 'Other-RELEASE DEED 1' }, { type: 'Other-OWNERSHIP TREE' }, { type: 'Other Ownership Document' }
  ];

  // --- DATA FOR BUILDING DETAILS SECTION ---
  buildingDetails: BuildingDetails = {
    proposedHeight: '14.850 Meters', mechVentilation: 'YES', setbackBenefit: 'NO', farBenefit: 'NO', dateOfCompletion: '29/05/2024',
  };

  // --- DATA FOR COMPLETION DOCUMENTS TABLE ---
  completionDocsDisplayedColumns: string[] = ['type', 'fileName', 'view'];
  completionDocuments: CompletionDocument[] = [
    { type: 'Structural Stability', fileName: 'Structural Safety.pdf' }, { type: 'Plan Photo', fileName: 'Side Photo.pdf' }, { type: 'Rear Photo', fileName: 'Rear Photo.pdf' }, { type: 'Front Photo', fileName: 'Front Photo.pdf' }, { type: 'Completion Layout', fileName: '10098554_1_D_5_Part_Lay_Out_Plan.dwg' }, { type: 'Completion DWG', fileName: '10098554_1_D_5_Rajouri_Garden_Completion_1.dwg' },
  ];
  // ---DATA FOR DRAWING DOCUMENTS TABLE --- 
  drawingDocsDisplayedColumns: string[] = ['type', 'fileName', 'view'];
  drawingDocuments: DrawingDocument[] = [
    { type: 'OBP_FILETYPE_FOLDER_52_PDF', fileName: '10098554_13_ByeLawReport_CC.pdf' },
    { type: 'OBP_RULEENGINE_52_PDF', fileName: '10098554_13_Department_A0_Scale100-4_CC.pdf' },
    { type: 'Other Document(Compounding Fee)', fileName: 'Compounding Fee.pdf' },
    { type: 'Building Plan', fileName: '10098554_13_D_5_Rajouri_Garden_Completion_01.dwg' },
    { type: 'BuildingPhoto', fileName: 'PHOTO & SET BACK DETAIL.pdf' },
    { type: 'Appendix C1', fileName: 'C-1 001.jpg' },
    { type: 'Structural Engg Certificate', fileName: 'SE-0254 2022.jpg' },
    { type: 'Other Document(SOIL TEST REPORT)', fileName: 'SOIL TEST REPORT.pdf' },
    { type: '8(OWNERSHIP TREE)', fileName: 'OWNERSHIP TREE FINAL.pdf' },
    { type: '8(RELEASE DEED 3)', fileName: '36 NO. RELEASE DEED.pdf' },
    { type: '8(SITE PLAN)', fileName: '20 NO. SITE PLAN 001.jpg' },
    { type: '8(P. D. SAHNI DEATH CERTIFICATE )', fileName: '5 . NO P. D. SAHNI DEATH CERTIFICATE 001.jpg' },
  ];


}