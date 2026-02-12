sap.ui.define([
    "sap/ui/test/opaQunit"
], function (opaTest) {
    "use strict";

    var Journey = {
        run: function() {
            QUnit.module("First journey");

            opaTest("Start application", function (Given, When, Then) {
                Given.iStartMyApp();

                Then.onTheZSC_C_CentersTPList.iSeeThisPage();

            });


            opaTest("Navigate to ObjectPage", function (Given, When, Then) {
                // Note: this test will fail if the ListReport page doesn't show any data
                
                When.onTheZSC_C_CentersTPList.onFilterBar().iExecuteSearch();
                
                Then.onTheZSC_C_CentersTPList.onTable().iCheckRows();

                When.onTheZSC_C_CentersTPList.onTable().iPressRow(0);
                Then.onTheZSC_C_CentersTPObjectPage.iSeeThisPage();

            });

            opaTest("Teardown", function (Given, When, Then) { 
                // Cleanup
                Given.iTearDownMyApp();
            });
        }
    }

    return Journey;
});