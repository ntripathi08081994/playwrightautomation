const base=require('@playwright/test');
const { request } = require('@playwright/test');
const{APiUtils}=require('./APiUtils');
const loginPayLoad = { userEmail: "ntripathi0894@gmail.com", userPassword: "Nilesh@08081994" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };

exports.customtest=base.test.extend(
{
authenticatedPage: async({browser},use)=>
{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("#userEmail").fill("ntripathi0894@gmail.com");
await page.locator("#userPassword").fill("Nilesh@08081994");
await page.locator("[value='Login']").click();
await page.locator(".card-body b").first().waitFor();
await page.waitForLoadState('networkidle');
await use(page);
},

createOrder:async({},use)=>
{
    const apiContext = await request.newContext();
    const apiUtils=new APiUtils(apiContext,loginPayLoad);
   // "for debugg command:shift+cmd+p -> Playwright: Debug Tests"
    const response= await apiUtils.createOrder(orderPayLoad);
    await use(response);
    // tear down
    // close db connection
  //  await context.close();

},
testDataForOrder:{
    
    productName:'ADIDAS ORIGINAL',
    userEmail:'ntripathi0894@gmail.com',
    userPassword:'Nilesh@08081994'

}

})