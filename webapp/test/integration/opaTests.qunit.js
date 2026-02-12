sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'zsccoursesystem/test/integration/FirstJourney',
		'zsccoursesystem/test/integration/pages/ZSC_C_CentersTPList',
		'zsccoursesystem/test/integration/pages/ZSC_C_CentersTPObjectPage',
		'zsccoursesystem/test/integration/pages/ZSC_C_CoursesTPObjectPage'
    ],
    function(JourneyRunner, opaJourney, ZSC_C_CentersTPList, ZSC_C_CentersTPObjectPage, ZSC_C_CoursesTPObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('zsccoursesystem') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheZSC_C_CentersTPList: ZSC_C_CentersTPList,
					onTheZSC_C_CentersTPObjectPage: ZSC_C_CentersTPObjectPage,
					onTheZSC_C_CoursesTPObjectPage: ZSC_C_CoursesTPObjectPage
                }
            },
            opaJourney.run
        );
    }
);