const { test, expect } = require('@playwright/test');
const { customtest } = require('../utils/test-base');
const { POManager } = require('./pageObjects/POManager');
//Json-->convert to string-->js object
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));


//for running tags use command : npx playwright test ClientAppPO.spec.js --grep @Web
for (const data of dataset) {
    test(`@Web Client App Login test for ${data.productName}`, async ({ page }) => {

        const poManager = new POManager(page);

        const loginPage = poManager.getLoginPage();
        const dashboardPage = poManager.getDashboardPage();

        // const productName = dataset.productName;
        // const userName = dataset.username;
        // const password = dataset.password;
        // const productName = data.productName;
        // const userName = data.username;
        // const password = data.password;
        const products = page.locator(".card-body");
        const thankYouText = ""

        await loginPage.goto();
        await loginPage.validLogin(data.username, data.password);
        await dashboardPage.searchProduct(data.productName);
        await dashboardPage.navigateToCart();
        const cartPage = poManager.getCartPage();
        await cartPage.VerifyProductIsDisplayed(data.productName);
        await cartPage.Checkout();

        const ordersReviewPage = poManager.getOrdersReviewPage();
        await ordersReviewPage.searchCountryAndSelect("ind", "India");
        const orderId = await ordersReviewPage.SubmitAndGetOrderId();
        console.log(orderId);
        await dashboardPage.navigateToOrders();
        const ordersHistoryPage = poManager.getOrdersHistoryPage();
        await ordersHistoryPage.searchOrderAndSelect(orderId);
        expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();




        //await page.pause();
    });
}
    /////
    customtest(`Client App Login test`, async ({ page, testDataForOrder }) => {

        const poManager = new POManager(page);

        const loginPage = poManager.getLoginPage();
        const dashboardPage = poManager.getDashboardPage();

        // const productName = dataset.productName;
        // const userName = dataset.username;
        // const password = dataset.password;
        // const productName = data.productName;
        // const userName = data.username;
        // const password = data.password;
        const products = page.locator(".card-body");
        const thankYouText = ""

        await loginPage.goto();
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
        await dashboardPage.searchProduct(testDataForOrder.productName);
        await dashboardPage.navigateToCart();
        const cartPage = poManager.getCartPage();
        await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
        await cartPage.Checkout();

        // const ordersReviewPage = poManager.getOrdersReviewPage();
        // await ordersReviewPage.searchCountryAndSelect("ind", "India");
        // const orderId = await ordersReviewPage.SubmitAndGetOrderId();
        // console.log(orderId);
        // await dashboardPage.navigateToOrders();
        // const ordersHistoryPage = poManager.getOrdersHistoryPage();
        // await ordersHistoryPage.searchOrderAndSelect(orderId);
        // expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

        //await page.pause();
    });

