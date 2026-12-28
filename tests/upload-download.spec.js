
const { test, expect } = require('@playwright/test');

const ExcelJs = require('exceljs');


 const workbook = new ExcelJs.Workbook();


async function writeExcelTest(searchText,replaceText,filePath,change){

await workbook.xlsx.readFile(filePath);
const worksheet = workbook.getWorksheet('Sheet1');

const output = await readExcel(worksheet,searchText);

const cell=worksheet.getCell(output.row,output.column+change.colChange);
cell.value=replaceText;
await workbook.xlsx.writeFile(filePath);


}


async function readExcel(worksheet,searchText)
{
    let output={row:-1,column:-1};
    worksheet.eachRow((row, rowNumber) => 
{

    row.eachCell((cell,colNumber) =>
    {
        if(cell.value === searchText){
            output.row=rowNumber;
            output.column=colNumber;
        }

    })

})
return output;
}


//update price of mango to 350 in the excel file
//writeExcelTest("Mango",350,"/Users/apple/ExcelJSUtil/exceldownloadTest.xlsx",{rowChange:0,colChange:2});

test('Upload download excel validation',async ({page})=>{

const textSearch="Mango";
const updateValue="350";
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
const downloadPromise = page.waitForEvent('download');
await page.getByRole('button',{name:'Download'}).click();
await downloadPromise;
//await download.saveAs("/Users/apple/Downloads/download.xlsx");

writeExcelTest(textSearch,350,"/Users/apple/Downloads/download.xlsx",{rowChange:0,colChange:2});
await console.log("Excel file updated successfully");
 await page.locator("#fileinput").click();
 await page.locator("#fileinput").setInputFiles("/Users/apple/Downloads/download.xlsx");

 const textLocator = await page.getByText(textSearch);
 const desiredRow = await page.getByRole('row').filter({has: textLocator});

 await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);

 // await page.pause();
})
