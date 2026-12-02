const{test, expect} =require('@playwright/test');

test('WebTables', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const table = await page.locator('#HTML1');
const tableHeaders = await table.locator('tbody tr th');
console.log('table columns count:', await tableHeaders.count());
await expect(await tableHeaders.count()).toBe(4);

const tableRows = await table.locator('tbody tr');
console.log('table rows count:', await tableRows.count());
await expect(await tableRows.count()).toBe(7);

console.log('---Getting a row values -----')
const matchedRow = tableRows.filter({
    has: page.locator('td'),
    hasText: 'Master In Selenium'
})

console.log('Row Text :', await matchedRow.textContent());

console.log('---Getting all rows values -----')
await GetAllRowValues(tableRows, page, "Learn Selenium");
await GetAllRowValues(tableRows, page, "Learn Java");
await GetAllRowValues(tableRows, page, "Learn JS");
await GetAllRowValues(tableRows, page, "Master In Selenium");
await GetAllRowValues(tableRows, page, "Master In Java");


console.log("Re using GetAllRow Fuction for other Tables");
const tablesRows = await page.locator('#HTML12 tbody tr');

await GetAllRowValues(tablesRows, page, 'System')
await GetAllRowValues(tablesRows, page, 'Internet Explorer')
await GetAllRowValues(tablesRows, page, 'Chrome')
await GetAllRowValues(tablesRows, page, 'Firefox')

async function GetAllRowValues(rows, page, text)
{
const matchedRow = rows.filter({
    has: page.locator('td'),
    hasText: text
})

console.log('Row Text :', await matchedRow.textContent());
}
})