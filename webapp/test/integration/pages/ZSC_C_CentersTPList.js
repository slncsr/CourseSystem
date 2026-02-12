sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zsccoursesystem',
            componentId: 'ZSC_C_CentersTPList',
            contextPath: '/ZSC_C_CentersTP'
        },
        CustomPageDefinitions
    );
});