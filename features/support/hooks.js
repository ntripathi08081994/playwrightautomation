
const playwright = require('@playwright/test');
const { Before, After } = require('@cucumber/cucumber')
const { POManager } = require('../../tests/pageObjects/POManager');
const { AfterStep, BeforeStep, Status } = require('@cucumber/cucumber')



Before(async function () {
    //   const browser = await playwright.chromium.launch();
        this.browser = await playwright.chromium.launch({ headless: false });
    //this.browser = await playwright.chromium.launch();
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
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

// AfterStep(async function ({ result }) {
//     // if (result.status === Status.FAILED) {
//     //     await this.page.screenshot({ path: 'screenshot1.png' });
//     // }
// });

AfterStep(async function ({ pickle, pickleStep }) {

    if (!this.page) return;

    // Get test case name
    const scenarioName = pickle.name;

    // Get current step name
    const stepName = pickleStep.text;

    // Generate date and time
    const now = new Date();

    const date = now.toLocaleDateString('en-CA', {
        timeZone: 'Asia/Kolkata'
    });

    const time = now.toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour12: false
    }).replace(/:/g, '-');

    // Create safe screenshot filename
    const safeScenarioName = scenarioName.replace(/[^a-zA-Z0-9]/g, '_');
    const safeStepName = stepName.replace(/[^a-zA-Z0-9]/g, '_');

    const screenshotName =
        `${safeScenarioName}_${safeStepName}_${date}_${time}.png`;

    // Capture screenshot
    const screenshot = await this.page.screenshot({
        type: 'png',
        fullPage: true
    });

    // Attach screenshot to Allure report
    await this.attach(screenshot, {
        mediaType: 'image/png',
        fileName: screenshotName
    });

    console.log(`Screenshot attached: ${screenshotName}`);

});