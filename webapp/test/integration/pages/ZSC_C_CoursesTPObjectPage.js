sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'zsccoursesystem',
            componentId: 'ZSC_C_CoursesTPObjectPage',
            contextPath: '/ZSC_C_CentersTP/_Courses'
        },
        CustomPageDefinitions
    );
});