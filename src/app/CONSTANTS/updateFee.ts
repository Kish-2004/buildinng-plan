export const updateFeeJSON = [
    {
        value: 100,
        title: "Building Permit Fee",
        formName: "permitFee",
        displayOrder: 1,
        type: 'number',
        validators: {
            required: false,
            pattern: ""
        },
    },
    {
        value: 100,
        title: "Stacking Charge",
        formName: "stackingChargeMcd",
        displayOrder: 2,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Levy Charges",
        formName: "levyMcd",
        displayOrder: 4,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Betterment Charge",
        formName: "bettermentChargeMcd",
        displayOrder: 3,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Add. Levy Charges",
        formName: "additionalLevyMcd",
        displayOrder: 5,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },

    {
        value: 100,

        title: "C & D waste charge",
        formName: "wasteChargeMcd",
        displayOrder: 7,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,
        title: "Labour Cess Charges ",
        formName: "cessChargeMcd",
        displayOrder: 6,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Admin/IT Charge",
        formName: "adminITCharges",
        displayOrder: 10,
        type: 'number',
        validators: {
            required: false,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Compensatory/Regulatory Charge",
        formName: "compensatoryAndRegulatoryChargeMcd",
        displayOrder: 13,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    
    {
        value: 100,

        title: "Development Charges (U/R Colony)",
        formName: "developmentChargeMcd",
        displayOrder: 12,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Interest Charges (U/R Colony)",
        formName: "interestChargeMcd",
        displayOrder: 100,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Infrastructure Upgradation Charge",
        formName: "infrastructureUpgradationChargesMcd",
        displayOrder: 101,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "External Developmental Charge",
        formName: "externalDevelopmentChargesMcd",
        displayOrder: 100,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Conversion Charges",
        formName: "conversionChargeMcd",
        displayOrder: 8,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Parking Charges",
        formName: "parkingChargeMcd",
        displayOrder: 8,
        type: 'number',
        validators: {
            required: false,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "DJB Sewer Infrastructure Charges",
        formName: "djbSewerInfrastructureChargesMcd",
        displayOrder: 14,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "DJB & Water Infrastructure Charges",
        formName: "djbWaterInfrastructureChargesMcd",
        displayOrder: 14,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 100,

        title: "Plinth Fee",
        formName: "plinthFee",
        displayOrder: 12,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 0.00,
        title: "Other Charges",
        formName: "otherChargesMcd",
        displayOrder: 15,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 0.00,

        title: "Other Charges Remarks",
        formName: "otherChargesRemarks",
        displayOrder: 16,
        type: 'text',
        validators: {
            required: false,
        },
    },
    // {

    //     value: 0.00,

    //     title: "Other Charges Remarks",
    //     formName: "remarks",
    //     displayOrder: 15,
    //     type: 'text',
    //     validators: {
    //         required: false,
    //     },
    // },
    {
        value: 0.00,

        title: "Other Charges 1",
        formName: "otherCharges1Mcd",
        displayOrder: 15,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 0.00,

        title: "Other Charges 1 Remarks",
        formName: "otherCharges1Remarks",
        displayOrder: 16,
        type: 'text',
        validators: {
            required: false,

        },
    },
    {
        value: 0.00,

        title: "Other Charges 2",
        formName: "otherCharges2Mcd",
        displayOrder: 17,
        type: 'number',
        validators: {
            required: false,
            pattern: ""

        },
    },
    {
        value: 0.00,

        title: "Other Charges 2 Remarks",
        formName: "otherCharges2Remarks",
        displayOrder: 16,
        type: 'text',
        validators: {
            required: false,

        },
    },
    {
        value: 0.00,

        title: "Other Charges: NOC Agency - 1 ",
        formName: "otherChargesNocAgency1Mcd",
        displayOrder: 15,
        type: 'number',
        validators: {
            required: true,
            pattern: ""
        },
    },
    {
        value: 0.00,

        title: "Other Charges: NOC Agency - 1  Remarks",
        formName: "otherChargesNocAgency1Remarks",
        displayOrder: 16,
        type: 'text',
        validators: {
            required: false,

        },
    },
    {
        value: 0.00,

        title: "Other Charges: NOC Agency - 2",
        formName: "otherChargesNocAgency2Mcd",
        displayOrder: 17,
        type: 'number',
        validators: {
            required: false,
            pattern: ""

        },
    },
    {
        value: 0.00,

        title: "Other Charges: NOC Agency - 1  Remarks",
        formName: "otherChargesNocAgency2Remarks",
        displayOrder: 16,
        type: 'text',
        validators: {
            required: false,

        },
    },


    // {
    //     value: 0.00,
    //     title: "Pre Occupancy Charges",
    //     formName: "preOccupancyChargeMcd",
    //     displayOrder: 17,
    //     type: 'number',
    //     validators: {
    //         required: false,
    //     },
    // },
    // {
    //     value: 100,

    //     title: "Compounding Charge",
    //     formName: "compoundingChargeMcd",
    //     displayOrder: 3,
    //     type: 'number',
    //     validators: {
    //         required: true,
    //         pattern: ""
    //     },
    // },
    // {
    //     value: 0.00,

    //     title: "Revalidation Charges",
    //     formName: "revalidationChargesMcd",
    //     displayOrder: 17,
    //     type: 'number',
    //     validators: {
    //         required: false,
    //         pattern: ""

    //     },
    // },




    // {
    //     value: 0.00,

    //     title: "Other Charges 3",
    //     formName: "otherCharges3Mcd",
    //     displayOrder: 17,
    //     type: 'number',
    //     validators: {
    //         required: false,
    //         pattern: ""

    //     },
    // },
    // {
    //     value: 0.00,

    //     title: "Other Charges 3 Remarks",
    //     formName: "otherCharges3Remarks",
    //     displayOrder: 16,
    //     type: 'text',
    //     validators: {
    //         required: false,

    //     },
    // },

]