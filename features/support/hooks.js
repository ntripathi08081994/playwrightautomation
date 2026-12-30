
const playwright = require('@playwright/test');
const { Before, After } = require('@cucumber/cucumber')
const { POManager } = require('../../tests/pageObjects/POManager');
const { AfterStep, BeforeStep, Status } = require('@cucumber/cucumber')



Before(async function () {
    //   const browser = await playwright.chromium.launch();
    //    const browser = await playwright.chromium.launch({ headless: false });
    const browser = await playwright.chromium.launch();
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});


After(async function () {
    console.log("I am last to execute");
    await this.context?.close();
    await this.browser?.close();

});

BeforeStep(function () {
    // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screenshot1.png' });
    }
});