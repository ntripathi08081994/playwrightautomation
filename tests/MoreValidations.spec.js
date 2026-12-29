const { test, expect } = require('@playwright/test')

//run the test cases in parallel using test.describe.configure({ mode: 'parallel' }) method
//test.describe.configure({ mode: 'parallel' })
//run the test cases in serial using test.describe.configure({ mode: 'serial' }) method
//reason to run the test cases in serial is that if we have some test cases which are dependent 
// on each other then we can run them in serial mode
//test.describe.configure({ mode: 'serial' })
test('@Web Popup validations', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto('https://google.com');
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    // await page.pause();
    page.on('dialog', dialog => dialog.accept());//handle the alert pop up
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);

    //await page.pause();
})

test("Screenshot & Visual comparison", async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator("#displayed-text")).toBeVisible();
    //Taken screenshot of particular element
    await page.locator("#displayed-text").screenshot({ path: 'partialScreenshot.png' });
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    //Taken screenshot of full page
    await page.screenshot({ path: 'screenshot.png' });
});


//Sreenshot comparison with before and after changes in the page with the help of visual comparison

test.skip("Visual comparison", async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

})