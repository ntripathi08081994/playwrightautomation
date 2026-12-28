const { test, expect } = require('@playwright/test');


test('@Web Browser context Playwright Test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    //intercepting network call to block css files to reduce the load time of page
    //page.route('**/*.css',route=>route.abort());
    //intercepting network call to block images files to reduce the load time of page
    //page.route('**/*.{jpg,png,gif,jpeg}',route=>route.abort());
    const userName = page.locator("#username");
    const password = page.locator("[type='password']");
    const signIn = page.locator("[type='submit']");
    const cardTitles = page.locator(".card-body a");
    //intercepting network call to log the request url
    page.on('request', request => console.log(request.url()));
    page.on('response', response => console.log(response.url(), response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await userName.fill("rahulshettyacademy");
    await password.fill("password");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect")
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.title());
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
    //Dropdowns

});

test('@Web UI Controls', async ({ page }) => {
    const userName = page.locator("#username");
    const password = page.locator("[type='password']");
    const signIn = page.locator("[type='submit']");
    const cardTitles = page.locator(".card-body a");
    const documentLink = page.locator("[href*='documents-request']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    const dropDown = await page.locator("select.form-control");
    await dropDown.selectOption("consult");

    //radio button
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    await expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class", "blinkingText");

    // await signIn.click();
});
test('Child windows handles', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");
    const documentLink = page.locator("[href*='documents-request']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),//listen for any new page pending, rejected,fulfilled
        documentLink.click(),
    ])
    const text = await newPage.locator("[class='im-para red']").textContent();
    console.log(text);
    const arrayText = text.split("@")[1];
    const domain = arrayText.split(" ")[0];
    console.log(domain);
    await userName.fill(domain);
    // await page.pause();
    console.log(await userName.inputValue());

});
