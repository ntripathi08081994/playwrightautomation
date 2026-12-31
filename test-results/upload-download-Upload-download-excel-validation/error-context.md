# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: upload-download.spec.js >> Upload download excel validation
- Location: tests/upload-download.spec.js:48:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('row').filter({ has: getByText('Mango') }).locator('#cell-4-undefined')
Expected substring: "350"
Received string:    "299"
Timeout: 5000ms

Call log:
  - Expect "toContainText" getByRole('row').filter({ has: getByText('Mango') }).locator('#cell-4-undefined') with timeout 5000ms
  - waiting for getByRole('row').filter({ has: getByText('Mango') }).locator('#cell-4-undefined')
    14 × locator resolved to <div role="cell" data-column-id="4" id="cell-4-undefined" data-tag="allowRowEvents" class="sc-hLQSwg sc-eDLKkx sc-jTQCzO kyDEvf gfKXFa cJTPDY rdt_TableCell">…</div>
       - unexpected value "299"

```

```yaml
- cell "299"
```

# Test source

```ts
  1  | 
  2  | const { test, expect } = require('@playwright/test');
  3  | 
  4  | const ExcelJs = require('exceljs');
  5  | 
  6  | 
  7  |  const workbook = new ExcelJs.Workbook();
  8  | 
  9  | 
  10 | async function writeExcelTest(searchText,replaceText,filePath,change){
  11 | 
  12 | await workbook.xlsx.readFile(filePath);
  13 | const worksheet = workbook.getWorksheet('Sheet1');
  14 | 
  15 | const output = await readExcel(worksheet,searchText);
  16 | 
  17 | const cell=worksheet.getCell(output.row,output.column+change.colChange);
  18 | cell.value=replaceText;
  19 | await workbook.xlsx.writeFile(filePath);
  20 | 
  21 | 
  22 | }
  23 | 
  24 | 
  25 | async function readExcel(worksheet,searchText)
  26 | {
  27 |     let output={row:-1,column:-1};
  28 |     worksheet.eachRow((row, rowNumber) => 
  29 | {
  30 | 
  31 |     row.eachCell((cell,colNumber) =>
  32 |     {
  33 |         if(cell.value === searchText){
  34 |             output.row=rowNumber;
  35 |             output.column=colNumber;
  36 |         }
  37 | 
  38 |     })
  39 | 
  40 | })
  41 | return output;
  42 | }
  43 | 
  44 | 
  45 | //update price of mango to 350 in the excel file
  46 | //writeExcelTest("Mango",350,"/Users/apple/ExcelJSUtil/exceldownloadTest.xlsx",{rowChange:0,colChange:2});
  47 | 
  48 | test('Upload download excel validation',async ({page})=>{
  49 | 
  50 | const textSearch="Mango";
  51 | const updateValue="350";
  52 | await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
  53 | const downloadPromise = page.waitForEvent('download');
  54 | await page.getByRole('button',{name:'Download'}).click();
  55 | await downloadPromise;
  56 | //await download.saveAs("/Users/apple/Downloads/download.xlsx");
  57 | 
  58 | writeExcelTest(textSearch,350,"/Users/apple/Downloads/download.xlsx",{rowChange:0,colChange:2});
  59 | await console.log("Excel file updated successfully");
  60 |  await page.locator("#fileinput").click();
  61 |  await page.locator("#fileinput").setInputFiles("/Users/apple/Downloads/download.xlsx");
  62 | 
  63 |  const textLocator = await page.getByText(textSearch);
  64 |  const desiredRow = await page.getByRole('row').filter({has: textLocator});
  65 | 
> 66 |  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
     |                                                        ^ Error: expect(locator).toContainText(expected) failed
  67 | 
  68 |  // await page.pause();
  69 | })
  70 | 
```