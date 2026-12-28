const { test, expect } = require('@playwright/test');


test('Browser context Playwright Test', async ({ page }) => {

    const productName = "ZARA COAT 3";
    const products = page.locator(".card-body");
    const email = "ntripathi0894@gmail.com";
    const thankYouText = ""

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Nilesh@08081994");
    await page.getByRole("button", { name: 'Login' }).click();
    await page.locator(".card-body b").first().waitFor();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body").filter({ hasText: productName })
        .getByRole("button", { name: "Add To Cart" }).click();

    await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText(productName)).toBeVisible();


    await page.getByRole("button", { name: 'Checkout' }).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind", { delay: 100 });
    await page.getByRole("button", { name: 'India' }).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();

    //await page.pause();
});
