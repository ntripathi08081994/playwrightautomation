# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Calendar.spec.js >> Calendar Validations
- Location: tests/Calendar.spec.js:3:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: "6"
Received: "12"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]: GREENKART
      - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e8] [cursor=pointer]:
        - /url: /hyd-qa-summit
  - generic [ref=e13]:
    - generic [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]:
          - generic [ref=e17]: "Page size:"
          - combobox "Page size:" [ref=e18]:
            - option "5" [selected]
            - option "10"
            - option "20"
        - generic [ref=e19]:
          - generic [ref=e20]: "Search:"
          - searchbox "Search:" [ref=e21]
      - list "Pagination" [ref=e23]:
        - listitem:
          - button "First" [disabled]
        - listitem:
          - button "Previous" [disabled]
        - listitem [ref=e24]:
          - button "1 (current)" [ref=e25] [cursor=pointer]:
            - text: "1"
            - generic [ref=e26]: (current)
        - listitem [ref=e27]:
          - button "2" [ref=e28] [cursor=pointer]
        - listitem [ref=e29]:
          - button "3" [ref=e30] [cursor=pointer]
        - listitem [ref=e31]:
          - button "4" [ref=e32] [cursor=pointer]
        - listitem [ref=e33]:
          - button "Next" [ref=e34] [cursor=pointer]
        - listitem [ref=e35]:
          - button "Last" [ref=e36] [cursor=pointer]
    - 'table "Sorted by name: descending order" [ref=e37]':
      - alert [ref=e38]: "Sorted by name: descending order"
      - rowgroup [ref=e39]:
        - row [ref=e40]:
          - 'columnheader "Veg/fruit name: activate to sort column ascending" [ref=e41] [cursor=pointer]': Veg/fruit name
          - 'columnheader "Price: activate to sort column ascending" [ref=e43] [cursor=pointer]': Price
          - 'columnheader "Discount price: activate to sort column ascending" [ref=e44] [cursor=pointer]': Discount price
      - rowgroup [ref=e45]:
        - row [ref=e46]:
          - cell "Wheat" [ref=e47]
          - cell "67" [ref=e48]
          - cell "28" [ref=e49]
        - row [ref=e50]:
          - cell "Tomato" [ref=e51]
          - cell "37" [ref=e52]
          - cell "26" [ref=e53]
        - row [ref=e54]:
          - cell "Strawberry" [ref=e55]
          - cell "23" [ref=e56]
          - cell "15" [ref=e57]
        - row [ref=e58]:
          - cell "Rice" [ref=e59]
          - cell "37" [ref=e60]
          - cell "46" [ref=e61]
        - row [ref=e62]:
          - cell "Potato" [ref=e63]
          - cell "34" [ref=e64]
          - cell "22" [ref=e65]
  - generic [ref=e66]:
    - generic [ref=e67]: Delivery Date
    - generic [ref=e69]:
      - generic [ref=e70]:
        - generic [ref=e71]: "0"
        - spinbutton "--" [ref=e72]: "6"
        - generic [ref=e73]: /
        - spinbutton "--" [ref=e74]: "15"
        - generic [ref=e75]: /
        - spinbutton "----" [ref=e76]: "2026"
      - button [ref=e77] [cursor=pointer]
      - button [ref=e81] [cursor=pointer]
```

# Test source

```ts
  1  | const {test,expect}=require("@playwright/test");
  2  | 
  3  | test("Calendar Validations",async ({page})=>{
  4  | 
  5  |     const monthNumber="6";
  6  |     const date="15";
  7  |     const year="2026";
  8  |     const expectedList=[monthNumber,date,year];
  9  | 
  10 |     await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
  11 |     await page.locator(".react-date-picker__inputGroup").first().click();
  12 |     await page.locator(".react-calendar__navigation__label").click();
  13 |     await page.locator(".react-calendar__navigation__label").click();
  14 |     await page.getByText(year).click();
  15 |     await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
  16 |     await page.locator("//abbr[text()='"+date+"']").click();
  17 |     const inputs=page.locator(".react-date-picker__inputGroup__input");
  18 |     for(let i=0;i<expectedList.length; i++){
  19 |         const value=await inputs.nth(i).inputValue();
> 20 |         expect(value).toEqual(expectedList[i]);
     |                       ^ Error: expect(received).toEqual(expected) // deep equality
  21 | 
  22 |     }
  23 | 
  24 | 
  25 | })
```