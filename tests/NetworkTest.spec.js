const { test, expect, request } = require('@playwright/test');
const {APiUtils}=require("../utils/APiUtils");
const loginPayLoad = { userEmail: "ntripathi0894@gmail.com", userPassword: "Nilesh@08081994" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
const fakePayLoadOrders={data:[],message:"No Orders"};
let response;
test.beforeAll(async () => {
//https://trace.playwright.dev/ with this link we can see the trace of our test cases(mainly for debugging purpose )
    const apiContext = await request.newContext();
    const apiUtils=new APiUtils(apiContext,loginPayLoad);
   // "for debugg command:shift+cmd+p -> Playwright: Debug Tests"
    response= await apiUtils.createOrder(orderPayLoad);
}
)

//create order is success
test('Place the order', async ({ page }) => {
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
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
     async route=>{
            
         const response= await page.request.fetch(route.request());
         let body=JSON.stringify(fakePayLoadOrders);
         route.fulfill({
            response,
            body,
         }
    )
    //intercepting response--API response->{playwright fake response}-->browser-->render on front end
    });
   
   
 await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
//     await page.pause();
    console.log(await page.locator(".mt-4").textContent());
})