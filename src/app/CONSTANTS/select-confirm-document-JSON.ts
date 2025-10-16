export const SCD = [{
  "name": "cess",
  "value": "",

  "saralTermsConditionId": 100,

  "appType": "New",
  "type": "input",
  "description": "CESS",
  "fileDownload": "",
  "displayOrder": 1,
  "isDeleted": "R",
  "masterType": "C",
  "subType": "Labour Department",
  "mandatory": "Y",
  "formTemplateUid": null,
  "moduleTypeId": 1,
  "note": {
    "note1": "Note - Cess should be minimum 10000 Rs.",
    "note2": "The above note should be coming below cess.",
  },
  "validators": {
    "required": true,
    "min": 10000,
    "pattern": ""
  },
  "errorText": "Value must be greater than 10000 and upto only 3 decimal places"
},
{
  "name": "affidavits",
  "value": "",

  "saralTermsConditionId": 101,

  "appType": "New",
  "type": "file",
  "description": "FORM-A-7 (Chapter 2, Para 2.12.9) Indemnity bond for Basement (To be submitted by Owner)",
  "fileDownload": "assets/docs/saral/Indemnity bond for Basement-SARAL.do.docx",
  "fileName": "Indemnity bond for Basement-SARAL.do.docx",
  "displayOrder": 2,
  "isDeleted": "R",
  "masterType": "C",
  "subType": "Affidavits",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 1,
  "validators": {
    "required": true,
  },
  "errorText": "",
},
{
  "name": "undertaking",
  "value": "",

  "saralTermsConditionId": 102,

  "appType": "New",
  "type": "file",
  "description": "Saral Form I",
  "fileDownload": "assets/docs/saral/Saral Intimation for Start of Construction.do.docx",
  "fileName": "Saral Intimation for Start of Construction.do.docx",
  "displayOrder": 3,
  "isDeleted": "R",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 1,
  "validators": {
    "required": true,
  },
  "errorText": "",


},
{
  "name": "sanctionPlan",
  "value": "",

  "saralTermsConditionId": 103,

  "type": "file",
  "appType": "New",
  "description": "Copy of Previous Sanction Plan (If any)",
  "displayOrder": 4,
  "isDeleted": "R",
  "masterType": "C",
  "subType": "Details of Existing Structure",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 1,
  "validators": {},
  "errorText": ""

},
{
  "name": "certificateLetter",
  "value": "",

  "saralTermsConditionId": 104,

  "appType": "New",
  "description": "Copy of Occupancy Certificate Letter/ Regularization Letter (If any)",
  "type": "file",
  "displayOrder": 5,
  "isDeleted": "R",
  "masterType": "C",
  "subType": "Details of Existing Structure",
  "mandatory": "N",
  "formTemplateUid": "",
  "moduleTypeId": 1,
  "validators": {},
  "errorText": ""

}
]

export const DUMMY_DATA = {
  "architectConfirmation": "N",
  "architectRemark": "Document uuid",
  "createdBy": "",
  "updatedBy": "",
  "deptConfirmation": "N",
  "deptRemark": "",
  "estimationCost": "",
  "estimationCostMod": "",
  "estimationCostDeviation": "",
  "otherDocumentDescription": "",
  "obpTermsAndConditionsId": "0",
  "docType": "New",
  "subType": "",
  "docContentType": "",
  "docName": "",
  "docFileName": "",
  "docByteStream": "",
  "displayOrder": 0
}

export const UT500 = [{
  "name": "cess",
  "value": "",
  "type": "input",
  "obpTermsAndConditionsId": 30000,
  "appType": "New",
  "description": "Cess",
  "displayOrder": 1,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Labour Department",
  "mandatory": "Y",
  "formTemplateUid": null,
  "moduleTypeId": 3,
  "validators": {
    "required": true,
    "min": 10000,
    "pattern": ""
  },
  "note": {
    "note1": "Note - Cess should be minimum 10000 Rs.",
    "note2": "The above note should be coming below cess.",
  },
  "errorText": "Value must be greater than 10000 and upto only 3 decimal places"

},
{
  "name": "constructionCost",
  "value": "",
  "type": "file",
  "obpTermsAndConditionsId": 30001,

  "appType": "New",
  "description": "Estimated cost of construction for calculation of labour cess charges",
  "fileDownload": "assets/docs/saral/CalculationiSheet_LabourCess(No DS).docx",
  "fileName": "CalculationiSheet_LabourCess(No DS).docx",
  "displayOrder": 2,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Labour Department",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": "Value must be greater than 10000 and upto only 3 decimal places"

},
{
  "name": "undertaking",
  "value": "",
  "type": "file",
  "obpTermsAndConditionsId": 30002,

  "appType": "New",
  "description": "Common application form",
  "fileDownload": "assets/docs/saral/COMMON APPLICATION FORM(DS - Owner).docx",
  "fileName": "COMMON APPLICATION FORM(DS - Owner).docx",
  "displayOrder": 3,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": "",


},
{
  "name": "eUndertaking",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30003,

  "appType": "New",
  "description": "E-Undertaking",
  "fileDownload": "assets/docs/saral/E-undertaking(DS-Owner).docx",
  "fileName": "E-undertaking(DS-Owner).docx",
  "displayOrder": 4,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "certificateSafety",
  "value": "",
  "type": "file",
  "obpTermsAndConditionsId": 30004,

  "appType": "New",
  "description": "Certificate of Structural Safety",
  "fileDownload": "assets/docs/saral/Certificate of Stuctural safety (DS).docx",
  "fileName": "Certificate of Stuctural safety (DS).docx",
  "displayOrder": 5,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "certificateSupervision",
  "value": "",
  "type": "file",
  "obpTermsAndConditionsId": 30005,

  "appType": "New",
  "description": "Certificate for supervision, no nuisance and debris removal",
  "fileDownload": "assets/docs/saral/CERTIFICATE SUPERVISION NO NUISANCE AND DEBRIS REMOVAL.docx",
  "fileName": "CERTIFICATE SUPERVISION NO NUISANCE AND DEBRIS REMOVAL.docx",
  "displayOrder": 6,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "basement",
  "value": "",
  "type": "file",


  "obpTermsAndConditionsId": 30006,

  "appType": "New",
  "description": "Indemnity for basement",
  "fileDownload": "assets/docs/saral/INDEMNITY FOR BASEMENT (DS).docx",
  "fileName": "INDEMNITY FOR BASEMENT (DS).docx",
  "displayOrder": 7,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "printLayout",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30007,

  "appType": "New",
  "description": "Part layout of area showing the property in question, surrounding and rows digitally signed by Architect and owner",
  "displayOrder": 8,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "perviousPlan",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30008,

  "appType": "New",
  "description": "Copy of Previous Sanction Plan (If any)",
  "displayOrder": 9,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Details of Existing Structure",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 3,
  "validators": {},
  "errorText": ""
},
{
  "name": "copyOccupancy",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30009,

  "appType": "New",
  "description": "Copy of Occupancy Certificate (If any)",
  "displayOrder": 10,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Details of Existing Structure",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 3,
  "validators": {},
  "errorText": ""

},
{
  "name": "certificateProfessionals",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30010,

  "appType": "New",
  "description": "Certificate of appointment of professionals",
  "fileDownload": "assets/docs/saral/CERTIFICATE OF APPOINTMENT OF PROFESSIONALS.docx",
  "fileName": "CERTIFICATE OF APPOINTMENT OF PROFESSIONALS.docx",
  "displayOrder": 11,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "supervisor",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30011,

  "appType": "New",
  "description": "Supervisor",
  "fileDownload": "assets/docs/saral/SUPERVISOR(ds-Supervirior).docx",
  "fileName": "SUPERVISOR(ds-Supervirior).docx",
  "displayOrder": 12,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""

},
{
  "name": "structuralEngineer",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30012,

  "appType": "New",
  "description": "Structural engineer",
  "fileDownload": "assets/docs/saral/STRUCTURAL ENGINEER (SE DS).docx",
  "fileName": "STRUCTURAL ENGINEER (SE DS).docx",
  "displayOrder": 13,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "greenFeature",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30013,

  "appType": "New",
  "description": "Green building feature",
  "fileDownload": "assets/docs/saral/GREEN BUILDING FEATURES(DS).docx",
  "fileName": "GREEN BUILDING FEATURES(DS).docx",
  "displayOrder": 14,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 3,
  "validators": {
    "required": true,
  },
  "errorText": ""
}
]

export const SSVC = [{
  "name": "cess",
  "value": "",
  "type": "input",
  "obpTermsAndConditionsId": 30015,

  "appType": "New",
  "description": "Cess",
  "displayOrder": 1,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Labour Department",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 4,
  "note": {
    "note1": "Note - Cess should be minimum 10000 Rs.",
    "note2": "The above note should be coming below cess.",
  },
  "validators": {
    "required": true,
    "min": 10000
  },
  "errorText": ""
},
{
  "name": "estimatedCost",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30016,

  "appType": "New",
  "description": "Estimated cost of construction for calculation of labour cess charges",
  "fileDownload": "assets/docs/saral/CalculationiSheet_LabourCess(No DS).docx",
  "fileName": "CalculationiSheet_LabourCess(No DS).docx",
  "displayOrder": 2,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Labour Department",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "caf",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30017,

  "appType": "New",
  "description": "Common application form",
  "fileDownload": "assets/docs/saral/COMMON APPLICATION FORM(DS - Owner).docx",
  "fileName": "COMMON APPLICATION FORM(DS - Owner).docx",
  "displayOrder": 3,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "eUndertaking",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30018,

  "appType": "New",
  "description": "E-Undertaking",
  "fileDownload": "assets/docs/saral/E-undertaking(DS-Owner).docx",
  "fileName": "E-undertaking(DS-Owner).docx",
  "displayOrder": 4,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "certificateSafety",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30019,

  "appType": "New",
  "description": "Certificate of Structural Safety",
  "fileDownload": "assets/docs/saral/Certificate of Stuctural safety (DS).docx",
  "fileName": "Certificate of Stuctural safety (DS).docx",
  "displayOrder": 5,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatorCERTIFICATE y": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "certificateSupervision",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30020,

  "appType": "New",
  "description": "Certificate for supervision, no nuisance and debris removal",
  "fileDownload": "assets/docs/saral/CERTIFICATE SUPERVISION NO NUISANCE AND DEBRIS REMOVAL.docx",
  "fileName": "CERTIFICATE SUPERVISION NO NUISANCE AND DEBRIS REMOVAL.docx",
  "displayOrder": 6,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "indemnityBasement",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30021,

  "appType": "New",
  "description": "Indemnity for basement",
  "fileDownload": "assets/docs/saral/INDEMNITY FOR BASEMENT (DS).docx",
  "fileName": "INDEMNITY FOR BASEMENT (DS).docx",
  "displayOrder": 7,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "partLayout",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30022,

  "appType": "New",
  "description": "Part layout of area showing the property in question, surrounding and rows digitally signed by Architect and owner",
  "displayOrder": 8,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "previousPlan",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30023,

  "appType": "New",
  "description": "Copy of Previous Sanction Plan (If any)",
  "displayOrder": 9,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Details of Existing Structure",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 4,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "copyOccupancy",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30024,

  "appType": "New",
  "description": "Copy of Occupancy Certificate (If any)",
  "displayOrder": 10,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Details of Existing Structure",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 4,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "CertificateAppointment",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30025,

  "appType": "New",
  "description": "Certificate of appointment of professionals",
  "fileDownload": "assets/docs/saral/CERTIFICATE OF APPOINTMENT OF PROFESSIONALS.docx",
  "fileName": "CERTIFICATE OF APPOINTMENT OF PROFESSIONALS.docx",
  "displayOrder": 11,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "supervisor",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30026,

  "appType": "New",
  "description": "Supervisor",
  "fileDownload": "assets/docs/saral/SUPERVISOR(ds-Supervirior).docx",
  "fileName": "SUPERVISOR(ds-Supervirior).docx",
  "displayOrder": 12,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "structuralEngineer",
  "value": "",
  "type": "file",
  "obpTermsAndConditionsId": 30027,

  "appType": "New",
  "description": "Structural engineer",
  "fileDownload": "assets/docs/saral/STRUCTURAL ENGINEER (SE DS).docx",
  "fileName": "STRUCTURAL ENGINEER (SE DS).docx",
  "displayOrder": 13,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "GreenBuilding",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30028,

  "appType": "New",
  "description": "Green building feature",
  "fileDownload": "assets/docs/saral/GREEN BUILDING FEATURES(DS).docx",
  "fileName": "GREEN BUILDING FEATURES(DS).docx",
  "displayOrder": 14,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 4,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "environmentalReport",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30029,

  "appType": "New",
  "description": "Environmental report",
  "displayOrder": 15,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Other Reports (if exist)",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 4,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "soilTesting",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30030,

  "appType": "New",
  "description": "Soil testing report",
  "displayOrder": 16,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Other Reports (if exist)",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 4,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "controller",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30031,

  "appType": "New",
  "description": "Controller of explosive NOC",
  "displayOrder": 17,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Other Reports (if exist)",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 4,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "professionalIndemnity",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30032,

  "appType": "New",
  "description": "Professional Indemnity Liability Insurance",
  "displayOrder": 18,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Other Reports (if exist)",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 4,
  "validators": {
    "required": false,
  },
  "errorText": ""
}
]

export const COMPLETION = [
  {
    "name": "cess",
    "value": "",
    "type": "input",
    "obpTermsAndConditionsId": 30042,

    "appType": "New",
    "description": "Cess",
    "displayOrder": 1,
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Labour Department",
    "mandatory": "Y",
    "formTemplateUid": "",
    "moduleTypeId": 9,
    "note": {
      "note1": "Note - Cess should be minimum 10000 Rs.",
      "note2": "The above note should be coming below cess.",
    },
    "validators": {
      "required": true,
      "min": 10000
    },
    "errorText": ""
  },
  {
    "name": "estimatedCost",
    "value": "",
    "type": "file",

    "obpTermsAndConditionsId": 30043,

    "appType": "New",
    "description": "Estimated cost of construction for calculation of labour cess charges",
    "fileDownload": "assets/docs/saral/CalculationiSheet_LabourCess(No DS).docx",
    "fileName": "CalculationiSheet_LabourCess(No DS).docx",
    "displayOrder": 2,
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Labour Department",
    "mandatory": "Y",
    "formTemplateUid": "123",
    "moduleTypeId": 9,
    "validators": {
      "required": true,
    },
    "errorText": ""
  },
  
  {
    "name": "intimationOfCompletion",
    "value": "",
    "type": "file",

    "obpTermsAndConditionsId": 30044,

    "appType": "New",
    "description": "Intimation of completion",
    "fileDownload": "assets/docs/saral/COMMON APPLICATION FORM(DS - Owner).docx",
    "fileName": "intimationOfCompletion.docx",
    "displayOrder": 3,
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Undertakings",
    "mandatory": "Y",
    "formTemplateUid": "123",
    "moduleTypeId": 9,
    "validators": {
      "required": true,
    },
    "errorText": ""
  },
  {
    "name": "extensionOfTime",
    "value": "",
    "type": "file",

    "obpTermsAndConditionsId": 30045,

    "appType": "New",
    "description": "Extension of time",
    "fileDownload": "",
    "fileName": "",
    "displayOrder": 4,
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Undertakings",
    "mandatory": "Y",
    "formTemplateUid": "",
    "moduleTypeId": 9,
    "validators": {
      "required": false,
    },
    "errorText": ""
  },
  {
    "name": "nocFromLessor",
    "value": "",
    "type": "file",

    "obpTermsAndConditionsId": 30046,

    "appType": "New",
    "description": "NOC from lessor",
    "fileDownload": "",
    "fileName": "",
    "displayOrder": 5,
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Undertakings",
    "mandatory": "Y",
    "formTemplateUid": "",
    "moduleTypeId": 9,
    "validators": {
      "required": false,
    },
    "errorText": ""
  },
  {
    "name": "stuctureStablity",
    "value": "",
    "type": "file",

    "obpTermsAndConditionsId": 30047,

    "appType": "New",
    "description": "Structure Stability certificate",
    "fileDownload": "",
    "fileName": "",
    "displayOrder": 6,
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Undertakings",
    "mandatory": "Y",
    "formTemplateUid": "",
    "moduleTypeId": 9,
    "validators": {
      "required": true,
    },
    "errorText": ""
  },
  {
    "name": "professionalIndemnity",
    "value": "",
    "type": "file",

    "obpTermsAndConditionsId": 30048,

    "appType": "New",
    "description": "Professional indemnity insurances",
    "fileDownload": "",
    "fileName": "",
    "displayOrder": 7,
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Undertakings",
    "mandatory": "Y",
    "formTemplateUid": "",
    "moduleTypeId": 9,
    "validators": {
      "required": false,
    },
    "errorText": ""
  },
  
]

export const REVISED = [
  {
    "name": "cess",
    "value": "",
    "displayOrder": 1,
    "type": "input",
    "fileDownload": "",
    "obpTermsAndConditionsId": 30033,
    "appFormType": "1",
    "appType": "New",
    "description": "Revised Cess",
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Labour Department",
    "mandatory": "Y",
    "formTemplateUid": "",
    "moduleTypeId": 8,
    "validators": {
      "required": true,
      "min": 10000,
      "pattern": ""
    },
    "errorText": "Cess is required."
  },
  {
    "name": "estimatedCost",
    "obpTermsAndConditionsId": 30034,
    "type": "file",
    "value": "",
    "appFormType": "1",
    "displayOrder": 2,

    "appType": "New",
    "description": "Estimated cost of construction for calculation of labour cess charges",
    "isDeleted": "N",
    "masterType": "C",
    "subType": "Labour Department",
    "mandatory": "Y",
    "formTemplateUid": "",
    "moduleTypeId": 8,
    "validators": {
      "required": true,
    },
    "errorText": "Estimated cost is required."
  }
]

export const REJECTIONREAPPLY = [{
  "name": "cess",
  "value": "",
  "type": "input",
  "obpTermsAndConditionsId": 30015,

  "appType": "New",
  "description": "Cess",
  "displayOrder": 1,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Labour Department",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 10,
  "note": {
    "note1": "Note - Cess should be minimum 10000 Rs.",
    "note2": "The above note should be coming below cess.",
  },
  "validators": {
    "required": true,
    "min": 10000
  },
  "errorText": ""
},
{
  "name": "estimatedCost",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30016,

  "appType": "New",
  "description": "Estimated cost of construction for calculation of labour cess charges",
  "fileDownload": "assets/docs/saral/CalculationiSheet_LabourCess(No DS).docx",
  "fileName": "CalculationiSheet_LabourCess(No DS).docx",
  "displayOrder": 2,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Labour Department",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "caf",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30017,

  "appType": "New",
  "description": "Common application form",
  "fileDownload": "assets/docs/saral/COMMON APPLICATION FORM(DS - Owner).docx",
  "fileName": "COMMON APPLICATION FORM(DS - Owner).docx",
  "displayOrder": 3,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "eUndertaking",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30018,

  "appType": "New",
  "description": "E-Undertaking",
  "fileDownload": "assets/docs/saral/E-undertaking(DS-Owner).docx",
  "fileName": "E-undertaking(DS-Owner).docx",
  "displayOrder": 4,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "certificateSafety",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30019,

  "appType": "New",
  "description": "Certificate of Structural Safety",
  "fileDownload": "assets/docs/saral/Certificate of Stuctural safety (DS).docx",
  "fileName": "Certificate of Stuctural safety (DS).docx",
  "displayOrder": 5,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatorCERTIFICATE y": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "certificateSupervision",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30020,

  "appType": "New",
  "description": "Certificate for supervision, no nuisance and debris removal",
  "fileDownload": "assets/docs/saral/CERTIFICATE SUPERVISION NO NUISANCE AND DEBRIS REMOVAL.docx",
  "fileName": "CERTIFICATE SUPERVISION NO NUISANCE AND DEBRIS REMOVAL.docx",
  "displayOrder": 6,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "indemnityBasement",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30021,

  "appType": "New",
  "description": "Indemnity for basement",
  "fileDownload": "assets/docs/saral/INDEMNITY FOR BASEMENT (DS).docx",
  "fileName": "INDEMNITY FOR BASEMENT (DS).docx",
  "displayOrder": 7,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "partLayout",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30022,

  "appType": "New",
  "description": "Part layout of area showing the property in question, surrounding and rows digitally signed by Architect and owner",
  "displayOrder": 8,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Undertakings",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "previousPlan",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30023,

  "appType": "New",
  "description": "Copy of Previous Sanction Plan (If any)",
  "displayOrder": 9,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Details of Existing Structure",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 10,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "copyOccupancy",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30024,

  "appType": "New",
  "description": "Copy of Occupancy Certificate (If any)",
  "displayOrder": 10,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Details of Existing Structure",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 10,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "CertificateAppointment",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30025,

  "appType": "New",
  "description": "Certificate of appointment of professionals",
  "fileDownload": "assets/docs/saral/CERTIFICATE OF APPOINTMENT OF PROFESSIONALS.docx",
  "fileName": "CERTIFICATE OF APPOINTMENT OF PROFESSIONALS.docx",
  "displayOrder": 11,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "supervisor",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30026,

  "appType": "New",
  "description": "Supervisor",
  "fileDownload": "assets/docs/saral/SUPERVISOR(ds-Supervirior).docx",
  "fileName": "SUPERVISOR(ds-Supervirior).docx",
  "displayOrder": 12,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "structuralEngineer",
  "value": "",
  "type": "file",
  "obpTermsAndConditionsId": 30027,

  "appType": "New",
  "description": "Structural engineer",
  "fileDownload": "assets/docs/saral/STRUCTURAL ENGINEER (SE DS).docx",
  "fileName": "STRUCTURAL ENGINEER (SE DS).docx",
  "displayOrder": 13,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "GreenBuilding",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30028,

  "appType": "New",
  "description": "Green building feature",
  "fileDownload": "assets/docs/saral/GREEN BUILDING FEATURES(DS).docx",
  "fileName": "GREEN BUILDING FEATURES(DS).docx",
  "displayOrder": 14,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Professional",
  "mandatory": "Y",
  "formTemplateUid": "123",
  "moduleTypeId": 10,
  "validators": {
    "required": true,
  },
  "errorText": ""
},
{
  "name": "environmentalReport",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30029,

  "appType": "New",
  "description": "Environmental report",
  "displayOrder": 15,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Other Reports (if exist)",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 10,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "soilTesting",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30030,

  "appType": "New",
  "description": "Soil testing report",
  "displayOrder": 16,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Other Reports (if exist)",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 10,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "controller",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30031,

  "appType": "New",
  "description": "Controller of explosive NOC",
  "displayOrder": 17,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Other Reports (if exist)",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 10,
  "validators": {
    "required": false,
  },
  "errorText": ""
},
{
  "name": "professionalIndemnity",
  "value": "",
  "type": "file",

  "obpTermsAndConditionsId": 30032,

  "appType": "New",
  "description": "Professional Indemnity Liability Insurance",
  "displayOrder": 18,
  "isDeleted": "N",
  "masterType": "C",
  "subType": "Other Reports (if exist)",
  "mandatory": "Y",
  "formTemplateUid": "",
  "moduleTypeId": 10,
  "validators": {
    "required": false,
  },
  "errorText": ""
}
]

