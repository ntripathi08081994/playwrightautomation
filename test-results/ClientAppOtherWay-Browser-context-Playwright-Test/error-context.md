# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClientAppOtherWay.spec.js >> Browser context Playwright Test
- Location: tests/ClientAppOtherWay.spec.js:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('div li').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
      - /url: /hyd-qa-summit
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [aria-hidden] [ref=e24]: 
          - text: Sign Out
  - generic [ref=e25]:
    - generic [ref=e26]:
      - heading "My Cart" [level=1] [ref=e27]
      - button "Continue Shopping❯" [ref=e28] [cursor=pointer]
    - heading "No Products in Your Cart !" [level=1] [ref=e30]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | 
  4  | test('Browser context Playwright Test', async ({ page }) => {
  5  | 
  6  |     const productName = "ZARA COAT 3";
  7  |     const products = page.locator(".card-body");
  8  |     const email = "ntripathi0894@gmail.com";
  9  |     const thankYouText = ""
  10 | 
  11 |     await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  12 |     await page.getByPlaceholder("email@example.com").fill(email);
  13 |     await page.getByPlaceholder("enter your passsword").fill("Nilesh@08081994");
  14 |     await page.getByRole("button", { name: 'Login' }).click();
  15 |     await page.locator(".card-body b").first().waitFor();
  16 |     await page.waitForLoadState('networkidle');
  17 |     await page.locator(".card-body").filter({ hasText: productName })
  18 |         .getByRole("button", { name: "Add To Cart" }).click();
  19 | 
  20 |     await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();
> 21 |     await page.locator("div li").first().waitFor();
     |                                          ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  22 |     await expect(page.getByText(productName)).toBeVisible();
  23 | 
  24 | 
  25 |     await page.getByRole("button", { name: 'Checkout' }).click();
  26 |     await page.getByPlaceholder("Select Country").pressSequentially("ind", { delay: 100 });
  27 |     await page.getByRole("button", { name: 'India' }).nth(1).click();
  28 |     await page.getByText("PLACE ORDER").click();
  29 |     await expect(page.getByText("Thankyou for the order.")).toBeVisible();
  30 | 
  31 |     //await page.pause();
  32 | });
  33 | 
```