const { test, expect, request } = require('@playwright/test');
const { APiUtils } = require("../utils/APiUtils");
const loginPayLoad = { userEmail: "ntripathi0894@gmail.com", userPassword: "Nilesh@08081994" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };


let response;
test.beforeAll(async () => {
    //https://trace.playwright.dev/ with this link we can see the trace of our test cases(mainly for debugging purpose )
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPayLoad);
    // "for debugg command:shift+cmd+p -> Playwright: Debug Tests"
    response = await apiUtils.createOrder(orderPayLoad);
}
)

//create order is success
test('@API Place the order', async ({ page }) => {
    // const apiUtils = new APiUtils(apiContext,loginPayLoad);
    // const orderId = createOrder(orderPayLoad);
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);

    }, response.token);

    const productName = "ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator(".card-body");
    const email = "ntripathi0894@gmail.com";
    const thankYouText = ""


    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderID.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        } //QuerySelector("tbody tr th")
    }
    const orderIDDetails = await page.locator(".col-md-6 .col-text").textContent();
    console.log(orderIDDetails)
    //  await page.pause();
    //Start with Lecture 59
    expect(response.orderID.includes(orderIDDetails)).toBeTruthy();

})