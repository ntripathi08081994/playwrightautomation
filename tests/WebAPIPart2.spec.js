//Login UI--> via Json file where we store all the data(cookies etc) and we can use it in our test cases.
//test browser -> to read the data from json file and use it in our test cases, cart-,order,order details and order history etc

const { test, expect } = require('@playwright/test');
let webContext;
//let email="ntripathi0894@gmail.com";

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // const email;
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("ntripathi0894@gmail.com");
    await page.locator("#userPassword").fill("Nilesh@08081994");
    await page.locator("[value='Login']").click();
    await page.locator(".card-body b").first().waitFor();
    await page.waitForLoadState('networkidle');

    await context.storageState({ path: 'state.json' });//store the data in json file
    webContext = await browser.newContext({ storageState: 'state.json' });//read the data from json file and use it in our test cases, cart-,order,order details and order history etc

}
)


test('Client App Login test', async ({ }) => {

    const productName = "ZARA COAT 3";
    const thankYouText = "";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const allTitles = await page.locator(".card-body b").allTextContents();
    const products = page.locator(".card-body");


    console.log(allTitles);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();//sudo class for css
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();

    await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 100 });
    const dropdown = await page.locator("section.ta-results");
    await dropdown.waitFor();
    const optionCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    await expect(page.locator(".user__name [type='text']").first()).toContainText("ntripathi0894@gmail.com");
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderID.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIDDetails = await page.locator(".col-md-6 .col-text").textContent();
    console.log(orderIDDetails)
    expect(orderID.includes(orderIDDetails)).toBeTruthy();
    //await page.pause();
});

test('@API TestCase 2', async ({ }) => {

    const productName = "ZARA COAT 3";
    const thankYouText = "";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const allTitles = await page.locator(".card-body b").allTextContents();
    const products = page.locator(".card-body");


    console.log(allTitles);
})