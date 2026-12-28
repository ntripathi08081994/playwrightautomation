const { test, expect, request } = require('@playwright/test');
const {APiUtils}=require("../utils/APiUtils");
const loginPayLoad = { userEmail: "ntripathi0894@gmail.com", userPassword: "Nilesh@08081994" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
const{customtest}=require('../utils/fixtures.js');

let response;

//create order is success
customtest('Place the order', async ({ page,createOrder }) => {
    // const apiUtils = new APiUtils(apiContext,loginPayLoad);
    // const orderId = createOrder(orderPayLoad);
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);

    }, createOrder.token);

    const productName = "ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator(".card-body");
    const email = "ntripathi0894@gmail.com";
    const thankYouText = ""


    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    await page.locator("tbody tr").filter({ hasText: createOrder.orderID }).getByRole('button', { name: 'View' }).click();
    const orderIDDetails = await page.locator(".col-md-6 .col-text").textContent();
    console.log(orderIDDetails)
  //  await page.pause();
    //Start with Lecture 59
    expect(createOrder.orderID.includes(orderIDDetails)).toBeTruthy();





})