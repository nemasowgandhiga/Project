const { test } = require('@playwright/test');
const { testConfig } = require('../baseConfig');
const { webActions } = require('../main/web/commonFunctions/webActions');

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    const actions = new webActions(page);
    await actions.navigateToURL(testConfig.baseStandardsStore);
    await actions.navigateToURL(testConfig.adminPortalURL);
  });
});
